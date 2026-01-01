// HERO TYPING and makeing gap
const heroText = `2025: \nThe Year \nI Became a Modern and Mechanized Developer`;
let i = 0;
const h = document.querySelector(".hero h1");

function typeHero() {
    if (i < heroText.length) {
        if (heroText[i] === "\n") {
            h.innerHTML += "<br>"; // \n ko <br> me convert
        } else {
            h.innerHTML += heroText[i];
        }
        i++;
        setTimeout(typeHero, 60);
    }
}

typeHero();

// COUNTERS
function counter(id,target){let c=0,s=target/100;(function u(){c+=s;document.getElementById(id).innerText=Math.floor(c);if(c<target)requestAnimationFrame(u);})();}
counter("projects",100 + Math.floor(Math.random()*50));
counter("hours",500);
counter("skills",10 + Math.floor(Math.random()*5));

// SKILL BARS
document.querySelectorAll(".fill").forEach(b=>setTimeout(()=>b.style.width=b.dataset.fill,600));

// SCROLL REVEAL
window.addEventListener("scroll",()=>{document.querySelectorAll(".reveal").forEach(el=>{if(el.getBoundingClientRect().top<innerHeight-100)el.classList.add("active");});});

// PROGRESS BAR
window.addEventListener("scroll",()=>{progressBar.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight))*100+"%"});

// TIMELINE DETAILS
const details=[
"January: stopped tutorials, started building.",
"February: Python modern mastered.",
"March: Expense Tracker clicked.",
"June: DOM & logic unlocked.",
"September: Full system confidence."
];
function showDetail(i){timelineDetail.innerText=details[i];}

// PATH CHOICE
function choosePath(p){pathResult.innerText="2026 Goal Locked: "+p+" 🚀";localStorage.setItem("path",p);}

// MESSAGE SAVE
message.value=localStorage.getItem("msg")||"";
function saveMessage(){localStorage.setItem("msg",message.value);alert("Saved ❤️");}

// QUOTES
const quotes=["Consistency beats talent.","One day or day one.","I didn’t quit. That’s my win.","Build > Scroll."];
function newQuote(){quote.innerText=quotes[Math.floor(Math.random()*quotes.length)];}

// CLICK SOUND
document.addEventListener("click",()=>{clickSound.currentTime=0;clickSound.volume=.2;clickSound.play();});

// GLOW FOLLOW
window.addEventListener("mousemove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";});

// PARTICLE NETWORK
const canvas=document.getElementById("particles"),ctx=canvas.getContext("2d");
canvas.width=innerWidth;canvas.height=innerHeight;
let mouse={x:null,y:null};
window.addEventListener("mousemove",e=>{mouse.x=e.x;mouse.y=e.y;});
window.addEventListener("resize",()=>{canvas.width=innerWidth;canvas.height=innerHeight;});

class Particle{constructor(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.vx=(Math.random()-.5)*0.7;this.vy=(Math.random()-.5)*0.7;this.size=2;}draw(){ctx.fillStyle="#00abf0";ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill();}update(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>canvas.width)this.vx*=-1;if(this.y<0||this.y>canvas.height)this.vy*=-1;this.draw();}}
const particles=[];for(let i=0;i<90;i++)particles.push(new Particle());
function animate(){ctx.clearRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.update();if(mouse.x&&mouse.y){let dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.sqrt(dx*dx+dy*dy);if(d<120){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);ctx.strokeStyle="rgba(0,171,240,"+(1-d/120)+")";ctx.lineWidth=1;ctx.stroke();}}});requestAnimationFrame(animate);}
animate();
