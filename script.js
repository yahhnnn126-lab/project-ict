/* DARK MODE */
function toggleDark(){ 
    document.body.classList.toggle("dark");
}

/* CONTACT */
function hello(){ 
    alert("Thanks for visiting my website!"); 
}

/* PROJECT MODAL */
function openProject(title,desc){
    document.getElementById("projectTitle").innerText = title;
    document.getElementById("projectDesc").innerText = desc;
    document.getElementById("modal").style.display = "flex";
}

function closeModal(){ 
    document.getElementById("modal").style.display = "none"; 
}

/* IMAGE VIEW */
function viewImage(img){ 
    window.open(img.src); 
}

/* MUSIC */
let music = document.getElementById("music");
function toggleMusic(){ 
    music.paused ? music.play() : music.pause(); 
}

/* CURSOR */
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

/* STAR PARTICLES */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
for(let i=0; i<120; i++){ 
    stars.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*2}); 
}

function drawStars(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    stars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
        ctx.fillStyle = "white";
        ctx.fill();
    });
    requestAnimationFrame(drawStars);
}

drawStars();

/* RESIZE STARS */
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
const character = document.getElementById("character");

character.addEventListener("click", () => {
    alert("Oh,yes!");

const character = document.getElementById("character");
const mettatonsound = document.getElementById("mettatonsound");

character.addEventListener("click", () => {
    mettatonsound.play(); // play the sound
    alert("Oh,yes!"); // optional message
});

});
