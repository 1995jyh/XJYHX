const fs=require('fs');const {chromium}=require('playwright');
const K='#3a150e',W='#ffffff',SKY='#a9dcf8';
let uid=0;let T=0,BL=0,SEED=0;const sn=(k=1,p=0)=>Math.sin(2*Math.PI*(T*k+p));const G0=(x,y,rt,a,k,px,py,...c)=>G(`translate(${x},${y}) rotate(${(rt+a*sn(k)).toFixed(2)},${px},${py})`,...c);
// textured/flat filled shape (part of silhouette)
const P=(d,f,o={})=>{const sw=o.sw??7;const t=o.tr?` transform="${o.tr}"`:'';
 return `<g${t}><path d="${d}" fill="${f}" ${o.tx?'filter="url(#cray)"':''}/><path class="${o.in?'in':'ln'}" d="${d}" fill="none" stroke="${K}" stroke-width="${sw}"/></g>`.replace('<path d=',o.in?'<path class="in" d=':'<path d=')};
const I=(d,f,o={})=>P(d,f,{...o,in:1});
const L=(d,sw=7,c=K)=>`<path class="in" d="${d}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
const F=(d,f,op=1)=>`<path class="in" d="${d}" fill="${f}" opacity="${op}"/>`;
const E=(x,y,rx,ry)=>`M${x-rx},${y}a${rx},${ry} 0 1,0 ${2*rx},0a${rx},${ry} 0 1,0 ${-2*rx},0Z`;
const limb=(d,w,c)=>`<path class="limb" style="--w:${w+34}px" d="${d}" fill="none" stroke="${K}" stroke-width="${w+14}"/><path class="limb" style="--w:${w+34}px" d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const star=(x,y,r,rot=0,k=.45)=>{let s='';for(let i=0;i<10;i++){const a=(rot-90+i*36)*Math.PI/180,q=i%2?r*k:r;s+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}return s+'Z'};
const heart=(x,y,s)=>`M${x},${y+s}C${x-s*1.6},${y} ${x-s*.9},${y-s*1.1} ${x},${y-s*.35}C${x+s*.9},${y-s*1.1} ${x+s*1.6},${y} ${x},${y+s}Z`;
const G=(tr,...a)=>`<g transform="${tr}">${a.join('')}</g>`;
// eye: o.px,py pupil offset; prx,pry; lid 0..1; lidA angle; hl
function eye(x,y,rx,ry,o={}){if(BL)return L(`M${x-rx*.9},${y+18}Q${x},${y+66} ${x+rx*.9},${y+18}`,12);const id='e'+(uid++);const px=o.px||0,py=o.py||0,prx=o.prx||rx*.74,pry=o.pry||ry*.82;
 let s=`<g class="in" transform="translate(${x},${y}) rotate(${o.rot||0})"><clipPath id="${id}"><path d="${E(0,0,rx,ry)}"/></clipPath><g clip-path="url(#${id})"><path d="${E(0,0,rx,ry)}" fill="${W}"/><path d="${E(-px*.55,-py*.3-4,rx*.98,ry*.98)}" fill="none"/><path fill="${o.shade||SKY}" fill-rule="evenodd" d="${E(0,0,rx+2,ry+2)}${E(px*.9+(o.sx||0),py-ry*.1,rx*.93,ry*.93)}"/><path d="${E(px,py,prx,pry)}" fill="${o.pc||K}" filter="url(#crayD)"/>${o.hl||''}`;
 if(o.lid){const ly=-ry+2*ry*o.lid,a=o.lidA||0;s+=`<path d="M${-rx-20},${-ry-30}H${rx+20}V${ly+a}L${-rx-20},${ly-a}Z" fill="${o.skin}" stroke="${K}" stroke-width="9"/>`+(o.crease?`<path d="M${-rx-20},${ly-a-30}L${rx+20},${ly+a-30}" stroke="${K}" stroke-width="6" fill="none"/>`:'')}
 return s+`</g><path d="${E(0,0,rx,ry)}" fill="none" stroke="${K}" stroke-width="8"/>${o.lash||''}</g>`}
