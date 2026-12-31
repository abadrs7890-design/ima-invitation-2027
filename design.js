const heading='A Special Invitation';
function credentials(){return [d.job,d.company].filter(Boolean).join('  ·  ')}
function honor(t,guest,accent,ink,y,face='It'){
 if(d.named)t(heading,y-74,23,accent,'Bold',2);
 t(guest,y,61,accent,face);
 if(credentials())t(credentials(),y+41,23,ink,'Reg')
}
const N='#003260',L='#B7DA9B',W='#fffefa',P='#f6f2e8',K='#061c33',G='#d6b47a',D='#376449',T='#09685f',pi=Math.PI;
let c,logo,seed=897;function r(){seed=seed*16807%2147483647;return seed/2147483647}
function grad(x,y,u,v,...cols){let g=c.createLinearGradient(x,y,u,v);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(a,f,w=0){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);paint(f,w)}
function text(s,x,y,z,f,font='Reg',max=1100,align='left',space=0){c.save();c.fillStyle=f;c.font=z+'px '+font;c.textAlign=align;c.letterSpacing=space+'px';let width=c.measureText(s).width;if(width>max)c.font=(z*max/width)+'px '+font;c.fillText(s,x,y,max);c.restore()}
function badge(x,y,w=119){c.drawImage(logo,x,y,w,w/1.59)}
function brand(x,y,f,w=119){badge(x,y,w);text('Saudi Arabia',x+w+18,y+w*.26,22,f,'Bold');text('Western Province Chapter',x+w+18,y+w*.51,21,f)}
const names=['رواشين البلد','نافورة جدة','شرفة الغروب','ألوان البلد','الكورنيش','أقواس الحجاز','جدة المحفورة','خيوط الذهب','غصن التكريم','الكريستال','الحرير الأخضر','ضوء المسرح','الزجاج الأزرق','الكتاب المذهّب','ورق الغار','الزيتون','الريشة','الضوء والنقش','درجات النور','الغار والكحلي']
names.push("بيت الحجاز","شراع البحر الأحمر","نخيل جدة","باب البلد","الذهب والزمرد","شراع التميّز","سعف ذهبي","ميدالية الإنجاز","الصقر العاجي","ينبوع اللؤلؤ","نجمة الحجاز","لؤلؤة البحر","نافورة المساء","فوانيس البلد","ساحل المرجان","شمس المشربية","شهادة التميّز","حبر الذهب","صفحات مضيئة","شرّابة التخرج")
names.push("إكليل التكريم")
names.push("وسام الغار","قوس الزمرد","ميدالية الشابتر","أشعة الذهب","القاعة العاجية")
function draw(cv,i,imgs,guest=heading,time='',venue=''){
if(i>=42)return formal(cv,i,imgs,guest,time,venue);
if(i===41)return laurelCard(cv,imgs,guest,time,venue);
if(i>20)return premium(cv,i,imgs,guest,time,venue);
 c=cv.getContext('2d');c.setTransform(cv.width/1200,0,0,cv.width/1200,0,0);logo=imgs[5];
 let dark=i>20?deep(i):[2,3,5,7,8,9,10,11,12,13,14,20].includes(i),bg=dark?'#031932':'#fffaf1',fg=dark?W:N,ac=dark?'#f4d59b':'#79603b',x=62,m=620,al='left',mode=i%3;
 function pic(k,X,Y,w,h,fx=.5,fy=.5){let im=imgs[Math.floor((k-1)/4)],a=im.width/2-14,b=im.height/2-14,u=(k-1)%2*(a+14)+7,v=Math.floor((k-1)%4/2)*(b+14)+7,s=Math.min(a/w,b/h);c.drawImage(im,u+(a-w*s)*fx,v+(b-h*s)*fy,w*s,h*s,X,Y,w,h)}
 function outline(X,Y,w,h){c.strokeStyle=dark?'#ddc390bb':'#b59559aa';c.lineWidth=1.3;c.strokeRect(X,Y,w,h)}
 function middle(){x=600;al='center';m=865}
 box(0,0,1200,800,bg);
 if(i===1||i===7){middle();let im=imgs[6];c.drawImage(im,0,779,1536,245,0,608,1200,192);if(i===1){box(0,0,1200,610,'#fff5ea');box(0,595,1200,42,grad(0,595,0,637,'#fff5ea','#fff5ea00'))}else{box(0,580,1200,130,grad(0,580,0,710,bg,bg+'00'));box(0,607,1200,193,'#03213b33')}mode=4}
 if([2,5,9,10,11,13,14,16,17].includes(i)){
 let k={2:1,5:4,9:5,10:6,11:13,13:16,14:20,16:9,17:11}[i];let flip=i===11||i===17;
 c.save();if(flip){c.translate(1200,0);c.scale(-1,1);x=536}
 pic(k,400,0,800,800);box(395,0,805,800,grad(395,0,i===2?970:935,0,bg,bg+'ef',bg+'91',bg+'00'));c.restore();
 if(i===9||i===16)outline(22,22,1156,756);if(i===10||i===14)m=566;if(i===11||i===13)ac=L;
 }
 if([3,12,18].includes(i)){pic(i===3?3:i===12?19:12,0,0,1200,800);middle();m=690;box(207,36,786,728,bg);outline(219,48,762,704)}
 if([4,6,19].includes(i)){let left=i===6||i===19,X=left?48:708; c.save();c.beginPath();c.roundRect(X,48,445,704,[223,223,0,0]);c.clip();pic(i===4?18:i===6?2:14,X,48,445,704);c.restore();x=left?552:51;m=596;if(i===19)ac=T}
 if(i===8){let im=imgs[7];box(0,0,1200,800,'#031222');c.drawImage(im,1180,0,356,1024,895,0,306,800);box(887,0,120,800,grad(887,0,1007,0,'#031222','#03122200'));m=814;mode=2}
 if(i===15||i===20){middle();m=738;let im=imgs[8];c.drawImage(im,0,0,195,1024,0,0,202,800);c.drawImage(im,1335,0,201,1024,998,0,202,800);if(i===15){bg='#fdf3e9';box(196,0,808,800,bg);box(140,0,67,800,grad(140,0,207,0,bg+'00',bg));box(992,0,65,800,grad(992,0,1057,0,bg,bg+'00'))}else{box(187,0,826,800,N);outline(205,20,790,760)}}
 let ct=al==='center',font=[5,10,13,19].includes(i)?'San':[3,8,15,17].includes(i)?'Bod':'Rom';
 const t=(s,y,z,f=fg,face='Reg',sp=0)=>text(s,x,y,z,f,face,m,al,sp);
 const rule=y=>{let xx=ct?x-65:x;box(xx,y,130,1.7,ac);c.save();c.translate(xx+65,y);c.rotate(pi/4);box(-4,-4,8,8,ac);c.restore()};
 let date='Saturday, 23 January 2027'+(time?'   ·   '+time:''),loc=(venue?venue+'   ·   ':'')+'Jeddah, Saudi Arabia';
 if(mode===4){if(portrait)profileHeader(fg,81,62);else brand(391,32,fg,111);if(d.named)t(heading,180,22,ac,'Bold',2);t(guest,246,60,ac,'It');t(credentials(),284,23);t('The Chapter Board cordially invites you to the',343,26);t('Graduation Recognition Ceremony',415,74,fg,'Rom');rule(465);t(date,530,33,fg,'Bold');t(loc,575,28);return}
 if(ct&&portrait)profileHeader(fg,130,65);else if(ct){badge(545,74,110);t('Saudi Arabia Western Province Chapter',179,23,fg,'Bold')}else brand(x,62,fg);
 let a='Graduation',b='Recognition Ceremony',z=font==='San'?56:72;
 if(mode===1){
  t(a,279,z,fg,font);t(b,348,z,fg,font);
  if(d.named)t(heading,411,22,ac,'Bold',2);
  t(guest,484,58,ac,'It');t(credentials(),523,22);t('We would be honored to welcome you.',570,24)
 }else{
  honor(t,guest,ac,fg,312,mode===3?'Rom':'It');
  t('The Chapter Board cordially invites you to the',411,25);
  t(a,484,z,fg,font);t(b,554,z,fg,font)
 }
 rule(600);t(date,663,29,fg,'Bold');t(loc,708,26)
}
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function deep(i){return [23,25,26,27,28,32,33,34,36,37,38,39,40,41,43,45].includes(i)}
function hero(canvas,i,imgs){
if(i>=42)return formal(canvas,i,imgs,"","","",true);
if(i===41)return laurelHeader(canvas);
if(i>20){panel(canvas.getContext("2d"),i,imgs,0,0,1200,306,[.36,.54,.30,.54,.45,.52,.37,.57,.35,.58,.50,.53,.47,.40,.58,.61,.45,.48,.56,.57][i-21]);return}
 const q=canvas.getContext('2d'),k=[0,1,3,18,4,2,0,0,5,6,13,19,16,20,0,9,11,12,14,0][i-1];
 if(k){let im=imgs[Math.floor((k-1)/4)],w=im.width/2,h=im.height/2;q.drawImage(im,(k-1)%2*w+7,Math.floor((k-1)%4/2)*h+(i===2?.45:i===5?.43:.32)*h,w-14,h*.30,0,0,1200,306)}
 else if(i<8)q.drawImage(imgs[6],0,780,1536,244,0,0,1200,306);
 else {let im=imgs[i===8?7:8];q.save();q.translate(1200,0);q.rotate(Math.PI/2);if(i===8)q.drawImage(im,1190,0,346,1024,0,0,306,1200);else q.drawImage(im,0,0,199,1024,0,0,306,1200);q.restore()}
}
function links(d){let cal='';if(d.start&&d.end&&d.end>d.start){let stamp=t=>'20270123T'+t.replace(':','')+'00';cal='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'IMA Graduation Recognition Ceremony',dates:stamp(d.start)+'/'+stamp(d.end),ctz:'Asia/Riyadh',location:[d.venue,'Jeddah, Saudi Arabia'].filter(Boolean).join(', ')}).toString()}
return [[d.rsvp,'Confirm attendance'],[cal,'Add to Google Calendar'],[d.map,'View location'],[d.web,'Open personal invitation']].filter(([s])=>s&&/^https:\/\//i.test(s))}
function mail(i,d,pic,mark,animated=false){
let dark=i>20?deep(i):[2,3,5,7,8,9,10,11,12,13,14,20].includes(i),bg=dark?'#041d36':i<8?'#fffaf1':'#fdf8ef',ink=dark?'#ffffff':'#002e53',accent=dark?'#eed49f':'#775526',align=[2,4,5,6,8,10,13,16,19].includes(i)?'left':'center',button=dark?'#b7da9b':'#003260',btnText=dark?'#062340':'white',title='Graduation Recognition Ceremony',when=d.start?d.start+(d.end?' – '+d.end:'')+' AST':'Time to be confirmed',place=d.venue?esc(d.venue)+', Jeddah':'Jeddah, Saudi Arabia',heroRow='<tr><td><img src="'+pic+'" width="640" alt="IMA Graduation Recognition Ceremony · 23 January 2027" style="width:100%;height:auto;display:block"></td></tr>',rows=links(d).map(([href,s],j)=>'<a target="_blank" rel="noopener" href="'+esc(href)+'" style="display:inline-block;margin:5px 6px 5px 0;font:bold 14px Arial;text-decoration:'+(j?'underline':'none')+';color:'+(j?ink:btnText)+';background:'+(j?bg:button)+';padding:'+(j?'10px 5px':'14px 20px')+'">'+s+'</a>').join('');
if(animated||i>=47||portrait||general)return `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#f1f4f7"><table role="presentation" width="100%"><tr><td align="center"><table role="presentation" width="640" style="width:100%;max-width:640px;background:white;text-align:center;color:#032849;font:17px/1.55 Georgia,serif" cellpadding="0" cellspacing="0">${heroRow}<tr><td style="padding:20px 6% 28px">${animated?'<div style="font:bold 12px Arial;color:#136455;letter-spacing:2px;margin:0 0 14px">'+(general?'YOUR INVITATION':'A SPECIAL INVITATION')+'</div>':''}${d.named?'<div style="font:italic 26px Georgia;margin:6px 0">Dear '+esc(d.guest)+',</div>':''}${animated&&credentials()?'<div style="font:15px Arial;margin-bottom:18px">'+esc(credentials())+'</div>':''}${animated?'The IMA Saudi Arabia Western Province Chapter invites you to the <b>Graduation Recognition Ceremony</b>.':(general?'Please join us for':'We would be honored to welcome you to')+' the IMA Graduation Recognition Ceremony.'}<p style="font:15px/1.6 Arial"><b>Saturday, 23 January 2027</b><br>${when}<br>${place}${d.hall?'<br>'+esc(d.hall):''}</p>${rows}${accountButtons()}${$('include').checked?thankBlock(i):''}${d.contact?'<p>Enquiries · '+esc(d.contact)+'</p>':''}</td></tr></table></td></tr></table></body></html>`;
return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title></head><body style="margin:0;background:#e5ebee"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center"><table role="presentation" width="640" cellpadding="0" cellspacing="0" bgcolor="${bg}" style="max-width:640px;width:100%;color:${ink};font:16px/1.55 Arial,sans-serif">
<tr><td style="padding:21px 6%"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td><img alt="IMA" width="88" src="${mark}" style="display:block"></td><td style="padding-left:14px;color:${ink};font:14px/1.4 Arial"><b>Saudi Arabia</b><br>Western Province Chapter</td></tr></table></td></tr>
${i%3!==1?heroRow:''}
<tr><td align="${align}" style="padding:28px 7% 24px;font:17px/1.55 Georgia,serif;color:${ink};overflow-wrap:anywhere">
<div style="font:bold 11px Arial;letter-spacing:2.5px;color:${accent}">A Special Invitation</div>
<p style="font:italic 28px/1.25 Georgia,serif;margin:18px 0 13px">${d.named?esc(d.guest):""}</p>
${credentials()?'<div style="margin-bottom:16px;font:16px Arial">'+esc(credentials())+'</div>':''}
The Board of Directors of the IMA Saudi Arabia Western Province Chapter invites you to the
<h1 style="margin:14px 0 18px;font:normal 35px/1.12 Georgia,serif;color:${ink}">Graduation<br>Recognition Ceremony</h1>
Join us as we honor the professionals who have earned their IMA certifications and celebrate the dedication behind their achievement.
<div style="margin-top:22px;padding:17px 0;border-top:1px solid ${accent};border-bottom:1px solid ${accent};font:16px/1.65 Arial;color:${ink}"><b>Saturday, 23 January 2027</b><br>${when}<br>${place}${d.hall?'<br>'+esc(d.hall):''}</div>
${rows?'<div style="margin-top:15px">'+rows+'</div>':''}
${accountButtons()}${$('include').checked?thankBlock(i):''}
${d.contact?'<div style="font:14px Arial;margin-top:17px">Enquiries · '+esc(d.contact)+'</div>':''}
</td></tr>${i%3===1?heroRow:''}</table></td></tr></table></body></html>`}
function eml(i,d,pic,mark,animated=false){
let wrap=s=>s.match(/.{1,76}/g).join('\r\n'),enc=s=>wrap(btoa(unescape(encodeURIComponent(s)))),img=(s,id,type)=>['--imaPart','Content-Type: image/'+type,'Content-ID: <'+id+'@invitation>','Content-Disposition: inline','Content-Transfer-Encoding: base64','',wrap(s.split(',')[1])];
return ['X-Unsent: 1','Subject: '+(general?'Invitation':'A Special Invitation')+' | IMA Graduation Recognition Ceremony | 23 January 2027','MIME-Version: 1.0','Content-Type: multipart/related; boundary="imaPart"','','--imaPart','Content-Type: multipart/alternative; boundary="imaBody"','','--imaBody','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',enc((!d.named?'':general?'Dear '+d.guest+',\n\n':[heading,d.guest,d.job,d.company].filter(Boolean).join('\n')+'\n\n')+'The IMA Saudi Arabia Western Province Chapter invites you to the Graduation Recognition Ceremony.\nSaturday, 23 January 2027 · '+(d.start?d.start+' '+d.end+' AST':'Time to be confirmed')+'\n'+[d.venue,d.hall,'Jeddah, Saudi Arabia',d.contact].filter(Boolean).join('\n')+'\n'+links(d).map(([h,s])=>s+': '+h).join('\n')+ '\nFollow our chapter\n'+Object.values(accounts).map(a=>a[1]).join('\n')+($('include').checked?'\nShare your thanks with IMA-Social.jpg. Online captions: '+guestLink(i):'')),'--imaBody','Content-Type: text/html; charset=UTF-8','Content-Transfer-Encoding: base64','',enc(mail(i,d,'cid:art@invitation','cid:logo@invitation',animated)),'--imaBody--',...img(pic,'art',animated?'gif':'jpeg'),...(!animated&&i<47&&!portrait&&!general?img(mark,'logo','png'):[]),'--imaPart--',''].join('\r\n')}
function panel(ctx,n,images,X,Y,w,h,f=.5){
 const k=n-21,im=images[9+Math.floor(k/4)],a=im.width/2,b=im.height/2,scale=Math.min((a-16)/w,(b-16)/h);
 ctx.drawImage(im,k%2*a+(a-w*scale)/2,Math.floor(k%4/2)*b+8+(b-16-h*scale)*f,w*scale,h*scale,X,Y,w,h)
}
function premium(cv,n,imgs,guest,time,venue){
 c=cv.getContext('2d');c.setTransform(cv.width/1200,0,0,cv.width/1200,0,0);logo=imgs[5];
 let dark=deep(n),bg=dark?(n>=37||n===23?'#032e2b':'#03182f'):(n===35?'#eef8f7':'#fff9ef'),ink=dark?W:N,accent=dark?'#f2d09a':(n<=24||n===35?'#00635c':'#805d2f');
 let x=66,m=608,ct=false,style=[0,1,2,3,2,0,3,1,2,3,0,1,0,2,1,3,0,1,2,3][n-21];
 const art=(...a)=>panel(c,n,imgs,...a),border=(a,b,w,h)=>{c.strokeStyle=dark?'#d6b47aaa':'#a78c5caa';c.lineWidth=1.4;c.strokeRect(a,b,w,h)};
 box(0,0,1200,800,bg);
 if([21,26,30,34,37].includes(n)){
 let left=n===26||n===34,X=left?0:686;
 art(X,0,514,800);box(left?514:683,0,3,800,G);
 if(n===21||n===37){border(24,24,1152,752);x=59;m=571}
 if(left)x=554;
 if(n===30){x=343;ct=true;m=580}
 }else if([22,24,28,32,36].includes(n)){
 let left=n===22||n===32,X=left?50:696,w=454;
 let R=n===28?[0,0,224,224]:n===22?[224,224,224,224]:[222,222,0,0];
 c.save();c.beginPath();c.roundRect(X,51,w,698,R);c.clip();art(X,51,w,698);c.restore();c.beginPath();c.roundRect(X-9,42,w+18,716,R.map(r=>r?r+9:0));c.strokeStyle=G;c.lineWidth=1.5;c.stroke();
 x=left?558:45;m=600;
 if(n===24||n===32){ct=true;x=left?855:345;m=583}
 }else if([23,31,39].includes(n)){
 art(0,0,1200,800);box(0,0,1200,800,'#06152320');
 let w=n===31?810:759;box(600-w/2,36,w,728,bg);border(614-w/2,50,w-28,700);ct=true;x=600;m=w-90;
 }else if(n===35||n===40){
 art(0,0,1200,800,n===40?.7:.5);x=n===35?504:84;m=602;box(x-42,36,696,728,bg);if(n===40)border(x-31,47,674,706)
 }else{
 let l=n===27||n===29||n===38;
 c.save();if(l){c.translate(1200,0);c.scale(-1,1);x=542}
 art(560,0,640,800);box(552,0,380,800,grad(552,0,920,0,bg,bg+'ed',bg+'93',bg+'00'));c.restore();m=596;
 if(n===25||n===38)border(24,24,1152,752)
 }
 let al=ct?'center':'left',face=[25,29,34,38].includes(n)?'Bod':[26,33,35,40].includes(n)?'San':'Rom';
 let t=(s,y,z,f=ink,font='Reg',sp=0)=>text(s,x,y,z,f,font,m,al,sp);
 if(portrait&&ct&&x===600)profileHeader(ink,130,65);else if(ct){badge(x-53,69,106);t('Saudi Arabia Western Province Chapter',171,23,ink,'Bold')}else brand(x,76,ink);
 let a='Graduation',b='Recognition Ceremony',big=face==='San'?54:70;
 if(style===1){
  t(a,279,big,ink,face);t(b,348,big,ink,face);
  if(d.named)t(heading,411,22,accent,'Bold',2);
  t(guest,484,58,accent,'It');t(credentials(),523,22);t('We would be honored to welcome you.',570,24)
 }else{
  honor(t,guest,accent,ink,312,style===3?'Rom':'It');
  t('The Chapter Board cordially invites you to the',411,25);
  t(a,484,big,ink,face);t(b,554,big,ink,face)
 }
 const yy=600;box(ct?x-64:x,yy,128,1.6,accent);c.save();c.translate(ct?x:x+64,yy);c.rotate(pi/4);box(-4,-4,8,8,accent);c.restore();
 t('Saturday, 23 January 2027'+(time?'   ·   '+time:''),658,28,ink,'Bold');t((venue?venue+'   ·   ':'')+'Jeddah, Saudi Arabia',704,26)
}

function giltBranch(x,y,mirror,scale){
 c.save();c.translate(x,y);c.scale(mirror*scale,scale);
 const gold=grad(0,-480,0,0,'#927044','#ffe5a9','#b88950','#fae5b8','#99723b');
 const stem=t=>[116*t*t-113*Math.sin(t*pi),-455*t];
 c.beginPath();for(let j=0;j<=100;j++)c.lineTo(...stem(j/100));
 c.strokeStyle=gold;c.lineWidth=2;c.stroke();
 for(let j=0;j<16;j++){
  let t=.055+.061*j,[a,b]=stem(t);
  for(let side of [-1,1]){
   if(j===15&&side===1)continue;
   c.save();c.translate(a,b);c.rotate(Math.atan2(232*t-113*pi*Math.cos(pi*t),455)+(j===15?0:side*(.82-.38*t)));
   let len=43+16*Math.sin(pi*t);
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-16,-14,-5,-len+14,1,-len);c.bezierCurveTo(5,-len+17,17,-20,0,0);
   c.fillStyle=grad(-9,0,10,0,'#906b35','#eed499','#a67d42','#ffeac0');c.fill();
   c.beginPath();c.moveTo(0,0);c.lineTo(1,-len+9);c.strokeStyle='#493c2d';c.lineWidth=.85;c.stroke();c.restore();
  }
 }
 c.restore()
}
function laurelHeader(canvas){
 c=canvas.getContext('2d');box(0,0,1200,306,grad(0,0,1200,0,K,N,K));
 for(let s of [-1,1])giltBranch(600-51*s,276,s,.52);
 text('2027',600,181,78,'#f9dfaa','Rom',188,'center');
}
function laurelCard(canvas,imgs,guest,time,venue){
 c=canvas.getContext('2d');c.setTransform(canvas.width/1200,0,0,canvas.width/1200,0,0);logo=imgs[5];
 let g=c.createRadialGradient(600,290,40,600,350,715);g.addColorStop(0,'#073964');g.addColorStop(1,'#03162d');box(0,0,1200,800,g);
 let gold=grad(40,40,1160,760,'#99733f','#ffe4ab','#bb995c','#ffeac1','#a68244');
 c.strokeStyle=gold;c.lineWidth=1.7;c.strokeRect(28,28,1144,744);
 c.beginPath();c.moveTo(75,40);c.lineTo(1125,40);c.arc(1160,40,35,pi,pi/2,true);c.lineTo(1160,725);c.arc(1160,760,35,-pi/2,-pi,true);c.lineTo(75,760);c.arc(40,760,35,0,-pi/2,true);c.lineTo(40,75);c.arc(40,40,35,pi/2,0,true);c.lineWidth=.9;c.stroke();
 for(let s of [-1,1])giltBranch(600-396*s,601,s,.93);
 const line=(str,y,size,font='Reg',color=W,max=790,spacing=0)=>text(str,600,y,size,color,font,max,'center',spacing);
 if(portrait)profileHeader(W,125,66);else{badge(540,71,120);
 line('Saudi Arabia Western Province Chapter',183,23,'Bold')}
 const rule=y=>{box(466,y,120,1,gold);box(614,y,120,1,gold);c.save();c.translate(600,y);c.rotate(pi/4);box(-4,-4,8,8,gold);c.restore()};
 rule(212);
 if(d.named)line(heading,256,23,'Bold','#ffe1a5',680,2);
 line(guest,320,61,'It','#ffe1a5',720);
 line(credentials(),358,23,'Reg',W,685);
 line('The Board of Directors cordially invites you to the',406,25);
 line('Graduation',478,65,'Rom');
 line('Recognition Ceremony',541,66,'Rom',W,774);
 line('Honoring our newly certified IMA professionals',586,25);
 rule(618);
 line('Saturday, 23 January 2027'+(time?'   ·   '+time:''),671,30,'Bold','#ffe1a5',970);
 line((venue?venue+'   ·   ':'')+'Jeddah, Saudi Arabia',717,26,'Reg',W,1000);
}
function formal(cv,id,imgs,guest,time,venue,header=false){
 c=cv.getContext('2d');c.setTransform(cv.width/1200,0,0,cv.width/1200,0,0);logo=imgs[5];
 const h=header?306:800,ivory='#fffaf0',navy='#03284b',green='#003d3a',dark=deep(id),ink=dark?ivory:navy,ac=dark?'#f6d89b':'#805822';
 const gold=grad(0,0,1200,h,'#a87936','#f5d99f','#b78944','#ffe3a4','#997032');
 const rect=(x,y,w,z,col=gold,size=1.6)=>{c.strokeStyle=col;c.lineWidth=size;c.strokeRect(x,y,w,z)};
 const stroke=(col=gold,w=1.5)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const circle=(x,y,r,col=gold,w=1.5)=>{c.beginPath();c.arc(x,y,r,0,2*pi);stroke(col,w)};
 function corners(fn){for(let a of [1,-1])for(let b of [1,-1]){c.save();c.translate(a===1?0:1200,b===1?0:h);c.scale(a,b);fn();c.restore()}}
 function wreath(x,y,s){c.save();c.translate(x,y);c.scale(s<.4?1.45:1,1);for(let a of [-1,1])giltBranch(-134*a*s,229*s,a,s);c.restore()}
 box(0,0,1200,h,id===43?grad(0,0,1200,h,'#002623','#064b44','#002926'):id===45?grad(0,0,0,h,K,N,K):grad(0,0,1200,h,'#eee3cc',ivory,'#fffdf6','#efe6d2'));
 if(id===42){
  for(let x of [0,1120]){box(x,0,80,h,navy);box(x+12,0,2,h,gold);box(x+66,0,2,h,gold);
   for(let y=h/2-480;y<h+60;y+=60){c.save();c.translate(x+40,y);c.rotate(pi/4);rect(-18,-18,36,36,gold,1);rect(-9,-9,18,18,gold,1);c.restore()}}
  rect(99,20,1002,h-40);rect(106,27,988,h-54,gold,.8);
  if(!header&&!portrait)wreath(600,126,.34);
 }
 if(id===43){
  rect(24,24,1152,h-48);rect(34,34,1132,h-68,gold,.8);
  corners(()=>{for(let j=0;j<12;j++){c.beginPath();c.moveTo(53+j*4,h/2);c.lineTo(53+j*4,245);c.quadraticCurveTo(54+j*4,52+j*5,331,53+j*5);stroke(gold,1)}
  c.translate(87,87);for(let j=0;j<3;j++){rect(-27,-27,54,54);c.rotate(pi/6)}});
 }
 if(id===44){
  let w=header?1200:420;box(0,0,w,h,grad(0,0,w,h,K,N,K));rect(22,22,w-44,h-44);rect(31,31,w-62,h-62,gold,.7);
  if(!header){box(420,0,6,h,gold);wreath(210,393,.66);circle(210,393,103);circle(210,393,96,gold,.8);
   if(portrait){badge(151,68,118);cameo(210,393,88);}else badge(146,350,128);text('2027',210,636,66,'#f7d394','Rom',260,'center',7);text('J E D D A H',210,684,19,W,'Bold',220,'center');}
 }
 if(id===45){
  rect(26,26,1148,h-52);corners(()=>{for(let j=0;j<=22;j++){
   c.beginPath();c.moveTo(40,40);c.lineTo(42+225*Math.cos(j*pi/44),42+225*Math.sin(j*pi/44));stroke(gold,j%4===0?2:1)}
   for(let r of [145,152,225,234]){c.beginPath();c.arc(40,40,r,0,pi/2);stroke(gold)}
   box(30,30,36,36,K);rect(30,30,36,36);rect(37,37,22,22)});
 }
 if(id===46){
  corners(()=>{for(let j=0;j<32;j++){c.beginPath();c.moveTo(0,85+j*7);c.bezierCurveTo(130+j*3,100,110,45+j*2,350+j*5,0);stroke('#b7995f',.85)}});
  rect(23,23,1154,h-46,'#a78950');rect(30,30,1140,h-60,navy,.85);
  if(!header)for(let a of [-1,1]){c.save();c.translate(600-405*a,550);c.scale(a,1);c.rotate(-.46);giltBranch(0,0,1,.56);c.restore()}
 }
 if(header){wreath(600,153,.47);text('2027',600,176,65,id===44||dark?'#ffdfaa':navy,'Rom',160,'center');return}
 const split=id===44,x=split?812:600,max=split?676:816;
 const tx=(s,y,z,font='Reg',col=ink,width=max,sp=0)=>text(s,x,y,z,col,font,width,'center',sp);
 function rule(y){box(x-134,y,121,1.6,gold);box(x+13,y,121,1.6,gold);c.save();c.translate(x,y);c.rotate(pi/4);box(-4,-4,8,8,gold);c.restore()}
 if(split){
  tx('IMA Saudi Arabia',100,30,'Bold');tx('Western Province Chapter',139,27);rule(180);
  if(d.named)tx(heading,230,23,'Bold',ac,615,2);
  tx(guest,303,64,'It',ac);tx(credentials(),343,23);
  tx('The Board of Directors cordially invites you to the',394,25);
  tx('Graduation',467,67,'Rom');tx('Recognition Ceremony',526,66,'Rom');rule(578);
  tx('Saturday, 23 January 2027',637,30,'Bold');if(time)tx(time,678,24,'Bold',ac);
  tx(venue?venue+'  ·  Jeddah':'Jeddah, Saudi Arabia',time?725:689,25);return
 }
 const top=id===42?89:60;
 if(portrait)profileHeader(ink,id===42?147:125,id===42?80:65);else{badge(x-58,top,116);
 tx('Saudi Arabia Western Province Chapter',id===42?228:173,23,'Bold')}
 const date='Saturday, 23 January 2027'+(time?'   ·   '+time:''),place=(venue?venue+'   ·   ':'')+'Jeddah, Saudi Arabia';
 if(id===43||id===46){
  rule(207);
  tx('Graduation',289,76,'Rom');tx('Recognition Ceremony',361,74,'Rom');
  if(d.named)tx(heading,414,23,'Bold',ac,720,2);
  tx(guest,479,60,'It',ac,744);tx(credentials(),520,22,'Reg',ink,720);
  tx('Join us in honoring our newly certified IMA professionals.',570,25,'Reg',ink,796);
  rule(607);
 }else{
  if(d.named)tx(heading,id===42?278:242,23,'Bold',ac,670,2);
  tx(guest,344,61,'It',ac);tx(credentials(),384,23);
  tx('The Board of Directors cordially invites you to the',432,25);
  tx('Graduation',501,65,id===45?'Bod':'Rom');tx('Recognition Ceremony',566,65,id===45?'Bod':'Rom');rule(604);
 }
 tx(date,662,29,'Bold',ink,id===45?739:890);tx(place,710,25,'Reg',ink,id===45?740:900);
}
