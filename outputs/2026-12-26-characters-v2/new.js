const fs=require('fs');const {chromium}=require('playwright');
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,l=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const el=(x,y,a,b,f,k='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${k}/>`;
const wrap=(bg,defs,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1200" width="1000" height="1200"><defs>${defs}</defs><rect width="1000" height="1200" fill="${bg}"/>${b}</svg>`;

/* A. 리소 프린트: 선 없음, 긴 비율, 3색 별색 겹침 */
function riso(){const B='#2546a8',C='#ff5c4d',Y='#ffc42e';
 const st=(id,c,s)=>`<filter id="${id}" x="0" y="0" width="1000" height="1200" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${s}"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.9 0 0 0 -.45" result="n"/><feComposite in="SourceAlpha" in2="n" operator="arithmetic" k2="1" k3="1" k4="-1"/><feComponentTransfer result="a"><feFuncA type="linear" slope="9"/></feComponentTransfer><feFlood flood-color="${c}"/><feComposite in2="a" operator="in"/></filter>`;
 const lg=(id,x1,y1,x2,y2,a,b)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-opacity="${a}"/><stop offset="1" stop-opacity="${b}"/></linearGradient>`;
 const hair="M566,118C480,74 408,124 396,212C380,306 246,286 96,352C176,350 226,366 250,388C176,418 118,470 84,552C182,482 282,466 344,480C300,522 280,570 280,628C352,530 462,474 492,384C506,332 498,300 506,262C516,226 528,202 548,188C576,186 594,172 594,154C590,134 580,124 566,118Z";
 const coat="M474,306C504,292 548,292 574,310C650,430 740,640 812,872C716,908 648,884 560,912C458,940 330,902 200,924C296,700 402,444 474,306Z";
 const defs=st('fb',B,3)+st('fc',C,8)+st('fy',Y,5)+lg('sun',640,130,640,700,1,.25)+lg('sh',240,700,640,620,.95,0)+lg('hr',100,560,560,120,.72,1)+lg('sk',500,280,600,170,.42,.12)+lg('gr',0,1090,0,1200,.75,.2)+lg('full',0,0,0,1200,.97,.9);
 const Ybl=`<g filter="url(#fy)"><circle cx="650" cy="400" r="285" fill="url(#sun)"/>${p("M338,1062C376,1048 420,1060 440,1086L452,1120H300C296,1090 310,1070 338,1062Z",'url(#full)')}${p("M640,1058C680,1050 706,1072 756,1080C784,1086 790,1104 788,1120H630Z",'url(#full)')}${p("M880,1046l26,-6l6,34l-26,6Z",'url(#full)')}</g>`;
 const Cl=`<g filter="url(#fc)">${p(coat,'url(#full)')}${p("M500,168C520,136 566,128 588,152C598,170 594,190 594,200L614,232L596,240C600,262 588,280 556,278L552,322L506,322L506,250Z",'url(#sk)')}${el(566,240,17,12,'#000','opacity=".85"')}${p("M752,672C772,668 790,682 786,698C780,712 758,712 750,700Z",'#000','opacity=".4"')}${p("M330,890L426,890L396,1062L356,1062Z M590,890L668,880L706,1066L662,1070Z",'#000','opacity=".3"')}</g>`;
 const Bl=`<g filter="url(#fb)" transform="translate(5,-4)">${p(hair,'url(#hr)')}${p(coat,'url(#sh)')}${p("M546,340C600,420 680,560 764,664L738,704C640,620 560,520 520,420Z",'#000','opacity=".5"')}${[430,520,610,700].map((y,i)=>el(505+i*7,y+40,13,13,'#000')).join('')}${l("M494,330C486,500 500,700 528,914",'#000',5)}${l("M566,212q12,8 22,0",'#000',6)}${l("M578,262l14,-2",'#000',5)}${p("M300,1118H452V1138H300Z M630,1118H788V1138H630Z",'#000')}${l("M770,690C820,790 890,900 906,1030",'#000',5)}
  <g transform="translate(74,0)">${p("M690,1070C688,1040 712,1034 740,1036H800C806,1010 812,1000 826,990L836,1008C860,1004 880,1016 906,1026C916,1036 906,1048 888,1048C868,1052 858,1060 852,1078L850,1136H828L824,1096H730L726,1136H704L702,1090C680,1080 668,1060 662,1028C676,1044 682,1056 690,1070Z",'#000')}</g>
  ${p("M0,1140H1000V1200H0Z",'url(#gr)')}</g>`;
 return wrap('#f6efdf',defs,`<g style="isolation:isolate"><g style="mix-blend-mode:multiply">${Ybl}</g><g style="mix-blend-mode:multiply">${Cl}</g><g style="mix-blend-mode:multiply">${Bl}</g></g>`)}

/* B. 볼펜 낙서: 얇은 선, 점눈, 거대 삼각머리 + 대파 */
function doodle(){const K='#1b1b1b',G='#2fae4e';sd=11;let h='';
 const inT=(x,y)=>{const t=(y-150)/490;return t>0&&t<1&&Math.abs(x-470)<40+t*270+18*Math.sin(y/22)};const face=(x,y)=>((x-478)/138)**2+((y-508)/112)**2<1;
 for(let i=0;i<1500;i++){let x=rr(140,800),y=rr(140,645);if(!inT(x,y))continue;const dx=(x-470)/300,a=rr(-.5,.5)+dx*.9,L0=rr(40,110);const x2=x+Math.sin(a)*L0,y2=y+Math.cos(a)*L0;if(!inT(x2,Math.min(y2,639))||y2>668||face(x,y)||face(x2,y2)||face((x+x2)/2,(y+y2)/2))continue;h+=`M${x|0},${y|0}q${rr(-18,18)|0},${L0/2|0} ${x2-x|0},${y2-y|0}`}
 for(let i=0;i<16;i++){const t=rr(.1,1),s=i%2?1:-1,x=470+s*(40+t*268),y=150+t*480;h+=`M${x|0},${y|0}q${s*rr(20,50)|0},${rr(-30,10)|0} ${s*rr(16,44)|0},${rr(10,40)|0}`}
 const leek=p("M694,560L690,1010C690,1040 750,1040 750,1010L746,560Z",'#fff')+p("M694,640L746,640L748,520L690,520Z",'#d6f2cf')+p("M690,540C684,440 640,330 560,236C660,290 706,360 716,440C712,320 720,190 770,76C796,200 772,330 742,440C770,370 830,300 912,262C850,350 766,440 748,540Z",G)+l("M694,560L690,1010C690,1040 750,1040 750,1010L746,560M690,540C684,440 640,330 560,236C660,290 706,360 716,440C712,320 720,190 770,76C796,200 772,330 742,440C770,370 830,300 912,262C850,350 766,440 748,540M718,480V1000M706,700v120M734,640v90",K,5)+l("M700,1030q-16,30 -30,40M712,1034q-4,34 -14,56M724,1036q2,30 6,54M738,1032q14,24 30,36",K,4);
 const body=l("M436,850C430,930 440,1000 434,1090M520,850C528,930 516,1010 524,1090",K,5)+p("M434,1088C400,1086 366,1096 364,1112C366,1122 430,1122 446,1116Z M524,1088C556,1086 594,1096 594,1112C592,1122 530,1122 512,1116Z",G)+l("M434,1088C400,1086 366,1096 364,1112C366,1122 430,1122 446,1116ZM524,1088C556,1086 594,1096 594,1112C592,1122 530,1122 512,1116Z",K,5)
  +l("M372,720C340,790 344,850 352,926M352,926q-14,18 -6,34M352,926q4,20 6,36M354,924q14,16 16,32",K,5)
  +p("M410,622L330,700L372,754L402,728L396,866H562L556,728L600,742L616,684L546,622Z",'#fff')+l("M410,622L330,700L372,754L402,728L396,866H562L556,728L600,742L616,684L546,622",K,5)+p("M400,780H558V806H400Z",G);
 const arm=l("M606,712C640,740 664,742 690,726",K,5)+p("M684,700C716,690 760,694 762,708C764,720 756,722 758,730C758,742 750,744 748,752C730,764 694,760 684,744Z",'#fff')+l("M684,700C716,690 760,694 762,708C764,720 740,722 726,720M758,722C762,740 744,742 726,738M752,742C752,758 706,764 684,744",K,5);
 const f=el(478,508,140,114,'#fff')+l("M338,508C340,440 400,394 478,394C556,394 618,440 618,508C618,580 560,622 478,622C400,622 338,580 338,508",K,5)+el(414,520,9,11,K)+el(548,514,9,11,K)+l("M462,564L500,561",K,5)+l("M398,500l30,-3M534,495l30,2",K,4)+l("M478,528q8,10 -2,12",K,4);
 const mass=p("M474,176C430,260 392,330 352,400C300,480 250,550 196,628C240,640 280,624 320,640C360,628 390,640 420,632H540C580,644 610,628 650,640C690,630 720,642 752,628C700,540 650,470 600,400C556,330 520,260 474,176Z",K);const fr=p("M340,500C342,440 400,394 478,394C556,394 616,440 618,504C590,452 566,452 548,440C530,474 508,470 492,436C470,476 440,478 424,442C400,466 366,456 340,500Z",K);return wrap('#fdfcf8',`<filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter>`,`<g filter="url(#w)">${mass}${l(h,K,4.5)}${body}${f}${fr}${leek}${arm}</g>`)}

/* C. 색종이 기하학: 반반 얼굴 흉상 */
function paper(){const N='#1d2550',P1='#ffb4a8',W='#fff3df',O='#ff5a36',G='#0d8f78',Y='#ffc93c';
 const c=(...a)=>`<g filter="url(#s)">${a.join('')}</g>`;const semi=(x,y,r,rot,f)=>p(`M${x-r},${y}A${r},${r} 0 0 1 ${x+r},${y}Z`,f,`transform="rotate(${rot} ${x} ${y})"`);
 const b=c(el(760,250,150,150,Y))+c(p("M250,400A270,270 0 0 1 790,400V840H620V400H250Z",N))+c(p("M250,400H420V600A170,170 0 0 1 250,430Z",N))
 +c(semi(500,1200,430,0,G))+c(p("M400,640H610V830A105,105 0 0 1 400,830Z",W))+`<g>${p("M505,640H610V830A105,105 0 0 1 505,935Z",P1)}</g>`
 +c(p("M330,360H505V730A175,175 0 0 1 330,555Z",W))+c(p("M505,360H680V555A175,175 0 0 1 505,730Z",P1))
 +c(p("M330,360A175,175 0 0 1 505,185V360Z",N))+c(p("M505,185H590A90,150 0 0 1 680,360V400A175,175 0 0 1 505,240Z",O))
 +c(p("M505,400V590H440Z",O))
 +c(semi(405,470,52,180,'#fff'))+semi(405,470,30,180,N)+l("M345,468H465",N,11)
 +c(p("M536,470Q595,410 654,470Q595,530 536,470Z",'#fff'))+el(595,470,27,27,G)+el(595,470,12,12,N)+l("M536,426Q595,380 654,420",N,13)
 +c(p("M455,640A25,25 0 0 1 505,640A25,25 0 0 1 555,640Z",O))+c(semi(505,644,42,180,'#d23a1c'))
 +c(el(700,650,30,30,Y))
 +c(...[0,1,2].map(i=>`<path d="M${200+i*80},1200A${300-i*80},${300-i*80} 0 0 1 ${800-i*80},1200" fill="none" stroke="${[W,Y,O][i]}" stroke-width="26"/>`))
 +c(p("M120,1200V960A60,60 0 0 1 240,960V1200Z",W))+c(p("M126,950C100,900 110,860 130,850C150,850 150,890 160,900C160,850 176,830 196,836C216,846 204,900 206,910C224,890 246,890 250,908C250,940 236,960 220,980H140Z",W))
 +c(l("M182,900V700",G,16)+semi(182,760,50,-60,G)+semi(182,820,46,60,G))+c([0,60,120,180,240,300].map(a=>`<ellipse cx="182" cy="${622}" rx="34" ry="56" fill="${a%120?P1:O}" transform="rotate(${a} 182 676)"/>`).join(''),el(182,676,32,32,Y));
 return wrap('#8fb8ff',`<filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="5" dy="9" stdDeviation="6" flood-color="#10183c" flood-opacity=".42"/></filter><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="4"/><feColorMatrix type="matrix" values="0 0 0 0 .1 0 0 0 0 .1 0 0 0 0 .2 .9 0 0 0 -.36"/></filter>`,b+`<rect width="1000" height="1200" filter="url(#g)" opacity=".5"/>`)}

/* D. 말랑 클레이: 계란후라이 머리 */
function clay(){const lit=(id,bl,sp)=>`<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1200" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${bl}" result="b"/><feDiffuseLighting in="b" surfaceScale="${bl*1.5}" diffuseConstant="1.12" lighting-color="#fff8f0" result="d0"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feGaussianBlur in="d0" stdDeviation="${bl/4}" result="d"/><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".66" k2=".42" result="m"/><feSpecularLighting in="b" surfaceScale="${bl*1.1}" specularConstant="${sp}" specularExponent="38" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="m" in2="SourceAlpha" operator="in" result="m2"/><feMerge><feMergeNode in="m2"/><feMergeNode in="s2"/></feMerge></filter>`;
 const c=(f,...a)=>`<g filter="url(#${f})">${a.join('')}</g>`,S='#ffcfae',J='#7b6cf0';
 const sh=(x,y,a,b,o=.28)=>el(x,y,a,b,'#4a3a8a',`opacity="${o}" filter="url(#bl)"`);
 const b=sh(500,1095,270,36,.35)+c('c1',l("M440,960V1050",S,62))+c('c1',l("M560,960V1050",S,62))+c('c1',p("M376,1096C366,1046 400,1024 440,1026C480,1026 494,1050 488,1096Z",'#e8543f'))+c('c1',p("M512,1096C506,1050 520,1026 560,1026C600,1024 634,1046 624,1096Z",'#e8543f'))
 +c('c1',l("M350,800C290,830 262,880 268,920",J,84))+c('c1',l("M650,800C716,790 752,742 760,690",J,84))+c('c1',el(268,950,38,38,S))+c('c1',el(764,652,38,38,S))
 +c('c2',`<rect x="330" y="888" width="340" height="104" rx="52" fill="${J}"/>`)+c('c2',`<rect x="322" y="806" width="356" height="108" rx="54" fill="${J}"/>`)+c('c2',`<rect x="342" y="728" width="316" height="104" rx="52" fill="${J}"/>`)
 +sh(500,752,170,26,.4)+c('c3',p("M236,540C236,410 350,330 500,330C650,330 764,410 764,540C764,676 650,744 500,744C350,744 236,676 236,540Z",S))
 +sh(500,478,240,40,.2)
 +c('c2',p("M500,196C610,186 740,240 790,350C850,390 846,480 812,540C806,620 744,640 726,574C716,500 672,470 612,488C566,502 540,468 492,474C430,482 410,520 352,502C300,494 296,560 276,610C250,660 188,634 190,566C146,500 160,410 214,360C250,250 380,200 500,196Z",'#fffaf0'))
 +sh(520,372,140,40,.22)+c('yk',el(520,290,138,112,'#ffae1a'))
 +el(438,592,15,20,'#2c1c3a')+el(562,592,15,20,'#2c1c3a')+el(433,585,5,6,'#fff')+el(557,585,5,6,'#fff')
 +el(372,632,42,25,'#ff7d6b','opacity=".55" filter="url(#b2)"')+el(628,632,42,25,'#ff7d6b','opacity=".55" filter="url(#b2)"')
 +l("M478,628q11,14 22,0q11,14 22,0",'#2c1c3a',7)
 +c('c1',`<g transform="rotate(16 772 600)"><rect x="760" y="430" width="24" height="230" rx="12" fill="#c9d0de"/><rect x="722" y="300" width="100" height="150" rx="26" fill="#c9d0de"/></g>`)+c('c1',el(768,654,42,36,S));
 return wrap('#ffd9e0',lit('c1',9,.35)+lit('c2',14,.4)+lit('c3',24,.18)+lit('yk',20,1.1)+`<filter id="bl" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="16"/></filter><filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter><radialGradient id="bg" cx=".4" cy=".3" r=".9"><stop stop-color="#d9f3ff"/><stop offset="1" stop-color="#9ccdf7"/></radialGradient>`,`<rect width="1000" height="1200" fill="url(#bg)"/>`+b)}

/* E. 민화 힙: 갓 + 선글라스 + 거대 치마 */
function minhwa(){const K='#231c18',Rd='#c8352b',Bu='#24508f',Ye='#e9b23c',Gn='#3f7d5c',F='#f7e6cf';
 const s=(d,f,w=6)=>p(d,f)+l(d,K,w);let wave='';
 for(let r=0;r<10;r++)for(let i=-1;i<13;i++){const x=80+i*76+(r%2)*38,y=1130-r*38;for(const q of [38,26,14])wave+=`M${x-q},${y}A${q},${q} 0 0 1 ${x+q},${y}`}
 const skirt="M420,600C300,690 170,860 122,1090C180,1130 250,1098 310,1124C380,1146 440,1112 500,1134C560,1112 620,1146 690,1124C750,1098 820,1130 878,1090C830,860 700,690 580,600Z";
 const cloud=(x,y,k,f)=>`<g transform="translate(${x},${y}) scale(${k})">${s("M0,40C-40,40 -44,-6 -4,-8C-2,-50 62,-56 76,-18C104,-44 150,-20 140,12C176,10 180,42 150,42Z",f,5)}${l("M20,14C22,-14 56,-12 52,8C48,20 34,14 38,6M96,20C98,-2 124,0 120,16",K,4)}</g>`;
 const peony=(x,y,k,c)=>`<g transform="translate(${x},${y}) scale(${k})">${[[-60,30,-50],[62,26,50],[0,60,0]].map(([a,b,t])=>`<g transform="translate(${a},${b}) rotate(${t})">${s("M0,-30C26,-10 24,24 0,46C-24,24 -26,-10 0,-30Z",Gn,5)}${l("M0,-20V34",K,3)}</g>`).join('')}${[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${s("M0,0C-46,-16 -40,-66 -14,-62C-6,-74 8,-74 14,-62C40,-66 46,-16 0,0Z",c,5)}${l("M0,-14V-40",'#fff',4)}</g>`).join('')}${el(0,0,15,15,Ye,`stroke="${K}" stroke-width="4"`)}</g>`;
 let beads='';const bz=(t,a)=>{const u=1-t;return u*u*u*a[0]+3*u*u*t*a[1]+3*u*t*t*a[2]+t*t*t*a[3]};for(let i=0;i<=26;i++){const t=i/26,x=bz(t,[408,360,640,592]),y=bz(t,[330,770,770,330]);beads+=el(x,y,i%4==0?12:8,i%4==0?12:8,i%4==0?Rd:Ye,`stroke="${K}" stroke-width="3"`)}
 const b=el(720,250,170,170,Rd)+cloud(70,190,1.15,'#f3e8cf')+cloud(730,440,1.1,'#cfe0d6')+cloud(50,560,.85,'#f0cfc0')
 +s("M380,1116C376,1146 330,1150 316,1170C360,1184 430,1180 440,1160L444,1118Z",Rd)+s("M620,1116C624,1146 670,1150 684,1170C640,1184 570,1180 560,1160L556,1118Z",Rd)
 +`<clipPath id="k"><path d="${skirt}"/></clipPath>`+p(skirt,Bu)+`<g clip-path="url(#k)">${l(wave,'#a9c6e4',4)}${p("M420,600C360,650 270,740 230,830H770C730,740 640,650 580,600Z",Bu)}</g>`+l("M470,640C440,740 390,850 372,980M530,640C560,740 610,850 628,980M500,650V900",K,4)+l(skirt,K,8)
 +peony(330,960,1.25,Rd)+peony(660,1000,1.05,'#f0a7a0')+peony(520,860,.8,'#f7efe0')
 +s("M452,430L446,520H554L548,430Z",F)
 +s("M440,500C330,520 262,600 226,700C214,760 270,800 330,786C390,770 440,740 470,716L530,716C560,740 610,770 670,786C730,800 786,760 774,700C738,600 670,520 560,500L500,560Z",Ye)
 +l("M408,590C410,640 420,680 440,730M592,590C590,640 580,680 560,730",K,5)
 +s("M440,500L500,566L560,500L578,520L506,622L484,620L424,522Z",'#fffaf0',5)
 +s("M430,690C450,664 550,664 570,690C586,724 560,756 500,756C440,756 414,724 430,690Z",'#fffaf0')+l("M470,692C480,710 520,710 530,692",K,4)
 +s("M494,612C470,680 452,760 462,850L492,842C490,770 506,690 520,622Z",Rd,5)+s("M512,612C540,670 556,730 552,800L526,800C526,740 512,670 498,622Z",Rd,5)
 +s("M588,360C640,420 640,500 616,560C650,620 640,700 610,760L588,744C600,690 600,630 576,570C590,500 590,440 566,390Z",K,4)+l("M628,470l-34,16M626,530l-36,6M632,590l-46,2M636,650l-40,-8M626,706l-34,-12",'#7d6d60',4)+s("M612,744L650,820L620,812L606,846L580,752Z",Rd,5)
 +s("M500,268C420,268 398,330 404,390C410,460 456,500 500,500C544,500 590,460 596,390C602,330 580,268 500,268Z",F)
 +p("M500,272C420,268 392,330 402,410C420,380 430,340 500,310C570,340 580,380 598,410C608,330 580,268 500,272Z",K)
 +el(500,300,0,0,K)+el(452,392,37,35,K)+el(548,392,37,35,K)+l("M486,386q14,-10 28,0M416,384L402,374M584,384L598,374",K,6)+l("M432,382l16,-14M530,382l16,-14",'#e8dcc8',6)
 +l("M500,412C508,428 506,434 494,436",K,4)+p("M482,460C490,450 496,456 500,456C504,456 510,450 518,460C510,474 490,474 482,460Z",Rd)+el(436,444,17,11,Rd,'opacity=".35"')+el(564,444,17,11,Rd,'opacity=".35"')
 +beads+el(500,300,318,52,K,'opacity=".9"')+l(Array.from({length:44},(_,i)=>{const a=i/44*6.283;return `M${500+110*Math.cos(a)|0},${296+16*Math.sin(a)|0}L${500+306*Math.cos(a)|0},${300+48*Math.sin(a)|0}`}).join(''),'#6d5c4d',2)
 +p("M412,292C418,220 424,160 436,110C470,96 530,96 564,110C576,160 582,220 588,292C540,312 460,312 412,292Z",K)+l("M414,270C460,290 540,290 586,270",Rd,9)+l("M440,130C470,120 530,120 560,130",'#6d5c4d',3);
 return wrap('#ecdcb9',`<filter id="i" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="3"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="h" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .3" numOctaves="4" seed="6"/><feColorMatrix type="matrix" values="0 0 0 0 .45 0 0 0 0 .3 0 0 0 0 .12 1.6 0 0 0 -.68"/></filter><filter id="fd" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" seed="8"/><feColorMatrix type="matrix" values="0 0 0 0 .95 0 0 0 0 .87 0 0 0 0 .72 2.4 0 0 0 -1.2"/></filter>`,`<g filter="url(#i)">${b}</g><rect width="1000" height="1200" filter="url(#fd)" opacity=".55"/><rect width="1000" height="1200" filter="url(#h)" opacity=".5"/>`)}

const cs={'A-riso':riso,'B-doodle':doodle,'C-paper':paper,'D-clay':clay,'E-minhwa':minhwa};
(async()=>{fs.mkdirSync('out',{recursive:true});const b=await chromium.launch();
await Promise.all(Object.entries(cs).map(async([n,c])=>{const s=c();fs.writeFileSync(`out/${n}.svg`,s);const g=await b.newPage({viewport:{width:1000,height:1200},deviceScaleFactor:2});await g.setContent(`<style>body{margin:0}svg{display:block}</style>${s}`);await g.screenshot({path:`out/${n}.png`})}));
await b.close()})();