const blush=(x,y,c='#ff8fbb',l='#f0508c')=>`<g class="in"><ellipse cx="${x}" cy="${y}" rx="46" ry="26" fill="${c}" opacity=".75"/><path d="M${x-20},${y+12}l8,-24M${x},${y+13}l8,-26M${x+20},${y+12}l8,-24" stroke="${l}" stroke-width="6" fill="none"/></g>`;
const lash=(x,y,s)=>L(`M${x},${y}l${28*s},-14M${x+2*s},${y+22}l${30*s},-2`,7);
const face=(c)=>P("M-282,-20C-282,-200 -150,-260 0,-260C150,-260 282,-200 282,-20C282,120 190,206 15,210C-170,214 -282,120 -282,-20Z",c);

/* ============ 1. CHERRY — imp ============ */
function cherry(){const H='#ff3d8b',S='#ffe9f0',D='#5a2030';
 const drill=(sx)=>G(`translate(${sx*300},-90) scale(${sx},1)`,
  P("M-20,-50C70,-90 160,-40 165,40C200,80 190,140 160,165C175,215 145,260 112,268C112,315 75,350 30,372C40,335 25,320 5,300C-25,285 -35,250 -15,222C-55,200 -65,150 -40,115C-75,70 -70,-20 -20,-50Z",H,{tx:1}),
  L("M-40,115C20,150 110,120 165,40M-15,222C40,240 120,215 160,165M5,300C40,310 85,295 112,268"));
 const body=G('translate(500,680)',
  L(''),
  `<path class="limb" style="--w:44px" d="M60,190C190,240 250,150 225,60" fill="none" stroke="${K}" stroke-width="22"/>`,
  P(heart(222,30,42),H,{tr:'rotate(8 222 30)',tx:1}),
  limb("M-45,200L-62,370",34,S),limb("M45,200L70,370",34,S),
  P("M-85,300L-30,306L-34,372L-98,366Z",W),P("M36,306L92,298L104,366L42,372Z",W),
  L("M-88,322L-32,328M38,328L96,320",10,H),
  P("M-34,362C-20,400 -30,425 -60,428H-140C-162,424 -158,390 -128,384L-96,358Z",K),P("M40,362C28,400 36,425 66,428H150C172,424 166,390 136,384L104,358Z",K),
  L("M-70,398l-34,8M78,398l34,8",7,'#ff9cc4'),
  limb("M-60,50C-150,80 -165,140 -80,165",32,S),
  P("M-62,-20C-70,60 -60,90 -72,120L-140,225C-60,262 60,262 140,225L72,120C60,90 70,60 62,-20Z",D,{tx:1}),
  F("M-134,214C-60,250 60,250 134,214L140,226C60,262 -60,262 -140,226Z",H),
  L("M-73,118C-30,132 30,132 73,118",12,H),
  P("M-70,8C-40,50 -15,52 0,34C15,52 40,50 70,8L60,-30H-60Z",W), I(heart(0,52,20),H));
 const arm=limb("M566,724C650,790 740,760 762,690",32,S)+G0(772,640,14,16,2,0,60,
  limb("M-14,-20L-34,-104",26,S),limb("M14,-20L38,-100",26,S),
  P("M-40,-24C-44,30 -26,58 2,58C34,58 46,24 40,-20C20,-36 -20,-38 -40,-24Z",S),L("M-38,4C-10,-14 14,-10 18,14C8,24 -6,22 -14,16",6));
 const hl=`<path d="${star(4,-16,50,8)}" fill="#fff"/><path d="${star(30,56,18,0)}" fill="#fff"/>`;
 const head=G0(490,455,-5,3.5,1,0,200,
  drill(-1),drill(1),face(S),
  blush(-190,112),blush(186,108),
  eye(-108,18,92,112,{px:8,py:4,hl,rot:-3}),lash(-196,-10,-1),
  L("M62,40C95,-14 175,-16 212,36",13),L("M206,22l28,-14M214,38l30,2",8),
  L("M-6,92c6,-8 14,-6 16,2",6),
  I("M-62,128C0,140 80,132 132,98C142,150 96,196 34,196C-20,196 -58,170 -62,128Z",W),
  L("M-52,160C10,172 90,164 128,132M-20,134L-18,186M28,136L30,195M78,126L82,184",6),
  F("M96,120l26,-14l-8,40Z",W),L("M94,121l18,30l18,-48",6),
  P("M-300,30C-325,-190 -170,-300 0,-300C170,-300 325,-190 300,30L258,40C262,-20 252,-62 226,-96L176,-88L160,-170L128,-82L-34,-76L-56,-168L-88,-76L-226,-90C-252,-50 -262,-10 -258,40Z",H,{tx:1}),
  L("M-190,-196C-150,-240 -100,-258 -60,-262",9,'#ff9cc4'),
  P("M-176,-238C-206,-300 -196,-350 -150,-384C-152,-336 -120,-310 -92,-282Z",'#fff3d6'),P("M176,-238C206,-300 196,-350 150,-384C152,-336 120,-310 92,-282Z",'#fff3d6'),
  L("M-190,-296l40,-16M190,-296l-40,-16",6),
  G('translate(-215,-150)',L("M0,-10C10,-50 40,-60 62,-62M44,2C46,-30 52,-50 62,-62",7),P(E(-6,14,27,27),'#e4123f'),P(E(46,24,27,27),'#e4123f'),F(E(-14,6,7,8)+E(38,16,7,8),W)));
 return body+head+arm}

