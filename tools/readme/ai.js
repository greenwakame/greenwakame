// 「アイ」: original character for わかめの揺れる頃に. Drawn from scratch in code. 1000x1400 units.
(function(){
const NS='http://www.w3.org/2000/svg';
const rnd=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const probe=document.createElementNS(NS,'path');
const n1=v=>v.toFixed(1);
// tapered ink line
function ink(d,w,col='#1a1518',a=.12,b=.12,op=1){probe.setAttribute('d',d);const T=probe.getTotalLength(),N=Math.max(10,Math.min(60,Math.round(T/7))),L=[],R=[];
 for(let i=0;i<=N;i++){const t=i/N,p=probe.getPointAtLength(T*t),q=probe.getPointAtLength(Math.min(T,T*t+1)),z=probe.getPointAtLength(Math.max(0,T*t-1));
  let dx=q.x-z.x,dy=q.y-z.y,l=Math.hypot(dx,dy)||1;const k=w/2*Math.min(1,a?(t/a)*.85+.15:1,b?((1-t)/b)*.85+.15:1);L.push(n1(p.x-dy/l*k)+' '+n1(p.y+dx/l*k));R.unshift(n1(p.x+dy/l*k)+' '+n1(p.y-dx/l*k))}
 return `<path d="M${L.join('L')}L${R.join('L')}Z" fill="${col}"${op<1?` opacity="${op}"`:''}/>`}
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const bz=(q,t)=>{const u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];return[b[0]*q[0]+b[1]*q[2]+b[2]*q[4]+b[3]*q[6],b[0]*q[1]+b[1]*q[3]+b[2]*q[5]+b[3]*q[7]]};
const seg=(q,t0,t1,n=12)=>{let s='';for(let i=0;i<=n;i++){const p=bz(q,t0+(t1-t0)*i/n);s+=(i?'L':'M')+n1(p[0])+' '+n1(p[1])}return s};
const band=(A,B,t0,t1,n=16)=>{let s='';for(let i=0;i<=n;i++){const p=bz(A,t0+(t1-t0)*i/n);s+=(i?'L':'M')+n1(p[0])+' '+n1(p[1])}for(let i=n;i>=0;i--){const p=bz(B,t0+(t1-t0)*i/n);s+='L'+n1(p[0])+' '+n1(p[1])}return s+'Z'};
// same band, but the far end breaks into pointed tips
const tuft=(A,B,t0,s,o={})=>{let d='',n=20;const a=bz(A,1),b=bz(B,1),a0=bz(A,.93),b0=bz(B,.93);let dx=(a[0]-a0[0]+b[0]-b0[0]),dy=(a[1]-a0[1]+b[1]-b0[1]),l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
 const w=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(w/(o.tw||17))),len=o.tl||Math.min(60,14+w*.5);
 for(let i=0;i<=n;i++){const p=bz(A,t0+(1-t0)*i/n);d+=(i?'L':'M')+n1(p[0])+' '+n1(p[1])}
 let e='M'+n1(a[0])+' '+n1(a[1]);const P=u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
 for(let i=0;i<k;i++){const u0=i/k,u1=(i+1)/k,p0=P(u0),p1=P(u1),h=len*(.55+rnd(i*11+s*5)*.75),sk=(rnd(i*3+s)-.5)*10,c=P((u0+u1)/2),tx=c[0]+dx*h-dy*sk,ty=c[1]+dy*h+dx*sk,back=i<k-1?-len*(.25+rnd(i+s)*.5):0,ex=p1[0]+dx*back,ey=p1[1]+dy*back;
  const q=`Q${n1((i?p0[0]:a[0])+dx*h*.5-dy*1)} ${n1((i?p0[1]:a[1])+dy*h*.5)} ${n1(tx)} ${n1(ty)}Q${n1(p1[0]+dx*h*.4)} ${n1(p1[1]+dy*h*.4)} ${n1(ex)} ${n1(ey)}`;d+=q;e+=q}
 for(let i=n;i>=0;i--){const p=bz(B,t0+(1-t0)*i/n);d+='L'+n1(p[0])+' '+n1(p[1])}
 return{d:d+'Z',e}};
