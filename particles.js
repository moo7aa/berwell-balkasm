const canvas=document.createElement('canvas');
canvas.id='particle-canvas';
canvas.style.position='fixed';
canvas.style.top='0'; canvas.style.left='0';
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
canvas.style.zIndex='-2';
document.body.appendChild(canvas);
const ctx=canvas.getContext('2d');
let particles=[];
for(let i=0;i<150;i++){
  particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2+1,s:Math.random()*1.5});
}
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(177,78,255,0.5)'; // purple
    ctx.fill();
    p.y-=p.s;
    if(p.y<0)p.y=canvas.height;
  });
  requestAnimationFrame(animate);
}
animate();
window.addEventListener('resize',()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight;});
