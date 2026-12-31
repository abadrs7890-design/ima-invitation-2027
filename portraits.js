names.push('تاج الغار','رواق العاج','خاتم الزمرد','شرفة الحجاز','وسام الرئيس','المخطوطة','ليلة التكريم','قوس اللؤلؤ','حرير البحر','التوقيع الذهبي');
let portrait=null,zoom=1,px=0,py=0;
const themes=[
 ['#031b36','#073c66',0,'round'],['#f9f3e6','#003260',1,'arch'],
 ['#003c36','#07594d',2,'round'],['#fffaf1','#e7d9ba',0,'oval'],
 ['#052649','#03172b',1,'round'],['#fffaf2','#174c43',2,'oval'],
 ['#051933','#03345c',0,'arch'],['#fcf6eb','#e5d5b0',1,'round'],
 ['#073a48','#002c38',2,'round'],['#fff9ed','#00284e',0,'rect']
];
function vipCard(canvas,id,imgs,guest,time,venue,role='',company=''){
 const k=id-47,[base,side,layout,shape]=themes[k],dark=k%2===0,center=layout===2;
 c=canvas.getContext('2d');c.setTransform(canvas.width/1200,0,0,canvas.width/1200,0,0);logo=imgs[5];
 const ink=dark?'#fffaf0':'#052f50',accent=dark?'#f3d598':'#80591f',gold=grad(0,0,1200,800,'#aa7831','#fae4ac','#bd9452','#fce4ad','#956a30');
 const tx=center?600:layout?815:385,fx=center?600:layout?245:955,fy=center?259:316;
 const panelDark=dark||[1,9].includes(k),pin=panelDark?W:ink,pa=panelDark?'#f4d798':accent;
 function rule(x,y,w){box(x-w/2,y,w/2-12,1.5,gold);box(x+12,y,w/2-12,1.5,gold);c.save();c.translate(x,y);c.rotate(pi/4);box(-5,-5,10,10,gold);c.restore()}
 function line(t,x,y,z,f=ink,font='Reg',m=644,sp=0){text(t,x,y,z,f,font,m,'center',sp)}
 function frame(x,y,w,h,sz=1.5){c.lineWidth=sz;c.strokeStyle=gold;c.strokeRect(x,y,w,h)}
 box(0,0,1200,800,grad(0,0,1170,800,base,dark?side:'#fffdf7',base));
 if(!center){
  const left=layout?0:710;
  if([1,4,9].includes(k)){box(left,0,490,800,side);box(layout?488:710,0,3,800,gold)}
  else {box(layout?510:690,105,1.5,590,gold)}
 }
 if([2,5,7].includes(k)){
  for(let a of [-1,1])for(let b of [-1,1]){
   c.save();c.translate(a===1?0:1200,b===1?0:800);c.scale(a,b);
   for(let j=0;j<19;j++){c.beginPath();c.moveTo(0,130+j*6);c.bezierCurveTo(90+j*3,138,100,14+j*6,310+j*6,0);c.strokeStyle=gold;c.lineWidth=.85;c.stroke()}c.restore()
  }
 }
 if([3,6,8].includes(k)){
  for(const s of [-1,1]){c.save();c.translate(s<0?1200:0,0);c.scale(s,1);
   for(let j=0;j<12;j++){c.beginPath();c.moveTo(38+j*1.6,760);c.lineTo(38+j*1.6,220);c.quadraticCurveTo(38+j*1.6,38+j*1.6,152,38+j*1.6);c.lineWidth=1;c.strokeStyle=gold;c.stroke()}c.restore()}
 }
 frame(22,22,1156,756);if([0,3,4,5,9].includes(k))frame(30,30,1140,740,.85);
 const w=center?184:[0,4].includes(k)?228:302,h=shape==='round'?w:center?206:376;
 function outline(d){
  c.beginPath();let a=w/2+d,b=h/2+d;
  if(shape==='rect')c.rect(fx-a,fy-b,2*a,2*b);
  else if(shape==='arch'){c.arc(fx,fy-b+a,a,Math.PI,Math.PI*2);c.lineTo(fx+a,fy+b);c.lineTo(fx-a,fy+b);c.closePath()}
  else c.ellipse(fx,fy,a,b,0,0,2*pi);
 }
 if([0,4,5].includes(k))for(let s of [-1,1]){
  let sc=center?.54:.59;giltBranch(fx-s*(w/2+(center?19:20)),fy+230*sc,s,sc)
 }
 for(const d of [5,12]){outline(d);c.strokeStyle=gold;c.lineWidth=d===5?3:1.25;c.stroke()}
 c.save();outline(0);c.clip();
 box(fx-w/2,fy-h/2,w,h,grad(fx-w/2,fy-h/2,fx+w/2,fy+h/2,'#0e4964','#062540'));
 if(portrait){
  cropInto(fx,fy,w,h)
 }else{
  const parts=guest.trim().split(/\s+/);
  if(parts.length>1&&/^(dr|prof|mr|mrs|ms|eng|h\.e)\.?$/i.test(parts[0]))parts.shift();
  const monogram=!d.named?'2027':Array.from(parts[0])[0]+(parts.length>1?Array.from(parts.at(-1))[0]:'');
  line(monogram.toUpperCase(),fx,fy+w*.082,w*.265,'#ffe1a3','Rom',w*.8);
  rule(fx,fy+w*.185,w*.36)
 }
 c.restore();
 const when='Saturday, 23 January 2027'+(time?'   ·   '+time:''),place=(venue?venue+'   ·   ':'')+'Jeddah, Saudi Arabia';
 if(center){
  badge(555,39,90);line('Saudi Arabia Western Province Chapter',600,120,21,ink,'Bold');
  if(d.named)line(heading,600,402,34,accent,'It',760,1);
  line(guest,600,453,51,accent,'It',932);
  line([role,company].filter(Boolean).join('   ·   '),600,489,23,ink,'Reg',962);
  line('The Board of Directors cordially invites you to the',600,role||company?535:518,26,ink,'Reg',872);
  line('Graduation Recognition Ceremony',600,600,60,ink,'Rom',1000);
  rule(600,635,232);line(when,600,676,29,ink,'Bold',895);line(place,600,721,25,ink,'Reg',884)
 }else{
  badge(tx-60,86,120);line('Saudi Arabia Western Province Chapter',tx,198,23,ink,'Bold');
  rule(tx,239,212);
  {line('The Board of Directors',tx,311,29);line('cordially invites you to the',tx,353,29)}
  line('Graduation',tx,449,77,ink,k===6?'Bod':'Rom',587);
  line('Recognition Ceremony',tx,518,63,ink,'Rom',554);
  rule(tx,564,209);line(when,tx,631,28,ink,'Bold',570);line(place,tx,683,25,ink,'Reg',565);
  if(d.named)line(heading,fx,104,40,pa,'It',380,1);
  line(guest,fx,591,53,pa,'It',361);
  if(role)line(role,fx,642,24,pin,'Bold',361);
  if(company)line(company,fx,role?681:646,23,pin,'Reg',361);
  rule(fx,role||company?719:655,146)
 }
}

