// Personalize aqui
const NOME = "Maria Eduarda";
const ASSINATURA = "Com todo o meu amor,\nIgor Gabriel ♥";
const MOTIVOS = [
  "O seu sorriso.",
  "O seu cabelo, cada cachinho.",
  "O jeito que você se importa em fazer as coisas darem certo.",
  "Como o seu sorriso muda o meu dia.",
  "A sua dedicação com o que importa pra você.",
  "Porque é você, Maria Eduarda."
];
const $ = id => document.getElementById(id);
$("titulo").textContent = "Oi, " + NOME;
$("assinatura").textContent = ASSINATURA;
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const c = $("c"), x = c.getContext("2d");
let h = [];
function size(){ c.width = innerWidth; c.height = innerHeight; }
size(); addEventListener("resize", size);
function coracao(px, py){
  h.push({x:px, y:py, s:8+Math.random()*14, vx:(Math.random()-.5)*8, vy:-Math.random()*8-2, cor:["#b3263f","#e0536b","#f4f1e6"][Math.random()*3|0]});
}
let rodando = false;
function explode(px, py, n){ if(calmo) return; for(let i=0;i<n;i++) coracao(px,py); if(!rodando){rodando=true;loop();} }
function loop(){
  x.clearRect(0,0,c.width,c.height);
  h = h.filter(p => p.y < c.height+40);
  for(const p of h){ p.x+=p.vx; p.vy+=.15; p.y+=p.vy; x.fillStyle=p.cor; x.font=p.s*1.6+"px serif"; x.fillText("♥",p.x,p.y); }
  if(h.length) requestAnimationFrame(loop); else rodando=false;
}
// ceu estrelado
const ceu=$("ceu"), k=ceu.getContext("2d");
let estrelas=[];
function montaCeu(){ ceu.width=innerWidth; ceu.height=innerHeight; estrelas=Array.from({length:110},()=>[Math.random()*ceu.width,Math.random()*ceu.height,Math.random()*1.4+.3,Math.random()*6]); pinta(0); }
function pinta(t){ k.clearRect(0,0,ceu.width,ceu.height); k.fillStyle="#f4f1e6"; for(const [a,b,raio,f] of estrelas){ k.globalAlpha=calmo?.6:.5+.4*Math.sin(t/900+f); k.beginPath(); k.arc(a,b,raio,0,7); k.fill(); } }
montaCeu(); let larg=innerWidth; addEventListener("resize",()=>{ if(innerWidth!==larg){larg=innerWidth;montaCeu();} });
if(!calmo) (function anima(t){ pinta(t||0); requestAnimationFrame(anima); })();
// musica
const audio=$("audio");
function musica(ligar){ if(ligar) audio.play().catch(()=>{}); else audio.pause(); }
function botao(){ const toca=!audio.paused; $("som").textContent=toca?"♪ Pausar música":"♪ Tocar música"; $("som").setAttribute("aria-pressed",toca); }
audio.onplay=audio.onpause=botao;
$("som").onclick=()=>musica(audio.paused);
// segurar o lacre
const env=$("env"); let espera, aberto=false;
function abre(){
  if(aberto) return; aberto=true; env.classList.remove("segurando"); env.classList.add("open");
  const q=env.getBoundingClientRect(); explode(q.left+q.width/2,q.top+q.height/2,30);
  setTimeout(()=>{ document.body.classList.add("aberto"); scrollTo(0,0); },900);
}
env.onpointerdown=()=>{ env.classList.add("segurando"); espera=setTimeout(()=>{abre(); musica(true);},1200); };
env.onpointerup=env.onpointerleave=env.onpointercancel=()=>{ if(aberto) musica(true); clearTimeout(espera); env.classList.remove("segurando"); };
env.oncontextmenu=e=>e.preventDefault();
env.onclick=e=>{ if(e.detail===0) abre(); };
// contador
const INICIO=new Date("2026-11-23T00:00:00-03:00");
function tempo(){ const min=Math.max(0,Math.floor((Date.now()-INICIO)/60000)); $("d").textContent=Math.floor(min/1440); $("h").textContent=Math.floor(min/60)%24; $("m").textContent=min%60; }
tempo(); setInterval(tempo,15000);
// constelacao
const P=[[100,55],[160,25],[180,85],[100,160],[20,85],[40,25]], svg=$("const");
function el(tag,a){ const e=document.createElementNS("http://www.w3.org/2000/svg",tag); for(const q in a) e.setAttribute(q,a[q]); svg.appendChild(e); return e; }
const linhas=P.map((p,j)=>{const q=P[(j+1)%6]; return el("line",{x1:p[0],y1:p[1],x2:q[0],y2:q[1]});});
const pontos=P.map(p=>el("circle",{cx:p[0],cy:p[1],r:5}));
let i=0;
$("sortear").onclick=()=>{
  const j=i%6; $("motivo").textContent=MOTIVOS[j]; pontos[j].classList.add("on");
  if(j>0) linhas[j-1].classList.add("on");
  if(j===5){ linhas[5].classList.add("on"); $("sortear").textContent="Rever os motivos"; }
  i++;
};
let fugas = 0;
$("nao").onclick = () => {
  fugas++;
  $("nao").textContent = ["Tem certeza?","Pensa bem...","Errou o botão","Só tem uma opção 😌"][Math.min(fugas-1,3)];
  $("sim").style.fontSize = Math.min(1.05+fugas*.35,2.8)+"rem";
  if(fugas>=4) $("nao").hidden = true;
};
$("sim").onclick = () => {
  $("pergunta").textContent = "Nós dois juntos para todo o sempre! Eu te amo demais ❤️";
  $("nao").hidden = true;
  explode(innerWidth/2, innerHeight*.75, 140);
};
