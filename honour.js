// Two "guest of honour" VIP cards built with the studio's own helpers (grad, box, text, badge, giltBranch, cropInto).
function honourCard(canvas,id,imgs,guest,time,venue,role='',company=''){
 c=canvas.getContext('2d');c.setTransform(canvas.width/1200,0,0,canvas.width/1200,0,0);logo=imgs[5];
 const gold=grad(0,0,1200,800,'#aa7831','#fae4ac','#bd9452','#fce4ad','#956a30');
 const cred=[role,company].filter(Boolean).join('   ·   ');
 const when='Saturday, 23 January 2027'+(time?'   ·   '+time:''),place=(venue?venue+'   ·   ':'')+'Jeddah, Saudi Arabia';
 function line(t,x,y,z,f,font='Reg',m=1000,sp=0){text(t,x,y,z,f,font,m,'center',sp)}
 function rule(x,y,w){box(x-w/2,y,w/2-12,1.5,gold);box(x+12,y,w/2-12,1.5,gold);c.save();c.translate(x,y);c.rotate(pi/4);box(-5,-5,10,10,gold);c.restore()}
 function frame(x,y,w,h,sz=1.5){c.lineWidth=sz;c.strokeStyle=gold;c.strokeRect(x,y,w,h)}
 function corners(m,len){for(const [x,y,sx,sy] of [[m,m,1,1],[1200-m,m,-1,1],[m,800-m,1,-1],[1200-m,800-m,-1,-1]]){
  c.save();c.translate(x,y);c.scale(sx,sy);c.strokeStyle=gold;c.lineWidth=2;
  c.beginPath();c.moveTo(0,len);c.lineTo(0,0);c.lineTo(len,0);c.stroke();
  c.beginPath();c.moveTo(10,len*.7);c.lineTo(10,10);c.lineTo(len*.7,10);c.lineWidth=1;c.stroke();
  c.translate(22,22);c.rotate(pi/4);box(-5,-5,10,10,gold);c.restore()}}
 function photoCircle(x,y,r){
  c.save();c.shadowColor='#00000088';c.shadowBlur=24;c.shadowOffsetY=6;
  c.beginPath();c.arc(x,y,r+9,0,2*pi);c.fillStyle=gold;c.fill();c.restore();
  c.beginPath();c.arc(x,y,r+4,0,2*pi);c.fillStyle='#061a33';c.fill();
  c.save();c.beginPath();c.arc(x,y,r,0,2*pi);c.clip();
  box(x-r,y-r,2*r,2*r,grad(x-r,y-r,x+r,y+r,'#0e4964','#062540'));if(portrait)cropInto(x,y,2*r,2*r);c.restore();
  c.beginPath();c.arc(x,y,r+16,0,2*pi);c.strokeStyle=gold;c.lineWidth=1.2;c.stroke()}
 if(id===57){ // Guest of Honour: midnight & gold, everything centred on the guest
  box(0,0,1200,800,grad(0,0,1200,800,'#050f22','#0b2a4f','#06152b'));
  const glow=c.createRadialGradient(600,330,40,600,330,520);glow.addColorStop(0,'#1c4a7c55');glow.addColorStop(1,'#00000000');box(0,0,1200,800,glow);
  frame(24,24,1152,752,2);frame(34,34,1132,732,.8);corners(48,70);
  badge(536,42,128);
  line('A Special Invitation',600,182,66,'#f6dc9f','It',900,1);
  line('IN HONOUR OF OUR DISTINGUISHED GUEST',600,218,17,'#e9cf95','Bold',800,5);
  const fy=352,r=86;for(const s of [-1,1])giltBranch(600-s*(r+26),fy+230*.47,s,.47);
  photoCircle(600,fy,r);
  line(guest,600,512,64,'#f6dc9f','It',980);
  if(cred)line(cred,600,550,23,'#fffaf0','Bold',960,1);
  rule(600,578,260);
  line('The Board of Directors of the IMA Saudi Arabia Western Province Chapter',600,618,22,'#fffaf0','Reg',980);
  line('is honoured to invite you to the',600,647,22,'#fffaf0','Reg',980);
  line('Graduation Recognition Ceremony',600,700,50,'#fffaf0','Rom',1000);
  line(when+'      '+place,600,742,21,'#f3d598','Bold',1060);
 }else{ // id 58 Reserved for you: ivory page, guest name leads, navy portrait panel
  box(0,0,1200,800,grad(0,0,1200,800,'#fffaf1','#fffdf8','#f6eddb'));
  box(770,0,430,800,grad(770,0,1200,800,'#04203f','#003260','#021a33'));box(767,0,3,800,gold);
  frame(22,22,1156,756,1.5);frame(30,30,1140,740,.8);
  const fx=985,fy=372,w=246,h=330;
  for(const s of [-1,1])giltBranch(fx-s*(w/2+10),fy+230*.5,s,.5);
  function arch(d){c.beginPath();const a=w/2+d,b=h/2+d;c.arc(fx,fy-b+a,a,pi,2*pi);c.lineTo(fx+a,fy+b);c.lineTo(fx-a,fy+b);c.closePath()}
  for(const d of [6,14]){arch(d);c.strokeStyle=gold;c.lineWidth=d===6?3:1.2;c.stroke()}
  c.save();arch(0);c.clip();box(fx-w/2,fy-h/2,w,h,grad(fx-w/2,fy-h/2,fx+w/2,fy+h/2,'#0e4964','#062540'));if(portrait)cropInto(fx,fy,w,h);c.restore();
  // ribbon
  const ry=fy+h/2+30;c.save();c.fillStyle=gold;c.beginPath();c.moveTo(fx-165,ry-24);c.lineTo(fx+165,ry-24);c.lineTo(fx+150,ry);c.lineTo(fx+165,ry+24);c.lineTo(fx-165,ry+24);c.lineTo(fx-150,ry);c.closePath();c.fill();c.restore();
  text('GUEST OF HONOUR',fx,ry+7,19,'#05264a','Bold',300,'center',4);
  badge(925,64,120);
  const tx=400,navy='#052f50',brown='#80591f';
  line('A Special Invitation',tx,135,70,brown,'It',660,1);
  line('RESERVED EXCLUSIVELY FOR',tx,180,17,brown,'Bold',600,5);
  line(guest,tx,272,72,navy,'It',680);
  if(role)line(role,tx,318,25,navy,'Bold',660);
  if(company)line(company,tx,role?352:318,23,navy,'Reg',660);
  rule(tx,392,250);
  line('The Board of Directors of the IMA Saudi Arabia',tx,442,24,navy,'Reg',660);
  line('Western Province Chapter is honoured to invite you to the',tx,474,24,navy,'Reg',660);
  line('Graduation',tx,555,72,navy,'Rom',640);
  line('Recognition Ceremony',tx,614,54,navy,'Rom',640);
  rule(tx,648,200);
  line(when,tx,694,26,navy,'Bold',660);line(place,tx,734,22,navy,'Reg',660);
 }
}
// Portrait VIP card (design 59) on the chapter's navy template: photo, name and title are the only per-guest parts.
function vipPortrait(canvas,tpl,guest,role='',company=''){
 c=canvas.getContext('2d');c.setTransform(canvas.width/1122,0,0,canvas.width/1122,0,0);
 c.drawImage(tpl,0,0,1122,1402);
 const cx=558,cy=387,R=137;
 c.save();c.shadowColor='#00000080';c.shadowBlur=18;c.shadowOffsetY=5;
 c.beginPath();c.arc(cx,cy,R,0,2*pi);c.fillStyle=grad(cx-R,cy-R,cx+R,cy+R,'#a87a35','#f7e0a6','#c3964c','#f3d598','#9c7232');c.fill();c.restore();
 c.beginPath();c.arc(cx,cy,R-4,0,2*pi);c.fillStyle='#071a33';c.fill();
 c.save();c.beginPath();c.arc(cx,cy,R-8,0,2*pi);c.clip();
 if(portrait){box(cx-R,cy-R,2*R,2*R,'#c9cbce');cropInto(cx,cy,2*(R-8),2*(R-8))}
 else{const ini=vipInitials(guest);
  if(ini){const rg=c.createRadialGradient(cx,cy-40,10,cx,cy,R);rg.addColorStop(0,'#123a66');rg.addColorStop(1,'#051a33');box(cx-R,cy-R,2*R,2*R,rg);
   c.beginPath();c.arc(cx,cy,R-26,0,2*pi);c.strokeStyle='#c99848';c.lineWidth=1.2;c.stroke();
   c.shadowColor='#00000099';c.shadowBlur=8;c.shadowOffsetY=3;
   text(ini,cx,cy+38,ini.length>2?86:108,grad(cx-80,cy-60,cx+80,cy+60,'#f9e3a8','#d9ad5c','#f3d598','#b98a3e'),'Rom',2*R-70,'center',2)}
  else box(cx-R,cy-R,2*R,2*R,grad(cx-R,cy-R,cx+R,cy+R,'#d9dadc','#b9bbbe'))}
 c.restore();
 c.save();c.shadowColor='#00000099';c.shadowBlur=6;c.shadowOffsetY=3;
 text(guest,561,588,84,grad(0,525,0,595,'#fbe7b0','#e8c174','#cfa052'),'Rom',820,'center');
 const cred=[role,company].filter(Boolean).join('   \u2022   ');
 if(cred){c.font='32px Reg';c.textAlign='center';c.letterSpacing='0.5px';const w=c.measureText(cred).width;if(w>820)c.font=(32*820/w)+'px Reg';c.fillStyle='#ffffff';c.strokeStyle='#ffffff';c.lineWidth=.9;c.fillText(cred,561,647);c.shadowColor='transparent';c.strokeText(cred,561,647)}
 c.restore();
}
function vipInitials(name){
 if(!name||/^(A Special Invitation|Your Name)$/i.test(name.trim()))return '';
 const w=name.split(',')[0].replace(/^\s*(mr|mrs|ms|miss|dr|eng|prof)\.?\s+/i,'').trim().split(/\s+/).filter(Boolean);
 if(!w.length)return '';
 return ((w[0][0]||'')+(w.length>1?w[w.length-1][0]:'')).toUpperCase();
}
