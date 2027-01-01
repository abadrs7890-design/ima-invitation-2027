// Draws the IMA Ceremony 2027 entry pass on a canvas. Needs qrcode.js. drawImaPass({id,name,type}) -> Promise<canvas>
(function(){
const TH={VIP:{bg:'#081630',bg2:'#122c50',fr:'#c9a24d',ac:'#f6dc9f',label:'VIP GUEST'},Honoree:{bg:'#081c46',bg2:'#173f8a',fr:'#8cb2eb',ac:'#d6e4fa',label:'HONOREE'},Regular:{bg:'#0a3822',bg2:'#186e42',fr:'#96dcaf',ac:'#e2f6e9',label:'GUEST'}};
window.IMA_PASS_THEME=TH;
window.drawImaPass=function(j){return new Promise(res=>{
 let name=String(j.name||'');const test=!!j.test||/\(test pass\)\s*$/i.test(name);name=name.replace(/\s*\(test pass\)\s*$/i,'');
 const t=TH[j.type]||TH.Regular;const W=900,H=1300;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,t.bg);g.addColorStop(1,t.bg2);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle=t.fr;x.lineWidth=4;x.strokeRect(28,28,W-56,H-56);x.lineWidth=1;x.strokeRect(42,42,W-84,H-84);
 const ctr=(y,s,font,col)=>{x.font=font;x.fillStyle=col;x.textAlign='center';x.fillText(s,W/2,y)};
 const logo=new Image();logo.onload=()=>{const h=90,w=logo.width*h/logo.height;x.drawImage(logo,(W-w)/2,78,w,h);finish()};logo.onerror=finish;logo.src='mark.png';
 function finish(){
  ctr(212,'SAUDI ARABIA · WESTERN PROVINCE CHAPTER','bold 19px Arial',t.ac);
  ctr(268,'Graduation Recognition Ceremony','italic 44px Georgia',"#fff");
  x.font='bold 46px Arial';const tw=x.measureText(t.label).width;x.fillStyle=t.fr;rr((W-tw)/2-40,304,tw+80,80,40);x.fill();ctr(362,t.label,'bold 46px Arial',t.bg);
  const q=qrcode(0,'M');q.addData('IMA2027:'+j.id);q.make();const n=q.getModuleCount(),qs=540,cell=qs/n,x0=(W-qs)/2,y0=420;
  x.fillStyle='#fff';rr(x0-26,y0-26,qs+52,qs+52,26);x.fill();x.strokeStyle=t.fr;x.lineWidth=6;x.stroke();
  x.fillStyle='#0a1423';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(Math.floor(x0+k*cell),Math.floor(y0+r*cell),Math.ceil(cell),Math.ceil(cell));
  let fs=52;do{x.font='bold '+fs+'px Georgia';fs-=2}while(x.measureText(name).width>W-140&&fs>26);ctr(1060,name,x.font,'#fff');
  ctr(1112,test?'TEST PASS':'ENTRY PASS · ADMITS ONE','bold 20px Arial',t.ac);
  ctr(1164,'Saturday, 23 January 2027 · Jeddah','26px Arial','#fff');ctr(1208,'Please present this pass at the entrance','22px Arial',t.ac);
  res(c);
 }
})};
})();
