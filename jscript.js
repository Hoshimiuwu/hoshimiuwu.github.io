let artCategories = {
    1: ["GenshinRender1.jpg", "GenshinRender2.jpg",],
    2: ["art6.jpg", "art7.jpg", "art1.jpg", "art2.jpg", "art3.jpg"],
    3: ["art4.jpg", "art5.jpg"]
}
let activeCategory = 1
let imgs = artCategories[activeCategory]
let counter = 0
let fowardbutton = document.querySelector("#forwardbutton")
let backwardbutton = document.querySelector("#backwardbutton")
let imageObject = document.querySelector("#gallery")

if (imageObject && imgs.length > 0) {
    imageObject.style.backgroundImage = "url(" + imgs[counter] + ")"
}

if (fowardbutton) fowardbutton.addEventListener("click", forward, false)
if (backwardbutton) backwardbutton.addEventListener("click", backwards, false)

function selectArtCategory(category) {
    if (!artCategories[category]) return

    soundLibrary['bongo'].volume(0.3)
    flip('bongo')
    activeCategory = category
    imgs = artCategories[category]
    counter = 0

    if (imageObject && imgs.length > 0) {
        imageObject.style.backgroundImage = "url(" + imgs[counter] + ")"
    }

    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.toggle('active', tab.id === `category-tab-${category}`)
    })
}

var soundLibrary = {
            'bongo': createSound('bongo.wav'),
            'title': createSound('title.wav'),
            'hover': createSound('hover.wav'),
            'mmm': createSound('mmm.mp3'),
        }

async function flip(name){
            soundLibrary[name].play();
        }

        function createSound(file, extras){
            if (typeof Howl === 'undefined') return { play() {}, volume() {} }
            let howlBase = {
                src:['aud/'+file]
            }
            
            return new Howl(Object.assign({}, howlBase, extras))
        }

function hoverSound(){
    soundLibrary['hover'].volume(0.025)
    flip('hover')
}
  
function titleSound(){
    soundLibrary['title'].volume(0.05)
    flip('title')
}

function bongoSound(){
    soundLibrary['bongo'].volume(0.2)
    flip('bongo')
}

function forward(){
    if (imgs.length === 0) return

    counter++
    if (counter >= imgs.length) {
        counter = 0
    }
    imageObject.style.backgroundImage = "url(" + imgs[counter] + ")"
}

function backwards(){
    if (imgs.length === 0) return

    counter--
    if (counter < 0) {
        counter = imgs.length - 1
    }
    imageObject.style.backgroundImage = "url(" + imgs[counter] + ")"
}

var hoverArea = document.getElementById('hoverElement');
var audio = document.getElementById('audio');
if (hoverArea && audio) {
audio.volume = 0.1;
hoverArea.onmouseover= function(){
    audio.play();
}
hoverArea.onmouseout= function(){
    audio.pause();
}
}

async function reveal() {
    document.getElementById('backdrop')?.remove()
}