/* ============ 2. MOCHI — sleepy cat ============ */
function mochi(){const H='#c9a9f7',S='#f1f0f3',G1='#ffffff',D='#7d5bc4';
 const back=G0(500,480,3,3,1,0,200,P("M-290,-60C-330,120 -318,260 -336,372L-214,392L-200,330L-170,396H170L200,330L216,392L336,370C318,260 330,120 290,-60Z",H,{tx:1}),L("M-262,200L-272,380M262,200L272,378"));
 const body=G('translate(500,690)',
  `<path class="limb" style="--w:74px" d="M70,250C210,310 290,220 262,120C254,80 290,58 312,84" fill="none" stroke="${K}" stroke-width="54"/><path class="in" d="M70,250C210,310 290,220 262,120C254,80 290,58 312,84" fill="none" stroke="#ececf0" stroke-width="40"/>`,
  L("M207,263l-14,-34M262,212l-34,-16M282,142l-38,2",8),
  limb("M-44,220L-50,370",36,S),limb("M44,220L50,370",36,S),
  P("M-76,312H-22L-20,384H-80Z",'#ffb8d6',{tx:1}),P("M22,312H76L80,384H20Z",'#ffb8d6',{tx:1}),
  P("M-18,372C-10,410 -16,430 -40,430H-112C-138,428 -132,392 -100,388L-82,372Z",W),P("M18,372C10,410 16,430 40,430H112C138,428 132,392 100,388L82,372Z",W),
  L("M-98,412v16M-78,410v18M98,412v16M78,410v18",6),
  P("M-90,-10C-130,80 -138,170 -132,250C-60,274 60,274 132,250C138,170 130,80 90,-10Z",'#ffd3e5',{tx:1}),
  F("M-132,232C-60,256 60,256 132,232L132,250C60,274 -60,274 -132,250Z",'#ff8fbb'),
  I("M-66,150C-30,140 30,140 66,150L78,216C30,226 -30,226 -78,216Z",'#ffd3e5'),
  L("M-26,30L-30,92M26,30L30,92",9,W),L("M-30,92v10M30,92v10",11),
  P("M-88,6C-150,40 -186,130 -190,214C-172,240 -136,240 -116,222C-112,160 -100,110 -78,76Z",'#ffd3e5',{tx:1}),P("M88,6C150,40 186,130 190,214C172,240 136,240 116,222C112,160 100,110 78,76Z",'#ffd3e5',{tx:1}),
  L("M-188,190C-166,212 -136,212 -114,196M188,190C166,212 136,212 114,196",7));
 const mk=(rot)=>({px:0,py:22,prx:66,pry:74,lid:.47,skin:S,crease:1,hl:`<circle cx="-22" cy="34" r="15" fill="#fff"/><circle cx="26" cy="54" r="7" fill="#fff"/>`,...rot});
 const head=G0(500,480,3,3,1,0,200,
  P("M-262,-130C-300,-260 -282,-380 -240,-432C-160,-400 -90,-330 -54,-250Z",'#f0eff2'),I("M-226,-190C-244,-270 -236,-330 -222,-366C-172,-336 -132,-290 -110,-246Z",'#ffb8d6',{tx:1,sw:5}),
  P("M262,-130C300,-260 282,-380 240,-432C160,-400 90,-330 54,-250Z",'#f0eff2'),I("M226,-190C244,-270 236,-330 222,-366C172,-336 132,-290 110,-246Z",'#ffb8d6',{tx:1,sw:5}),
  face(S),blush(-172,136,'#d9c2fb',D),blush(172,136,'#d9c2fb',D),
  eye(-118,24,94,98,mk({px:14,lidA:10})),eye(118,24,94,98,mk({px:-2,lidA:-10})),
  lash(-206,30,-1),lash(206,30,1),
  I("M-12,112H12L0,126Z",'#ff8fbb',{sw:5}),L("M0,128v8M-34,160C-26,138 -8,134 0,138C8,134 26,138 34,160",8),
  P("M-304,150C-330,-180 -180,-302 0,-302C180,-302 330,-180 304,150L240,158C262,60 252,-20 232,-66L118,-62L102,-160L78,-60L-78,-60L-102,-160L-118,-62L-232,-66C-252,-20 -262,60 -240,158Z",H,{tx:1}),
  L("M-274,20C-276,80 -274,110 -272,150M274,20C276,80 274,110 272,150M-150,-200C-110,-234 -70,-246 -30,-250"),
  L("M-190,-190C-150,-236 -100,-256 -50,-262",9,'#ece0ff'),
  G('translate(190,-150) rotate(18)',P("M-52,-16C-70,-34 -86,-14 -70,0C-86,14 -70,34 -52,16H52C70,34 86,14 70,0C86,-14 70,-34 52,-16Z",W)),
  );
 const zz=G(`translate(${130+10*sn(1)},${250-22*sn(1,.2)})`,P("M0,0H62V18L28,56H64V78H-6V60L30,22H0Z",'#a9dcf8',{tr:'rotate(-10)'}),P("M0,0H62V18L28,56H64V78H-6V60L30,22H0Z",'#a9dcf8',{tr:'translate(-52,-84) rotate(8) scale(.68)'}));
 return back+body+head+zz}