// Share the same crop coordinates across card, envelope and mail.
function cropInto(x,y,w,h){
 const scale=Math.max(w/portrait.width,h/portrait.height)*zoom,sw=portrait.width*scale,sh=portrait.height*scale;
 c.drawImage(portrait,x-sw/2+px*(sw-w)/2,y-sh/2+py*(sh-h)/2,sw,sh)
}
function cameo(x,y,r){
 c.save();c.shadowColor='#041e3966';c.shadowBlur=16;c.shadowOffsetY=5;
 c.beginPath();c.arc(x,y,r+7,0,2*pi);c.fillStyle=grad(x-r,y-r,x+r,y+r,'#996e35','#fff1ba','#b78c47','#ffe4aa');c.fill();
 c.shadowColor='transparent';c.beginPath();c.arc(x,y,r+3,0,2*pi);c.fillStyle='#072847';c.fill();
 c.beginPath();c.arc(x,y,r,0,2*pi);c.clip();cropInto(x,y,2*r,2*r);c.restore()
}
function profileHeader(color,y,r){
 brand(325,y-34,color,108);
 box(740,y-39,1.2,78,G);cameo(837,y,r)
}
function artPortrait(id){
 const left=[6,11,17,19,22,26,27,29,32,34,35,38].includes(id);
 const x=({8:1017,35:231,40:1000,11:256,17:256,26:257,34:257})[id]||(left?267:938);
 const r=id===8?111:id===40?128:151;
 cameo(x,391,r);
}
