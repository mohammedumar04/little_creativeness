let btn = document.querySelector('button')
let body = document.querySelector('body')
btn.addEventListener('click',()=>{
    
    let arr = [
        "https://www.pngplay.com/wp-content/uploads/13/Squid-Game-Mask-PNG-Images-HD.png",
        "https://www.pngplay.com/wp-content/uploads/13/Squid-Game-Mask-Free-Picture-PNG.png",
        "./circle.png",
        "https://pngimg.com/uploads/squid_game/squid_game_PNG1.png"
    ]
    let x = Math.random()*75
    let y = Math.random()*75
    let r = Math.random()*360
    let mimg = Math.floor(Math.random()*arr.length)

    let img = document.createElement('img')
    img.setAttribute('src',arr[mimg])
    img.setAttribute('id','image')
    img.style.left = x+'%'
    img.style.top = y+'%'
    img.style.rotate = r+'deg'
    body.appendChild(img)
})