/* ============ 3. VOLT — hype DJ ============ */
function volt(){const H='#ffd02e',S='#ffeadd',M='#5fdcc0';
 const bolt="M14,-62L-34,8H-4L-18,62L36,-12H4Z";
 const body=G('translate(500,690)',
  limb("M-48,190C-90,240 -120,270 -96,344",36,S),limb("M44,190C70,250 60,300 78,372",36,S),
  P("M-128,316L-66,330L-62,372L-140,356Z",W),P("M44,326L108,324L112,382L46,384Z",W),L("M-130,334L-66,348M46,350H110",10,'#ff3d8b'),
  P("M-62,360C-60,396 -78,414 -104,410L-196,388C-218,378 -206,346 -176,350L-136,340Z",M,{tx:1}),
  P("M44,372C34,410 40,434 66,436H150C176,434 172,398 140,392L112,372Z",M,{tx:1}),
  L("M-74,398L-196,372M50,418H164",7),L("M-150,356l-10,22M-124,360l-8,22M90,390l12,16M112,388l12,18",6),
  P("M-86,150L-146,246L-92,262L-48,250L0,268L48,250L92,262L146,246L86,150Z",'#3f6fd8',{tx:1}),L("M-62,176L-92,262M-24,180L-48,250M24,180L48,250M62,176L92,262M0,180V268",6),
  P("M-70,-20C-84,50 -92,110 -94,168C-40,186 40,186 94,168C92,110 84,50 70,-20Z",W),
  F("M-93,146C-40,164 40,164 93,146L94,166C40,184 -40,184 -94,166Z",'#ff3d8b'),
  I(bolt,H,{tr:'translate(0,92) scale(.85)',sw:7}));
 const arms=limb("M400,752C300,810 220,800 200,716",32,S)+limb("M600,752C700,810 780,800 800,716",32,S)+
  P("M440,700C396,712 356,724 318,738L330,806C376,802 420,786 440,764Z",'#ff3d8b',{tx:1})+P("M560,700C604,712 644,724 682,738L670,806C624,802 580,786 560,764Z",'#ff3d8b',{tx:1});
 const fist=(x,y,s)=>G(`translate(${x},${y}) scale(${s},1) rotate(-14)`,P("M-46,-30C-44,-62 -20,-62 -12,-50C0,-68 24,-62 26,-46C46,-56 60,-34 52,-16C60,20 40,48 6,50C-30,52 -52,20 -46,-30Z",S),L("M-12,-50C-8,-34 -10,-24 -12,-18M26,-46C28,-32 24,-22 20,-16M-46,-6C-20,6 0,4 10,-8",6));
 const hl=`<path d="${star(2,-12,60,-8)}" fill="#fff"/><path d="${star(36,62,18,0)}" fill="#fff"/><circle cx="-34" cy="60" r="8" fill="#fff"/>`;
 const backHair=G0(500,470,0,4,1,0,200,P("M-262,-160L-312,-306L-196,-290L-182,-392L-84,-320L-10,-424L58,-320L166,-388L178,-288L304,-308L262,-160V200H-262Z",H,{tx:1}),P("M-250,-120L-392,-150L-330,-52L-432,10L-344,62L-446,176L-352,190L-420,330L-300,306L-290,430L-196,330L-150,400L-100,190H100L150,400L196,330L290,430L300,306L420,330L352,190L446,176L344,62L432,10L330,-52L392,-150L250,-120Z",H,{tx:1}),L("M-300,306L-262,232M-352,190L-290,150M300,306L262,232M352,190L290,150"));
 const head=G0(500,470,0,4,1,0,200,
  face(S),blush(-182,130),blush(182,130),
  eye(-116,4,98,116,{px:10,py:2,prx:80,pry:100,hl}),eye(116,4,98,116,{px:-4,py:2,prx:80,pry:100,hl}),
  lash(-210,-24,-1),lash(210,-24,1),
  (()=>{const m="M-74,128C-30,118 30,118 74,126C72,178 42,203 0,203C-42,203 -72,180 -74,128Z";return I(m,'#7a1f2c')+`<g class="in"><clipPath id="vm"><path d="${m}"/></clipPath><g clip-path="url(#vm)"><ellipse cx="8" cy="206" rx="54" ry="34" fill="#ff7fa8"/><path d="M-100,100H100V143C40,137 -40,137 -100,143Z" fill="#fff" stroke="${K}" stroke-width="6"/></g></g>`+L(m,8)})(),
  P("M-292,20C-316,-90 -300,-170 -262,-190C-200,-280 -100,-306 0,-306C100,-306 200,-280 256,-190C300,-150 312,-90 292,20L250,28C256,-30 246,-70 226,-104L190,-60L140,-130L92,-72L40,-140L-14,-74L-66,-138L-116,-70L-166,-128L-200,-62L-232,-100C-248,-66 -256,-30 -250,28Z",H,{tx:1}),
  L("M-176,-230C-120,-262 -70,-272 -30,-274",9,'#fff1b0'),
  L("M-286,-60C-300,-250 -160,-340 0,-340C160,-340 300,-250 286,-60",48),L("M-286,-60C-300,-250 -160,-340 0,-340C160,-340 300,-250 286,-60",32,M),
  ...[-1,1].map(s=>G(`translate(${s*298},6) scale(${s},1)`,P("M-34,-84C20,-96 66,-60 66,0C66,60 20,96 -34,84C-50,40 -50,-40 -34,-84Z",M,{tx:1}),I(E(14,0,34,46),W),I(bolt,'#ff3d8b',{tr:`translate(14,0) scale(${s*.5},.5)`,sw:7}))));
 return backHair+body+head+G(`translate(0,${(-14*sn(2)).toFixed(1)})`,arms,fist(196,668,1),fist(804,668,-1))}

