/* Page control */
function unlock(){
  if(password.value.toLowerCase()==="pizza"){
    show(1);
  } else {
    error.innerText="Wrong answer 😝";
  }
}

function show(n){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("show"));
  document.getElementById("page"+n).classList.add("show");
}

function go(n){ show(n); }

/* Meaning */
function setMeaning(l,t){
  meaningBox.innerText = l+" = "+t+" ✨";
}

/* Fireworks */
const canvas=document.getElementById("fireworks");
const ctx=canvas.getContext("2d");
canvas.width=innerWidth;
canvas.height=innerHeight;

let particles=[];

function fire(){
  let x=Math.random()*canvas.width;
  let y=Math.random()*canvas.height/2;
  for(let i=0;i<60;i++){
    particles.push({
      x,y,
      dx:(Math.random()-.5)*5,
      dy:(Math.random()-.5)*5,
      life:60,
      c:`hsl(${Math.random()*360},100%,70%)`
    });
  }
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach((p,i)=>{
    ctx.fillStyle=p.c;
    ctx.fillRect(p.x,p.y,3,3);
    p.x+=p.dx; p.y+=p.dy; p.life--;
    if(p.life<=0) particles.splice(i,1);
  });
  requestAnimationFrame(animate);
}
setInterval(fire,900);
animate();

/* Floating hearts */
setInterval(()=>{
  let e=document.createElement("div");
  e.innerText="💖";
  e.style.position="fixed";
  e.style.left=Math.random()*100+"vw";
  e.style.bottom="-30px";
  e.style.fontSize="24px";
  e.style.animation="floatUp 6s linear";
  document.body.appendChild(e);
  setTimeout(()=>e.remove(),6000);
},700);

const style=document.createElement("style");
style.innerHTML=`@keyframes floatUp{to{transform:translateY(-120vh);opacity:0}}`;
document.head.appendChild(style);

/* Final */
function celebrate(){

  // Fireworks burst
  for(let i=0;i<12;i++) fire();

  // Heart rain
  for(let i=0;i<25;i++){
    setTimeout(()=>{
      const h=document.createElement("div");
      h.innerText = Math.random()>0.5 ? "💖" : "✨";
      h.style.position="fixed";
      h.style.left=Math.random()*100+"vw";
      h.style.top="-20px";
      h.style.fontSize="22px";
      h.style.animation="finalFall 3s ease forwards";
      document.body.appendChild(h);
      setTimeout(()=>h.remove(),3000);
    }, i*120);
  }
}


function reveal(el, text){
  const line = el.querySelector(".line");
  if(line.classList.contains("revealed")) return;

  line.classList.add("revealed");
  line.innerText = text + " ✨";

  const r = el.getBoundingClientRect();
  heartBurst(r.left + r.width / 2, r.top + 10);
}

function heartBurst(x, y) {
  for (let i = 0; i < 6; i++) {
    const h = document.createElement("div");
    h.innerText = "💖";
    h.style.position = "fixed";
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.fontSize = "18px";
    h.style.pointerEvents = "none";
    h.style.animation = "burst 1s ease forwards";
    document.body.appendChild(h);

    const angle = Math.random() * 360;
    const distance = 40 + Math.random() * 20;

    h.style.setProperty("--x", Math.cos(angle) * distance + "px");
    h.style.setProperty("--y", Math.sin(angle) * distance + "px");

    setTimeout(() => h.remove(), 1000);
  }
}


const heart = document.querySelector(".heart-glow");

if (heart) {
  setInterval(() => {
    const r = heart.getBoundingClientRect();
    const s = document.createElement("div");
    s.className = "sparkle";
    s.innerText = "✨";
    s.style.left = r.left + r.width / 2 + "px";
    s.style.top = r.top + r.height / 2 + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }, 400);
}

