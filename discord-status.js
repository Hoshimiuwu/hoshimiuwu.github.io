(() => {
    const card = document.getElementById('discord-status');
    const userId = card.dataset.userId;
    const avatar = card.querySelector('.discord-avatar');
    const decoration = card.querySelector('.discord-decoration');
    const name = card.querySelector('.discord-name');
    const dot = card.querySelector('.discord-dot');
    const statusText = card.querySelector('.discord-status-text');
    const customStatus = card.querySelector('.discord-custom-status');
    const labels = { online: 'Online', idle: 'Idle', dnd: 'Do not disturb', offline: 'Offline' };
    let retryDelay = 1000;

    function unavailable(message) {
        dot.removeAttribute('data-status');
        statusText.textContent = message;
        customStatus.hidden = true;
    }

    function render(presence) {
        if (!presence || !presence.discord_user) {
            unavailable('Status unavailable');
            return;
        }
        const user = presence.discord_user;
        name.textContent = user.global_name || user.display_name || user.username || 'Jumpy';
        if (user.avatar) {
            const extension = user.avatar.startsWith('a_') ? 'gif' : 'png';
            avatar.src = `https://cdn.discordapp.com/avatars/${userId}/${user.avatar}.${extension}?size=128`;
        } else {
            const index = user.discriminator && user.discriminator !== '0'
                ? Number(user.discriminator) % 5 : Number((BigInt(userId) >> 22n) % 6n);
            avatar.src = `https://cdn.discordapp.com/embed/avatars/${index}.png`;
        }
        const asset = user.avatar_decoration_data?.asset;
        decoration.hidden = !asset;
        if (asset) decoration.src = `https://cdn.discordapp.com/avatar-decoration-presets/${asset}.png?size=128`;
        else decoration.removeAttribute('src');
        const status = presence.discord_status;
        dot.dataset.status = labels[status] ? status : '';
        statusText.textContent = labels[status] || 'Status unavailable';
        const activity = (presence.activities || []).find(item => item.type === 4);
        const emoji = activity?.emoji?.name || '';
        const statusMessage = [emoji, activity?.state].filter(Boolean).join(' ');
        customStatus.textContent = statusMessage ? `Status: ${statusMessage}` : '';
        customStatus.hidden = !statusMessage;
    }

    avatar.addEventListener('error', () => { avatar.src = 'pfp.png'; }, { once: true });
    decoration.addEventListener('error', () => { decoration.hidden = true; });

    function connect() {
        unavailable('Connecting...');
        const socket = new WebSocket('wss://api.lanyard.rest/socket');
        let heartbeat;
        socket.addEventListener('message', event => {
            let message;
            try { message = JSON.parse(event.data); } catch { return; }
            if (message.op === 1) {
                socket.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
                heartbeat = setInterval(() => {
                    if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ op: 3 }));
                }, message.d.heartbeat_interval);
            } else if (message.op === 0 && (message.t === 'INIT_STATE' || message.t === 'PRESENCE_UPDATE')) {
                retryDelay = 1000;
                render(message.d);
            }
        });
        socket.addEventListener('error', () => socket.close());
        socket.addEventListener('close', () => {
            clearInterval(heartbeat);
            unavailable('Status unavailable');
            setTimeout(connect, retryDelay);
            retryDelay = Math.min(retryDelay * 2, 30000);
        });
    }

    if (/^\d+$/.test(userId)) connect();
})();