/* ============ 4. DAISY — cowgirl ============ */
function daisy(){const H='#ff8a3c',S='#c9875f',HAT='#ff9fc6',R='#e4123f';
 const braid=(s)=>G(`translate(${s*262},110) scale(${s},1) rotate(${(-s*7*sn(1,-.15)).toFixed(1)})`,
  P("M-30,-50C30,-60 66,-20 50,30C84,60 78,110 46,124C64,160 48,196 14,200C-22,198 -38,164 -24,130C-58,112 -62,62 -30,34C-60,6 -56,-36 -30,-50Z",H,{tx:1}),
  L("M-30,34C0,50 30,46 50,30M-24,130C0,142 28,140 46,124M10,42L-4,-20M12,136L-2,70"),
  P("M-6,204C-40,250 -26,280 -10,300L12,276L36,298C54,270 50,236 22,204Z",H,{tx:1}),P("M-22,188H34V214H-22Z",R));
 const body=G('translate(500,690)',
  limb("M-50,200L-66,340",38,S),limb("M50,200L66,340",38,S),
  P("M-108,278L-30,286L-36,384C-20,410 -26,434 -52,434H-150C-176,430 -172,396 -140,388L-108,372Z",W),
  P("M108,278L30,286L36,384C20,410 26,434 52,434H150C176,430 172,396 140,388L108,372Z",W),
  L("M-160,418H-30M160,418H30",12),I(star(-70,334,24),R,{sw:5}),I(star(70,334,24),R,{sw:5}),
  P("M-82,130L-126,238C-60,262 60,262 126,238L82,130Z",'#4a7bd9',{tx:1}),L("M0,170V252M-96,196l34,8M96,196l-34,8",6),
  limb("M-72,40C-180,70 -190,130 -92,170",32,S),limb("M72,40C180,70 190,130 92,170",32,S),
  P("M-66,-20C-74,40 -74,90 -84,150C-30,164 30,164 84,150C74,90 74,40 66,-20Z",W),
  P("M-66,-14C-90,40 -96,90 -98,140L-82,160L-68,142L-54,162L-40,144L-34,-10Z",HAT,{tx:1}),P("M66,-14C90,40 96,90 98,140L82,160L68,142L54,162L40,144L34,-10Z",HAT,{tx:1}),
  L("M-84,152C-30,166 30,166 84,152",20),I(E(0,162,24,17),H),
  P("M-64,-6C-30,24 30,24 64,-6L26,28L0,78L-26,28Z",R,{tx:1}));
 const mk=o=>({py:14,prx:58,pry:70,lid:.36,skin:S,hl:`<circle cx="18" cy="6" r="17" fill="#fff"/><circle cx="-16" cy="42" r="8" fill="#fff"/>`,...o});
 const head=G0(500,490,2,4,1,0,200,braid(-1),braid(1),face(S),
  blush(-176,132,'#f0785c','#b33a35'),blush(186,126,'#f0785c','#b33a35'),
  eye(-112,22,90,102,mk({px:26,lidA:9})),eye(120,14,90,108,mk({px:30,lid:.22,lidA:-9})),
  lash(-198,18,-1),lash(208,-8,1),
  L("M12,100c8,-8 16,-4 16,4",6),
  F([[-20,120],[-2,112],[52,116],[70,122]].map(p=>E(p[0],p[1],5,5)).join(''),'#8c4a30'),
  L("M-44,158C10,180 70,172 104,138",9),
  L("M92,150C134,172 170,196 206,184",7,'#8b6a1d'),
  P("M-296,40C-318,-90 -270,-160 -190,-190H190C270,-160 318,-90 296,40L254,50C258,-10 250,-50 230,-84C120,-60 20,-90 -40,-150C-80,-90 -160,-60 -230,-70C-250,-40 -258,-6 -254,50Z",H,{tx:1}),
  P("M-190,-196C-206,-330 -170,-430 -96,-426C-60,-424 -30,-394 0,-394C30,-394 60,-424 96,-426C170,-430 206,-330 190,-196Z",HAT,{tx:1}),
  L("M0,-392C-4,-360 -2,-340 4,-322",7),
  P("M-196,-250C-70,-216 70,-216 196,-250L194,-186H-194Z",R,{tx:1}),
  P("M-420,-250C-370,-190 -210,-206 0,-206C210,-206 370,-190 420,-250C424,-160 270,-116 0,-116C-270,-116 -424,-160 -420,-250Z",HAT,{tx:1}),
  P(star(0,-228,54,6),H),
  G('translate(200,186) rotate(12)',L("M80,0L128,-10M78,-6L118,-30M78,6L120,14",5),...[0,24,48].flatMap(x=>[-1,1].map(v=>P("M0,0C4,-20 24,-26 38,-18C34,-2 18,6 0,0Z",'#ffd768',{sw:5,tr:`translate(${x},0) scale(1,${v})`}))),P("M66,0C74,-12 88,-12 98,0C88,12 74,12 66,0Z",'#ffd768',{sw:5})));
 return body+head}

