// getAttribute is used to get id,class of tags.
// by setAttribute we can change the id and class names.
// we can use both for images,tags and also with svgs(we know the that seems to be curves).

// Example =>
/* let img = document.querySelector('img')

let ga = img.getAttribute('alt')

let sa = img.setAttribute('id','image')

console.log(img.getAttribute('id'));

console.log(ga); */

let img1 = document.querySelector('#img1')
let img2 = document.querySelector('#img2')
let btn1 = document.querySelector('#btn1')
// let btn2 = document.querySelector('#btn2')

btn1.addEventListener('click',()=>{
    let img1Src = img1.getAttribute('src')
    let img2Src = img2.getAttribute('src')

    img1.setAttribute('src',img2Src)
    img2.setAttribute('src',img1Src)
    
})

/* let body = document.querySelector('body')
btn2.addEventListener('click',()=>{
    
    let arr = [
        "https://www.pngplay.com/wp-content/uploads/13/Squid-Game-Mask-PNG-Images-HD.png",
        "https://www.pngplay.com/wp-content/uploads/13/Squid-Game-Mask-Free-Picture-PNG.png",
        "./circle.png",
        "https://pngimg.com/uploads/squid_game/squid_game_PNG1.png"
    ]
    let x = Math.random()*90
    let y = Math.random()*90
    let r = Math.random()*360
    let mimg = Math.floor(Math.random()*arr.length)

    let img = document.createElement('img')
    img.setAttribute('src',arr[mimg])
    img.setAttribute('id','image')
    img.style.left = x+'%'
    img.style.top = y+'%'
    img.style.rotate = r+'deg'
    body.appendChild(img)
}) */