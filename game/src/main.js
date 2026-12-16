
const c=document.getElementById('c'),x=c.getContext('2d'),hud=document.getElementById('hud');
let level=1,found=new Set(),hintUntil=0,time=120,last=Date.now();
const scenes=[{name:'Garden',diffs:[[150,120],[320,300],[470,180],[210,430],[390,90],[90,350]]},{name:'Harbor',diffs:[[180,200],[350,140],[460,380],[120,420],[300,320],[430,90],[240,470]]}];
function scene(){return scenes[(level-1)%scenes.length]}
function drawPanel(ox,alt){
 x.save();x.translate(ox,0);x.fillStyle='#bfe3ff';x.fillRect(0,0,540,560);
 x.fillStyle='#ffe27a';x.beginPath();x.arc(alt?460:90,80,42,0,7);x.fill();
 x.fillStyle='#7ec850';x.fillRect(0,380,540,180);
 x.fillStyle='#fff';[120,300,450].forEach((cx,i)=>{x.beginPath();x.ellipse(cx,90+i*25,70,28,0,0,7);x.fill()});
 // house
 x.fillStyle='#f4a261';x.fillRect(180,240,180,160);x.fillStyle='#c0392b';x.beginPath();x.moveTo(160,240);x.lineTo(270,150);x.lineTo(380,240);x.fill();
 x.fillStyle=alt?'#2a9d8f':'#264653';x.fillRect(245,310,55,90);
 x.fillStyle='#fff';x.fillRect(205,270,45,45);x.fillRect(305,270,45,45);
 // tree
 x.fillStyle='#7f4f24';x.fillRect(90,300,24,110);x.fillStyle='#2d6a4f';x.beginPath();x.arc(102,270,65,0,7);x.fill();
 x.fillStyle='#e63946';[[70,240],[120,290],[95,320]].forEach(p=>{if(!(alt&&p[0]==120)){x.beginPath();x.arc(p[0],p[1],10,0,7);x.fill()}});
 // flowers / extras differences drawn as objects
 const cols=['#ff006e','#ffbe0b','#8338ec','#3a86ff','#06d6a0','#fb5607','#ff006e'];
 scene().diffs.forEach((d,i)=>{ if(alt && i%2==0) return; x.fillStyle=cols[i%cols.length]; x.beginPath(); x.arc(d[0],d[1],16,0,7); x.fill(); x.fillStyle='#fff'; x.beginPath(); x.arc(d[0],d[1],6,0,7); x.fill(); });
 if(alt){x.fillStyle='#111';x.beginPath();x.arc(430,430,22,0,7);x.fill();x.fillStyle='#fff';x.fillText('cat',415,435)}
 x.restore();
}
function draw(){
 const s=scene(); x.clearRect(0,0,1100,560); drawPanel(5,false); drawPanel(555,true);
 x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(5,0,540,560);x.strokeRect(555,0,540,560);
 found.forEach(i=>{const d=s.diffs[i];[5,555].forEach(ox=>{x.strokeStyle='#00ff88';x.lineWidth=5;x.beginPath();x.arc(ox+d[0],d[1],28,0,7);x.stroke()})});
 if(Date.now()<hintUntil){const i=s.diffs.findIndex((_,j)=>!found.has(j)); if(i>=0){const d=s.diffs[i];x.strokeStyle='yellow';x.lineWidth=4;x.strokeRect(5+d[0]-35,d[1]-35,70,70)}}
 hud.textContent=`Level ${level} ${s.name} — Found ${found.size}/${s.diffs.length} — Remaining ${s.diffs.length-found.size} — Time ${Math.max(0,time)}s — Click a difference on either picture!`;
 if(found.size===s.diffs.length) hud.textContent+='  🎉 Scene complete! Press Next Scene';
}
c.onclick=e=>{const r=c.getBoundingClientRect();let px=(e.clientX-r.left)*1100/r.width,py=(e.clientY-r.top)*560/r.height; if(px>555)px-=550; else px-=5; scene().diffs.forEach((d,i)=>{if(Math.hypot(px-d[0],py-d[1])<35)found.add(i)}); draw()};
document.getElementById('hint').onclick=()=>{hintUntil=Date.now()+1500;time=Math.max(0,time-5);draw()};
document.getElementById('next').onclick=()=>{level++;found.clear();time=120;draw()};
const q=new URLSearchParams(location.search); if(q.get('shot')){found=new Set([0,1,2]);}
setInterval(()=>{if(!q.get('shot')&&time>0)time--;draw()},1000); draw();