/* ============ 5. JELLY — crybaby jellyfish ============ */
function jelly(){const H='#7fd0fb',S='#fdf0f4',H2='#c9ecff',PK='#ffa9cc';
 const ten=(x,l,c,s=1)=>{const w=34;let a=`M${x-w},-20`,k=l/4;for(let i=0;i<4;i++)a+=`q${((i%2?1:-1)*34*s*sn(1,.25+i*.13)).toFixed(1)},${k/2} 0,${k}`;a+=`q${w},50 ${2*w},0`;for(let i=3;i>=0;i--)a+=`q${((i%2?1:-1)*34*s*sn(1,.25+i*.13)).toFixed(1)},${-k/2} 0,${-k}`;return P(a+'Z',c,{tx:1})};
 const back=G('translate(500,520)',ten(-262,480,H),ten(262,480,H,-1),ten(-190,560,PK,-1),ten(190,560,PK),ten(-118,440,H),ten(118,440,H,-1));
 const body=G('translate(500,690)',
  limb("M-40,220C-50,270 -30,310 -34,376",34,S),limb("M40,220C50,270 30,310 34,376",34,S),
  P("M-62,330H-14V384H-62Z",W),P("M62,330H14V384H62Z",W),
  P("M-10,374C-6,414 -20,430 -44,430H-94C-116,426 -112,394 -84,388L-64,372Z",'#ff6fa8',{tx:1}),P("M10,374C6,414 20,430 44,430H94C116,426 112,394 84,388L64,372Z",'#ff6fa8',{tx:1}),
  P("M-58,-20C-64,50 -70,80 -96,130L-164,226Q-140,262 -110,236Q-84,274 -52,244Q-26,280 0,248Q26,280 52,244Q84,274 110,236Q140,262 164,226L96,130C70,80 64,50 58,-20Z",W),
  F("M-94,128L-150,206Q-60,236 0,234Q60,236 150,206L94,128C70,84 -70,84 -94,128Z",H2),
  L("M-150,206Q-126,236 -104,214Q-80,246 -50,222Q-26,254 0,226Q26,254 50,222Q80,246 104,214Q126,236 150,206",6),
  L("M-82,104C-30,120 30,120 82,104",14,PK),L("M-82,95C-30,111 30,111 82,95M-88,114C-30,130 30,130 88,114",5));
 const wob=`<g><path d="M-70,40C-40,22 -20,58 6,42C30,28 50,52 74,36V130H-70Z" fill="${SKY}"/><path d="M-70,40C-40,22 -20,58 6,42C30,28 50,52 74,36" stroke="#fff" stroke-width="7" fill="none"/></g>`;
 const ho=`<ellipse cx="-22" cy="-34" rx="30" ry="34" fill="#fff"/><circle cx="32" cy="4" r="14" fill="#fff"/>${wob}`;
 const wo2=`M-52,-8C-34,-34 -20,14 0,-8C20,-32 34,14 52,-8`;
 const head=G0(500,470,0,1.6,2,0,200,face(S),
  blush(-190,122),blush(190,122),
  eye(-114,16,92,110,{px:6,prx:78,pry:98,hl:ho}),eye(114,16,92,110,{px:-6,prx:78,pry:98,hl:ho}),
  lash(-202,0,-1),lash(202,0,1),
  G('translate(0,156)',L(wo2,10)),
  ...[-1,1].map(q=>{const u=(T*2+(q>0?.5:0))%1;return G(`translate(${q*206},${104+u*150}) scale(${.5+.6*Math.min(1,u*2)})`,I('M0,0C30,42 34,82 4,86C-26,84 -30,42 0,0Z',SKY,{sw:6}))}),
  P("M-356,40C-376,-210 -200,-356 0,-356C200,-356 376,-210 356,40Q334,84 300,56Q276,92 240,54C252,0 244,-40 226,-70Q196,-34 160,-66Q124,-30 84,-66Q44,-30 0,-66Q-44,-30 -84,-66Q-124,-30 -160,-66Q-196,-34 -226,-70C-244,-40 -252,0 -240,54Q-276,92 -300,56Q-334,84 -356,40Z",H,{tx:1}),
  L("M-226,-70C-214,-130 -180,-190 -130,-236M226,-70C214,-130 180,-190 130,-236M-84,-66C-80,-110 -70,-140 -56,-166M84,-66C80,-110 70,-140 56,-166M-300,56C-306,-10 -296,-60 -280,-100M300,56C306,-10 296,-60 280,-100"),
  F(E(-190,-210,40,26),'#fff',.85),F(E(-116,-272,18,13),'#fff',.85),
  F(E(120,-262,24,20)+E(206,-190,17,15)+E(40,-296,14,12),PK),
  G('translate(176,-318) rotate(24)',P("M0,0C-40,-54 -96,-50 -92,-4C-96,44 -40,48 0,0Z",'#ff6fa8',{tx:1}),P("M0,0C40,-54 96,-50 92,-4C96,44 40,48 0,0Z",'#ff6fa8',{tx:1}),P(E(0,0,22,24),W),L("M-28,-4l-30,-8M28,-4l30,-8",6)));
 const hand=s=>limb(s<0?"M452,716C384,752 376,796 440,800":"M548,716C616,752 624,796 560,800",30,S);
 const hands=hand(-1)+hand(1)+P("M500,784C478,764 440,770 436,798C436,826 474,836 500,820C526,836 564,826 564,798C560,770 522,764 500,784Z",S)+L("M500,784V820M468,800l-16,-2M532,800l16,-2",6);
 return back+body+hands+head}