let uid=0,lk=0;
window.drawAi=function(face='smile',opt={}){
 const id='a'+(++uid),night=opt.night;
 const H={ink:'#0b1614',base:'#25473c',dark:'#142b26',deep:'#0c1c19',mid:'#33604f',hi:'#7fb894',hi2:'#c9ecc8'};
 const S={ink:'#7a3d33',base:'#fbe3d3',sh:'#e9b3a0',sh2:'#cf8d80'};
 // a lock of hair between two edges
 const lock=(L,R,o={})=>{const s=o.s||1,n=o.n||5;const T=tuft(L,R,0,s,o),cid=id+'k'+(++lk);let g=`<clipPath id="${cid}"><path d="${T.d}"/></clipPath><path d="${T.d}" fill="${o.fill||`url(#${id}h)`}"/><g clip-path="url(#${cid})">`;
  const sd=o.sh??.62;if(sd<1)g+=`<path d="${tuft(lerp(L,R,sd),R,.04,s+1,o).d}" fill="${H.dark}" opacity=".85"/>`;
  if(o.root)g+=`<path d="${band(L,R,0,o.root)}" fill="${H.deep}" opacity=".45"/>`;
  if(o.h){const[m0,m1]=o.h,k=o.hn||n*2;for(let i=0;i<k;i++){const u=(i+.5)/k;if(u>sd+.1&&i%2)continue;const a=m0+(rnd(i*7+s)-.5)*.07,b=m1+(rnd(i*13+s)-.5)*.10,q=lerp(L,R,u+(rnd(i+s*3)-.5)*.05);
    const wd=Math.hypot(bz(R,.35)[0]-bz(L,.35)[0],bz(R,.35)[1]-bz(L,.35)[1])/k;
    g+=ink(seg(q,a,b),wd*1.15,H.hi,.45,.5,.62);if(rnd(i*3+s)>.45)g+=ink(seg(q,a+(b-a)*.25,a+(b-a)*.72),wd*.55,H.hi2,.45,.5,.75)}}
  for(let i=1;i<n;i++){const u=i/n+(rnd(i*5+s)-.5)*.12,q=lerp(L,R,u);g+=ink(seg(q,.03+rnd(i+s)*.2,.8+rnd(i*2+s)*.19),2+rnd(i*9+s)*1.6,H.deep,.3,.6,.75)}
  g+='</g>';if(o.flick!==0)for(let i=0;i<(o.flick||1);i++){const q=lerp(L,R,rnd(i*4+s*2)).slice();q[6]+=(rnd(i+s*8)-.5)*46;q[7]+=(rnd(i*3+s)-.2)*30;g+=ink(seg(q,.45,1,18),4.2,H.base,.5,.75)}
  g+=ink(seg(L,0,1,30),o.w||4.6,H.ink,.1,0)+ink(seg(R,0,1,30),o.w||4.6,H.ink,.1,0)+`<path d="${T.e}" fill="none" stroke="${H.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;return g};
 const clip=(d,inner,k)=>`<clipPath id="${id}${k}"><path d="${d}"/></clipPath><g clip-path="url(#${id}${k})">${inner}</g>`;
 if(face=='wide'){opt={bx:440,by:215,...opt}}
 let o='';
 // ---------- back hair ----------
 o+=lock([opt.bx||392,opt.by||170,238,350,330,640,214,960],[560,150,520,420,400,700,318,1010],{s:3,n:9,sh:.55,flick:4,fill:H.dark,tl:90,tw:26});
 o+=lock([470,120,640,320,540,660,712,940],[610,140,790,330,650,640,806,960],{s:4,n:8,sh:.55,flick:4,fill:H.dark,tl:90,tw:26});
 o+=lock([440,300,360,560,400,760,300,1060],[610,300,640,560,560,760,440,1080],{s:6,n:8,sh:.5,flick:2,fill:H.deep,tl:70,tw:26});
 o+=`<path d="M396 330H624C640 460 640 560 630 660H384C372 540 380 420 396 330Z" fill="${H.deep}"/>`;
 // ---------- far (viewer-right) arm ----------
 const armR='M640 640C676 700 690 800 690 890C692 970 700 1040 694 1120L650 1124C640 1040 634 980 630 900C624 820 612 720 604 660Z';
 // hand hanging
 const handR='M650 1108C640 1136 636 1166 644 1196C648 1220 654 1248 664 1262C672 1270 678 1262 677 1250C684 1266 694 1266 695 1250C704 1258 712 1250 710 1236C718 1240 723 1230 721 1216C722 1180 712 1140 696 1108Z';
 o+=`<path d="${handR}" fill="${S.base}"/>`+clip(handR,`<path d="M690 1090C712 1150 712 1210 706 1270L740 1270V1090Z" fill="${S.sh}"/><path d="M640 1096H706V1122C684 1132 664 1132 640 1124Z" fill="${S.sh}" opacity=".7"/>`,'hr');
 o+=ink('M650 1108C640 1136 636 1166 644 1196C648 1220 654 1248 664 1262C672 1270 678 1262 677 1250',3.4,S.ink)+ink('M677 1250C675 1232 673 1216 670 1200',2.6,S.ink)+ink('M677 1250C684 1266 694 1266 695 1250C694 1232 691 1214 687 1198',2.8,S.ink)+ink('M695 1250C704 1258 712 1250 710 1236C709 1222 706 1210 702 1196',2.8,S.ink)+ink('M710 1236C718 1240 723 1230 721 1216C722 1180 712 1140 696 1108',3.4,S.ink)+ink('M646 1140C658 1152 662 1172 658 1192',2.4,S.ink,.2,.5);
 o+=`<path d="${armR}" fill="${S.base}"/>`+clip(armR,`<path d="M668 640C672 800 676 960 672 1130H730V640Z" fill="${S.sh}"/><path d="M600 640H720V770C690 782 640 782 600 770Z" fill="${S.sh2}" opacity=".75"/>`,'ar')+ink('M690 780C690 890 700 1040 694 1120',4,S.ink,.05,.1)+ink('M628 880C634 980 640 1040 650 1118',4,S.ink,.1,.1);
 // ---------- neck ----------
 const neck='M452 400C456 450 454 486 432 510L500 600L570 510C546 488 544 450 548 400Z';
 o+=`<path d="${neck}" fill="${S.base}"/>`+clip(neck,`<path d="M440 390H560V452C536 486 498 492 452 456Z" fill="${S.sh2}" opacity=".8"/><path d="M520 440C520 500 530 530 520 580H580V440Z" fill="${S.sh}"/>`,'nk')+ink('M453 430C456 470 450 492 436 508',3.6,S.ink)+ink('M547 430C546 470 552 492 566 508',3.6,S.ink);
 // ---------- blouse ----------
 const bl='M436 500C404 520 362 530 338 556C332 640 360 700 372 760L386 960H612L626 760C640 700 666 640 664 556C640 530 598 520 566 500L502 566Z';
 o+=`<path d="${bl}" fill="#f6f4ee"/>`+clip(bl,`<path d="M600 520C612 640 600 800 590 960H700V520Z" fill="#b9c4cf"/><path d="M350 620C372 700 380 760 384 820L360 820Z" fill="#c9d2da"/>`,'bl')+ink('M436 502C404 520 362 530 338 556',4,'#3b3f4a')+ink('M566 502C598 520 640 530 664 556',4,'#3b3f4a');
 // ---------- pinafore dress ----------
 const dr='M388 548C398 610 402 640 420 668C450 690 552 690 582 668C600 640 604 610 612 546L648 556C640 620 632 680 628 740C622 800 610 860 606 920C612 990 646 1050 664 1130C690 1230 716 1320 730 1420H276C290 1320 312 1230 334 1130C350 1050 390 990 396 920C390 860 378 800 372 740C366 680 360 620 354 558Z';
 let folds='';[[430,960,350,1420,46],[486,970,452,1420,40],[540,970,556,1420,44],[588,950,660,1420,52]].forEach(([a,b,c,d,w],i)=>{folds+=`<path d="M${a} ${b}C${a-(500-a)*.1} ${b+160} ${c+10} ${d-160} ${c} ${d}H${c+w+22}C${c+w} ${d-190} ${a+16} ${b+180} ${a} ${b}Z" fill="#152822" opacity=".8"/>`+ink(`M${a} ${b}C${a-(500-a)*.1} ${b+160} ${c+10} ${d-160} ${c} ${d}`,3.4,'#0c1714',.3,0)+ink(`M${a-9} ${b+60}C${a-9-(500-a)*.1} ${b+200} ${c-6} ${d-160} ${c-16} ${d}`,5,'#527a68',.4,0,.55)});
 o+=`<path d="${dr}" fill="url(#${id}d)"/>`+clip(dr,`<path d="M604 540C600 700 580 860 574 930C600 1010 640 1200 664 1420H760V540Z" fill="#152822" opacity=".72"/>`+folds+`<path d="M380 700C420 760 440 850 428 930L380 930Z" fill="#152822" opacity=".45"/>`,'dr');
 o+=ink('M388 548C398 610 402 640 420 668C450 690 552 690 582 668C600 640 604 610 612 546',4.4,'#0c1714')+ink('M396 676C440 706 560 706 604 676',2.4,'#5d8a76',.2,.2,.7)+ink('M354 558C360 620 366 680 372 740C378 800 390 860 396 920C390 990 350 1050 334 1130C312 1230 290 1320 276 1420',4.8,'#0c1714',.05,0)+ink('M648 556C640 620 632 680 628 740C622 800 610 860 606 920C612 990 646 1050 664 1130C690 1230 716 1320 730 1420',4.8,'#0c1714',.05,0);
 // belt
 o+=`<path d="M395 906C450 926 552 926 607 906L610 946C552 968 450 968 393 946Z" fill="#1a312a"/>`+ink('M395 906C450 926 552 926 607 906',3.6,'#0c1714',0,0)+ink('M393 946C450 968 552 968 610 946',3.6,'#0c1714',0,0);
 // ---------- collar + cord ----------
 const cl='M438 494C420 506 402 520 396 540C404 574 432 592 462 590C484 584 498 572 502 558C480 544 456 522 438 494Z',cr='M564 494C582 506 600 520 606 540C598 574 570 592 542 590C520 584 506 572 502 558C524 544 548 522 564 494Z';
 o+=`<path d="${cl}" fill="#fffefa"/><path d="${cr}" fill="#fffefa"/>`+clip(cr,`<path d="M560 480C584 520 580 570 540 600H620V480Z" fill="#c3ccd6"/>`,'cr')+clip(cl,`<path d="M396 548C420 578 460 582 502 560V600H390Z" fill="#dde2e6"/>`,'cl')+ink(cl.replace('Z',''),3.8,'#3b3f4a',.04,.04)+ink(cr.replace('Z',''),3.8,'#3b3f4a',.04,.04);
 o+=ink('M502 562C486 578 470 600 474 640',8,'#161a1c',.1,.2)+ink('M502 562C516 580 530 606 524 652',8,'#161a1c',.1,.2)+ink('M500 562C480 548 462 556 464 570C468 584 488 576 502 562',7,'#161a1c',.1,.1)+ink('M503 562C522 548 542 556 540 570C536 584 516 576 503 562',7,'#161a1c',.1,.1)+`<ellipse cx="502" cy="563" rx="9" ry="8" fill="#23292b"/>`;
 // ---------- sleeves ----------
 const sr='M640 540C676 548 702 580 712 640C722 700 724 750 722 788C692 806 640 806 612 790C614 740 622 640 640 540Z';
 o+=`<path d="${sr}" fill="#f6f4ee"/>`+clip(sr,`<path d="M690 560C700 640 690 740 684 810H740V560Z" fill="#b9c4cf"/><path d="M632 620C644 680 640 740 628 800H606V620Z" fill="#c9d2da"/><path d="M606 770C650 788 690 788 726 768V810H606Z" fill="#c9d2da"/>`,'sr')
  +clip(sr,`<path d="M604 652C640 672 690 672 730 648L734 728C690 752 640 752 604 734Z" fill="#b3202a"/><path d="M692 668C706 664 720 658 732 650V728C718 738 704 742 688 746C694 720 694 690 692 668Z" fill="#7d1119"/><path d="M604 660C640 680 690 680 730 656" stroke="#f3d9c9" stroke-width="3" fill="none"/><path d="M604 726C640 744 690 744 734 720" stroke="#f3d9c9" stroke-width="3" fill="none"/>`,'ab')
  +`<text transform="translate(664 716) rotate(-2)" text-anchor="middle" font-family="'Hiragino Mincho ProN'" font-weight="600" font-size="38" fill="#fdf3e8" textLength="74">記録</text>`
  +ink('M640 540C676 548 702 580 712 640C722 700 724 750 722 788',4.4,'#3b3f4a',.05,.03)+ink('M722 788C692 806 640 806 612 790',4,'#3b3f4a',.05,.05)+ink('M612 790C614 740 618 700 624 660',3.6,'#3b3f4a',.05,.4)+ink('M700 600C690 612 676 620 664 622',2.6,'#7d8794',.2,.6);
 // ---------- ledger ----------
 const open=opt.book=='open';
 if(open){o+=`<g transform="rotate(-3 500 850)"><path d="M344 716L500 736L664 712L668 984L500 1010L340 986Z" fill="#1b1c22"/><path d="M356 716C410 706 460 716 500 740C542 714 600 704 652 712L656 970C600 962 544 972 500 998C458 974 406 966 352 974Z" fill="#f4ecd6"/><path d="M500 740C520 728 540 720 560 716L556 974C536 978 516 986 500 998Z" fill="#cdbf9d" opacity=".75"/><path d="M500 740C486 732 474 726 462 722L464 976C476 980 488 988 500 998Z" fill="#e1d5b5"/>`;
  for(let i=0;i<8;i++){const y=752+i*27;o+=`<path d="M370 ${y}C412 ${y-7} 456 ${y+2} 488 ${y+16}" stroke="#8d9c92" stroke-width="1.8" fill="none" opacity=".8"/><path d="M514 ${y+16}C548 ${y} 600 ${y-8} 640 ${y-2}" stroke="#8d9c92" stroke-width="1.8" fill="none" opacity=".8"/>`}
  o+=`<text transform="translate(582 832) rotate(-4)" text-anchor="middle" font-family="'Hiragino Mincho ProN'" font-weight="600" font-size="62" fill="#a3121b">${opt.mark??'0件'}</text>`+ink('M356 716C410 706 460 716 500 740C542 714 600 704 652 712',3.4,'#40382a')+ink('M500 740V998',3,'#6b5f45',.02,.02)+`</g>`}
 else{o+=`<g transform="rotate(-7 500 850)"><path d="M392 716H616V1010H392Z" fill="#efe5cb"/><path d="M604 724H624V1016H604Z" fill="#cfc09a"/><path d="M608 724V1016M613 724V1016M618 724V1016" stroke="#a89870" stroke-width="1.4"/><path d="M384 710H606V1018H384Z" fill="#2a2433"/><path d="M384 710H420V1018H384Z" fill="#7d1a22"/><path d="M560 710H606V1018H540Z" fill="#17131f" opacity=".7"/><path d="M456 742H556V850H456Z" fill="#f1e6cb"/><path d="M462 748H550V844H462Z" fill="none" stroke="#7d1a22" stroke-width="2"/><text x="506" y="806" text-anchor="middle" font-family="'Hiragino Mincho ProN'" font-weight="600" font-size="31" textLength="80" fill="#241d22">記録帳</text>`+ink('M384 710H606V1018H384V710',4.6,'#0e0b12',.01,.01)+ink('M420 712V1016',3,'#0e0b12',.02,.02)+`</g>`}
 // ---------- near (viewer-left) arm across the ledger ----------
 const fa='M286 880C274 930 300 968 344 968C410 964 470 948 528 926L520 874C468 886 420 890 384 886C366 860 366 820 368 780L290 776C288 820 288 850 286 880Z';
 o+=`<path d="${fa}" fill="${S.base}"/>`+clip(fa,`<path d="M280 930C320 958 420 940 530 908V990H280Z" fill="${S.sh}"/><path d="M280 760H380V806C350 816 310 816 280 806Z" fill="${S.sh2}" opacity=".75"/><path d="M352 800C350 850 360 880 384 888L372 800Z" fill="${S.sh}"/>`,'fa')
  +ink('M290 790C288 830 288 850 286 880C274 930 300 968 344 968C410 964 470 948 528 926',4.4,S.ink,.04,.1)+ink('M368 800C366 830 366 860 384 886C420 890 468 886 520 874',4,S.ink,.08,.1)+ink('M384 886C376 896 366 902 354 904',2.6,S.ink,.1,.6);
 // hand: back of hand + four fingers curling over the far edge
 const hd='M516 874C540 862 566 858 586 862L632 868C644 872 644 888 632 890C644 894 643 910 630 911C640 916 637 930 625 930C632 936 627 948 616 947C596 948 566 944 546 938C536 934 530 930 526 926Z';
 o+=`<path d="${hd}" fill="${S.base}"/>`+clip(hd,`<path d="M520 916C560 926 600 936 640 934V960H520Z" fill="${S.sh}"/><path d="M622 860H650V950H618Z" fill="${S.sh}" opacity=".7"/>`,'hd')
  +ink('M516 874C540 862 566 858 586 862L632 868C644 872 644 888 632 890',3.8,S.ink,.06,.05)+ink('M632 890C618 890 600 888 584 884',2.8,S.ink,.05,.5)+ink('M632 890C644 894 643 910 630 911C616 911 598 908 582 904',3,S.ink,.05,.4)+ink('M630 911C640 916 637 930 625 930C612 930 596 926 582 922',3,S.ink,.05,.4)+ink('M625 930C632 936 627 948 616 947C596 948 566 944 546 938L526 926',3.6,S.ink,.05,.1)+ink('M528 884C534 896 536 908 533 920',2.2,S.ink,.4,.5,.6);
 // left sleeve
 const sl='M362 540C326 548 300 580 290 640C280 700 276 748 276 790C306 810 356 812 384 796C384 740 380 660 370 600Z';
 o+=`<path d="${sl}" fill="#fbfaf5"/>`+clip(sl,`<path d="M352 600C366 680 364 750 356 812H400V600Z" fill="#b9c4cf"/><path d="M270 776C310 794 356 794 392 780V816H270Z" fill="#ced6dd"/><path d="M300 640C312 700 308 750 300 800L316 800C326 750 324 690 300 640Z" fill="#dde2e6"/>`,'sl')+ink('M362 540C326 548 300 580 290 640C280 700 276 748 276 790',4.6,'#3b3f4a',.05,.03)+ink('M276 790C306 810 356 812 384 796',4,'#3b3f4a',.05,.05)+ink('M384 796C384 740 380 690 372 640',3.6,'#3b3f4a',.05,.4)+ink('M306 600C316 612 330 620 342 622',2.6,'#7d8794',.2,.6);

 // ================= head =================
 const tilt=opt.tilt??({smile:-4,joy:-6,blank:0,wide:11}[face]);
 let h='';
 // hair mass behind the face
 h+=`<path d="M500 78C392 74 336 160 340 262C342 330 356 390 384 428H620C650 390 664 330 662 258C664 160 608 80 500 78Z" fill="${H.deep}"/>`;
 const f='M376 236C372 290 376 330 390 362C406 396 446 430 478 444C488 448 498 448 508 443C548 424 588 394 606 356C622 320 628 280 624 236C600 150 400 150 376 236Z';
 h+=`<path d="${f}" fill="${S.base}"/>`;
 const dim=face=='wide'||face=='blank';
 h+=clip(f,`<path d="M366 200H640V262C606 244 590 282 566 256C540 284 520 250 494 270C470 286 452 252 428 276C408 262 392 270 366 300Z" fill="${S.sh}"/><path d="M632 230C620 330 588 390 506 446L640 450Z" fill="${S.sh}"/><path d="M372 300C376 340 390 372 412 396L366 400Z" fill="${S.sh}" opacity=".6"/>`
  +(dim?`<path d="M360 150H640V${face=='wide'?352:330}C580 ${face=='wide'?338:300} 440 ${face=='wide'?338:300} 360 ${face=='wide'?356:334}Z" fill="#3a2a4a" opacity="${face=='wide'?.62:.34}" filter="url(#${id}fbl)"/>`
   :`<ellipse cx="424" cy="372" rx="30" ry="13" fill="#f08a7c" opacity=".55" filter="url(#${id}fbs)"/><ellipse cx="574" cy="370" rx="28" ry="13" fill="#f08a7c" opacity=".5" filter="url(#${id}fbs)"/>`),'f');
 h+=ink('M377 250C373 292 377 332 390 362C406 396 446 430 478 444C488 448 498 448 508 443C548 424 588 394 606 356C616 332 622 306 624 280',4.6,S.ink,.12,.15);
 // eyes. local box: w half width, ht half height; dir -1 = viewer-left
 const LASH='#14100f';
 const eye=(x,y,w,ht,dir)=>{let e='';const m=(a)=>dir<0?a:-a; // outer side is negative
  if(face=='joy'){e+=ink(`M${m(-w-4)} 10C${m(-w*.6)} ${-ht*.62} ${m(w*.5)} ${-ht*.66} ${m(w)} 8`,8.5,LASH,.25,.3)+ink(`M${m(-w-2)} 8L${m(-w-15)} 5`,4.4,LASH,0,.8)+ink(`M${m(-w+5)} -3L${m(-w-8)} -11`,3.8,LASH,0,.8)+ink(`M${m(-w*.7)} ${-ht*.95}C${m(-w*.2)} ${-ht*1.18} ${m(w*.4)} ${-ht*1.12} ${m(w*.8)} ${-ht*.8}`,2.4,S.ink,.4,.4);return `<g transform="translate(${x} ${y})">${e}</g>`}
  const wide=face=='wide',k=wide?1.12:1,t=ht*k;
  const sc=`M${m(-w)} 4C${m(-w*.92)} ${-t*.62} ${m(-w*.4)} ${-t} ${m(w*.08)} ${-t}C${m(w*.6)} ${-t} ${m(w*.92)} ${-t*.5} ${m(w)} ${t*.16}C${m(w*.86)} ${t*.62} ${m(w*.5)} ${t*.92} ${m(0)} ${t*.92}C${m(-w*.5)} ${t*.92} ${m(-w*.86)} ${t*.56} ${m(-w)} 4Z`;
  const ix=m(w*.05)+(opt.look||0),iw=w*(wide?.36:.72),ih=t*(wide?.4:1.02),c='e'+(dir<0?'l':'r');
  let q=`<ellipse cx="${ix}" cy="${wide?0:3}" rx="${iw}" ry="${ih}" fill="url(#${id}${dim?'id':'i'})"/>`;
  if(!dim)q+=`<path d="M${ix-iw*.72} ${ih*.42}C${ix-iw*.4} ${ih*.96} ${ix+iw*.4} ${ih*.96} ${ix+iw*.72} ${ih*.42}C${ix+iw*.3} ${ih*.66} ${ix-iw*.3} ${ih*.66} ${ix-iw*.72} ${ih*.42}Z" fill="#fff0a8" opacity=".85"/>`;
  q+=`<ellipse cx="${ix}" cy="${wide?0:1}" rx="${iw*(wide?.2:dim?.3:.42)}" ry="${ih*(wide?.2:dim?.3:.46)}" fill="#120c06"/><ellipse cx="${ix}" cy="${wide?0:3}" rx="${iw-1.5}" ry="${ih-1.5}" fill="none" stroke="#2b1a08" stroke-width="4"/>`;
  q+=`<path d="M${-w-6} ${-t-6}H${w+6}V${-t*.42}C${w*.4} ${-t*.7} ${-w*.4} ${-t*.7} ${-w-6} ${-t*.36}Z" fill="#1a1022" opacity="${dim?.55:.42}"/>`;
  if(!dim)q+=`<ellipse cx="${ix-iw*.36}" cy="${-ih*.4}" rx="${iw*.32}" ry="${ih*.24}" fill="#fff" transform="rotate(-18 ${ix-iw*.36} ${-ih*.4})"/><circle cx="${ix+iw*.44}" cy="${ih*.36}" r="${iw*.13}" fill="#fff"/>`;
  e+=`<path d="${sc}" fill="${dim?'#e8e2e2':'#fffdfb'}"/>`+clip(sc,q,c);
  // upper lash: thick shape with a flick on the outer side
  e+=`<path d="M${m(-w-9)} 9C${m(-w*1.02)} ${-t*.72} ${m(-w*.5)} ${-t*1.16} ${m(w*.08)} ${-t*1.17}C${m(w*.66)} ${-t*1.15} ${m(w*.98)} ${-t*.62} ${m(w*1.05)} ${t*.12}C${m(w*.86)} ${-t*.5} ${m(w*.56)} ${-t*.9} ${m(w*.06)} ${-t*.92}C${m(-w*.42)} ${-t*.92} ${m(-w*.78)} ${-t*.56} ${m(-w*.9)} 5Z" fill="${LASH}"/>`;
  e+=ink(`M${m(-w*.96)} ${-t*.3}L${m(-w-12)} ${-t*.44}`,3.6,LASH,0,.95)+ink(`M${m(-w*.8)} ${-t*.64}L${m(-w-5)} ${-t*.88}`,3.2,LASH,0,.95);
  e+=ink(`M${m(-w*.82)} ${t*.62}C${m(-w*.5)} ${t*.98} ${m(w*.3)} ${t*1.02} ${m(w*.7)} ${t*.72}`,2.8,'#5a2c26',.35,.4);
  e+=ink(`M${m(-w*.82)} ${-t*1.22}C${m(-w*.3)} ${-t*1.5} ${m(w*.4)} ${-t*1.46} ${m(w*.84)} ${-t*1.1}`,2.4,S.ink,.4,.4);
  if(0)e+=ink(`M${m(-w*.6)} ${t*1.24}C${m(-w*.2)} ${t*1.4} ${m(w*.3)} ${t*1.38} ${m(w*.6)} ${t*1.18}`,2.4,S.ink,.4,.4,.8);
  return `<g transform="translate(${x} ${y})">${e}</g>`};
 h+=eye(434,320,35,36,-1)+eye(556,320,38,36,1);
 // brows
 const by={smile:[0,0],joy:[-6,0],blank:[4,0],wide:[-12,0]}[face][0];
 h+=ink(`M${400} ${268+by}C416 ${256+by} 442 ${254+by} 462 ${262+by}`,6,'#1b332b',.3,.5)+ink(`M${528} ${262+by}C550 ${254+by} 576 ${256+by} 594 ${268+by}`,6,'#1b332b',.5,.3);
 // nose, mouth
 h+=ink('M490 366C486 374 484 378 489 381',2.8,S.ink,.4,.3);
 if(face=='joy'){const mo='M462 392C480 399 508 399 526 391C524 416 510 428 494 428C478 428 465 416 462 392Z';h+=`<path d="${mo}" fill="#8e2a2c"/>`+clip(mo,`<ellipse cx="494" cy="428" rx="22" ry="12" fill="#ee8f86"/><path d="M462 390C480 398 508 398 526 390V396C508 403 480 403 462 397Z" fill="#fff"/>`,'mo')+ink('M458 390C480 400 508 400 530 389',3.8,'#5a1c1c',.15,.15)+ink('M463 396C466 416 478 428 494 428C510 428 522 416 525 396',2.8,'#5a1c1c')}
 else if(face=='smile')h+=ink('M464 394C478 408 508 409 526 392',4.2,'#7a2a28',.3,.3)+ink('M486 418C492 420 498 420 503 418',2.2,S.ink,.4,.4,.7);
 else if(face=='blank')h+=ink('M464 394C478 408 508 409 526 392',4.2,'#7a2a28',.3,.3)+ink('M486 418C492 420 498 420 503 418',2.2,S.ink,.4,.4,.7);
 else h+=ink('M452 386C470 414 518 415 538 383',4.6,'#5a1c1c',.2,.2)+ink('M452 386C448 382 447 379 447 376',3,'#5a1c1c',.1,.5)+ink('M538 383C542 379 543 376 543 373',3,'#5a1c1c',.1,.5);
 // ---------- front hair ----------
 h+=lock([428,112,330,170,338,300,356,470],[470,100,372,190,392,300,372,474],{s:21,n:4,h:[.3,.46],sh:.7});
 h+=lock([560,104,672,160,668,300,640,470],[540,100,630,190,618,300,628,474],{s:22,n:4,h:[.3,.46],sh:.75});
 h+=lock([520,84,414,84,352,150,382,286],[540,92,470,120,424,190,410,276],{s:31,n:6,h:[.42,.58],sh:.72,tw:15,tl:26});
 h+=lock([536,86,460,110,420,190,426,268],[548,92,510,140,478,200,456,272],{s:32,n:5,h:[.4,.56],sh:.7,tw:16,tl:26});
 h+=lock([542,88,500,130,464,190,470,262],[556,92,546,150,528,210,498,268],{s:33,n:5,h:[.38,.54],sh:.7,tw:15,tl:30});
 h+=lock([548,88,540,140,520,200,534,258],[566,90,590,150,580,210,560,262],{s:34,n:5,h:[.38,.53],sh:.7,tw:14,tl:26});
 h+=lock([552,88,590,130,584,200,588,268],[566,86,650,110,652,200,616,280],{s:35,n:6,h:[.38,.53],sh:.66,tw:15,tl:28});
 h+=lock([546,86,440,60,346,110,338,300],[546,92,470,90,396,140,372,290],{s:36,n:6,h:[.44,.6],sh:.8,flick:0,tw:12,tl:60});
 h+=lock([548,86,630,64,680,140,664,300],[548,92,600,100,634,160,634,290],{s:37,n:5,h:[.42,.58],sh:.7,flick:0,tw:11,tl:60});
 h+=ink('M548 88C530 60 500 52 474 58',4,H.base,.05,.8)+ink('M552 86C566 62 590 56 604 62',3.6,H.base,.05,.8);
 // braid over the viewer-left shoulder, red cord
 let br='';const pts=[];for(let i=0;i<9;i++){const t=i/8;pts.push([366-26*Math.sin(t*2.2)+t*38,448+i*37,34-t*9])}
 for(let i=0;i<8;i++){const[x,y,w]=pts[i],sgn=i%2?1:-1,d=`M${x-sgn*w*1.02} ${y-6}C${x-sgn*w*1.15} ${y+26} ${x-sgn*w*.2} ${y+50} ${x+sgn*w*.62} ${y+58}C${x+sgn*w*1.2} ${y+44} ${x+sgn*w*1.12} ${y+16} ${x+sgn*w*.62} ${y+4}C${x+sgn*w*.1} ${y-6} ${x-sgn*w*.5} ${y-14} ${x-sgn*w*1.02} ${y-6}Z`;
  br+=`<path d="${d}" fill="${H.base}"/>`+clip(d,`<path d="M${x-sgn*w*1.2} ${y+14}C${x-sgn*w*.4} ${y+40} ${x+sgn*w*.4} ${y+54} ${x+sgn*w} ${y+60}L${x-sgn*w*1.3} ${y+66}Z" fill="${H.dark}"/>`+ink(`M${x-sgn*w*.5} ${y+2}C${x} ${y+8} ${x+sgn*w*.5} ${y+20} ${x+sgn*w*.8} ${y+34}`,8,H.hi,.4,.5,.55)+ink(`M${x-sgn*w*.1} ${y+7}C${x+sgn*w*.2} ${y+12} ${x+sgn*w*.5} ${y+20} ${x+sgn*w*.66} ${y+28}`,3.4,H.hi2,.4,.5,.7)+ink(`M${x-sgn*w*.8} ${y+6}C${x-sgn*w*.2} ${y+22} ${x+sgn*w*.4} ${y+36} ${x+sgn*w*.8} ${y+46}`,2.4,H.deep,.3,.4,.8),'b'+i)+ink(d.replace('Z',''),4.2,H.ink,.06,.06)}
 const[tx,ty]=[pts[8][0],pts[8][1]+14];
 br+=lock([tx-15,ty+6,tx-44,ty+60,tx-6,ty+96,tx-30,ty+150],[tx+15,ty+6,tx+40,ty+60,tx+22,ty+96,tx-26,ty+152],{s:51,n:5,h:[.2,.45],sh:.65,flick:3});
 br+=`<path d="M${tx-20} ${ty-8}C${tx-6} ${ty-2} ${tx+8} ${ty-2} ${tx+21} ${ty-8}L${tx+19} ${ty+12}C${tx+6} ${ty+18} ${tx-6} ${ty+18} ${tx-18} ${ty+12}Z" fill="#c3202b"/>`+ink(`M${tx-20} ${ty-8}C${tx-6} ${ty-2} ${tx+8} ${ty-2} ${tx+21} ${ty-8}`,2.8,'#4a0a10')+ink(`M${tx-18} ${ty+12}C${tx-6} ${ty+18} ${tx+6} ${ty+18} ${tx+19} ${ty+12}`,2.8,'#4a0a10')+ink(`M${tx+14} ${ty+4}C${tx+40} ${ty+8} ${tx+40} ${ty+50} ${tx+30} ${ty+86}`,6,'#c3202b',.1,.15)+ink(`M${tx+12} ${ty+6}C${tx+26} ${ty+26} ${tx+20} ${ty+54} ${tx+12} ${ty+72}`,6,'#9a141e',.1,.15);
 const defs=`<defs><linearGradient id="${id}h" gradientUnits="userSpaceOnUse" x1="500" y1="70" x2="500" y2="480"><stop offset="0" stop-color="#2d5445"/><stop offset=".5" stop-color="${H.base}"/><stop offset="1" stop-color="#1d3a32"/></linearGradient><linearGradient id="${id}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c6554"/><stop offset="1" stop-color="#23423a"/></linearGradient><linearGradient id="${id}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2608"/><stop offset=".45" stop-color="#b8650e"/><stop offset="1" stop-color="#ffd35a"/></linearGradient><linearGradient id="${id}id" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#37220f"/><stop offset="1" stop-color="#7c5a2c"/></linearGradient><filter id="${id}fbl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter><filter id="${id}fbs" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="7"/></filter></defs>`;
 return `${defs}<g>${o}</g><g>${br}</g><g transform="translate(0 16) rotate(${tilt} 500 470)">${h}</g>`};
document.addEventListener('DOMContentLoaded',()=>{});
const hold=document.createElementNS(NS,'svg');hold.setAttribute('width',0);hold.setAttribute('height',0);hold.style.position='absolute';hold.append(probe);(document.body||document.documentElement).append(hold);
})();
