(() => {
    const wrap = document.querySelector('.discord-avatar-wrap');
    const button = wrap.querySelector('.discord-avatar-button');
    const board = wrap.querySelector('.game-board');
    const card = wrap.closest('.discord-card');
    const hint = wrap.querySelector('.avatar-hint');
    if (hint) hint.hidden = false;
    function dismissHint() {
        if (hint) hint.hidden = true;
    }
    button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen') dismissHint();
    });
    button.addEventListener('click', dismissHint);
    function positionBoard() {
        if (getComputedStyle(board).display === 'none') return;
        const cardBounds = card.getBoundingClientRect();
        const boardBounds = board.getBoundingClientRect();
        const gap = 12;
        const preferredLeft = cardBounds.right + gap;
        const left = preferredLeft + boardBounds.width <= window.innerWidth - gap
            ? preferredLeft : Math.max(gap, cardBounds.left - boardBounds.width - gap);
        const top = Math.max(gap, Math.min(cardBounds.top, window.innerHeight - boardBounds.height - gap));
        board.style.left = `${left}px`;
        board.style.top = `${top}px`;
    }
    let hoverTimer;
    wrap.addEventListener('mouseenter', () => {
        clearTimeout(hoverTimer);
        wrap.classList.add('is-hovered');
        positionBoard();
    });
    wrap.addEventListener('mouseleave', () => {
        hoverTimer = setTimeout(() => wrap.classList.remove('is-hovered'), 500);
    });
    wrap.querySelectorAll('.featured-game img').forEach(image => {
        const hideBrokenImage = () => { image.hidden = true; };
        image.addEventListener('error', hideBrokenImage);
        if (image.complete && !image.naturalWidth) hideBrokenImage();
    });
    function setOpen(open) {
        wrap.classList.toggle('is-open', open);
        button.setAttribute('aria-expanded', String(open));
        if (open) positionBoard();
    }
    button.addEventListener('focus', () => requestAnimationFrame(positionBoard));
    window.addEventListener('resize', positionBoard);
    window.addEventListener('scroll', positionBoard, { passive: true });
    button.addEventListener('click', () => setOpen(!wrap.classList.contains('is-open')));
    document.addEventListener('pointerdown', event => {
        if (!wrap.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            setOpen(false);
            wrap.classList.remove('is-hovered');
            button.blur();
        }
    });
})();