const defs=()=>`<filter id="cray" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".16 .42" numOctaves="3" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  11 0 0 0 -6.9" result="s"/><feComposite in="s" in2="SourceAlpha" operator="in" result="sp"/><feComponentTransfer in="sp" result="sq"><feFuncA type="linear" slope=".5"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sq"/></feMerge></filter>
<filter id="crayD" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".3 .5" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .75  0 0 0 0 .55  0 0 0 0 .5  12 0 0 0 -7.8" result="s"/><feComposite in="s" in2="SourceAlpha" operator="in" result="sp"/><feComponentTransfer in="sp" result="sq"><feFuncA type="linear" slope=".5"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sq"/></feMerge></filter>
<filter id="edge" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="2" seed="${7+SEED}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="2" seed="2" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 .93  0 0 0 0 .84  0 0 0 0 .8  13 0 0 0 -7.9" result="s"/><feComposite in="s" in2="d" operator="in" result="sp"/><feMerge><feMergeNode in="d"/><feMergeNode in="sp"/></feMerge></filter>`;
const css=`path{stroke-linejoin:round;stroke-linecap:round}.sil .in,.sil .in *{display:none}.sil path{fill:${K};stroke:${K};stroke-width:36px;filter:none}.sil path.limb{fill:none;stroke-width:var(--w)}`;
const scope=(s,n)=>s; 
const svg=(c,bg,n)=>{const bo=n=='3-volt'?46:n=='5-jelly'?0:0,am=n=='2-mochi'?.018:n=='5-jelly'?.012:.03;const h=Math.abs(sn(1)),q=1+am*(n=='2-mochi'?sn(1):sn(2,.0)),jx=n=='5-jelly'?5*sn(6):0;const m=`<g transform="translate(${(500+jx).toFixed(2)},${(1120-bo*h).toFixed(1)}) scale(${(2-q).toFixed(4)},${q.toFixed(4)}) translate(-500,-1120)">`+c()+'</g>';return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-75 -80 1150 1240" width="1150" height="1240"><style>${css}</style><defs>${defs()}</defs>${bg?`<rect width="1000" height="1200" fill="${bg}"/>`:''}<g class="sil" filter="url(#edge)">${m.replace(/id="(\w+)"/g,'id="s-$1"')}</g><g>${m}</g></svg>`};
const cs={'1-cherry':cherry,'2-mochi':mochi,'3-volt':volt,'4-daisy':daisy,'5-jelly':jelly};

(async()=>{const N=24,b=await chromium.launch();const p=await b.newPage({viewport:{width:1150,height:1240},deviceScaleFactor:.52});
for(const [n,c] of Object.entries(cs).filter(e=>!process.argv[2]||e[0]==process.argv[2])){fs.mkdirSync('fr/'+n,{recursive:true});for(let i=0;i<N;i++){T=i/N;SEED=Math.floor(i/3)%4;BL=n!='1-cherry'&&(i==15||i==16)?1:0;if(n=='2-mochi')BL=(i>=12&&i<=17)?1:0;
await p.setContent(`<style>body{margin:0;background:#fff}svg{display:block}</style>${svg(c,null,n)}`);await p.screenshot({path:`fr/${n}/${String(i).padStart(2,'0')}.png`})}}
await b.close()})();