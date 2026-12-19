// Run with node render.mjs. Pass a JPEG as the first argument to replace the portrait.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const folder = fileURLToPath(new URL('./assets/', import.meta.url));
const portrait = process.argv[2] ? readFileSync(process.argv[2]).toString('base64')
  : readFileSync(folder+'profile-en.svg','utf8').match(/base64,([^"]+)/)[1];
const ink='#0d121a', light='#f5f7fa', dim='#a4b4c8', mint='#77efbf', gold='#ffbc77', sky='#77ccff';
const mono="Menlo,Consolas,'Liberation Mono',monospace";
const sans="Helvetica Neue,Helvetica,Arial,sans-serif";
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rect=(x,y,w,h,c,r=0,opt='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${opt}/>`;
const dot=(x,y,r,c,opt='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${opt}/>`;
const path=(d,c,sw=0,opt='')=>`<path d="${d}" ${sw?'fill="none" stroke="'+c+'" stroke-width="'+sw+'"':'fill="'+c+'"'} ${opt}/>`;
const label=(x,y,s,t,c=light,b=400,font=mono,a='start',attr='')=>`<text x="${x}" y="${y}" font-family="${font}" font-weight="${b}" font-size="${s}" text-anchor="${a}" fill="${c}" ${attr}>${t}</text>\n`;
const group=(transform,body,attr='')=>`<g transform="${transform}" ${attr}>${body}</g>\n`;
const grad=(id,a,b,x=0,y=1)=>`<linearGradient id="${id}" x2="${x}" y2="${y}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const common=`
@keyframes blink{0%,46%{opacity:1}50%,97%{opacity:0}}
@keyframes pulse{50%{opacity:.25}}
@keyframes float{50%{transform:translateY(-5px)}}
@keyframes rotate{to{transform:rotate(360deg)}}
@keyframes sound{0%,100%{transform:scaleY(.4)}32%{transform:scaleY(.96)}72%{transform:scaleY(.65)}}
@keyframes drift{to{stroke-dashoffset:-44}}
.blink{animation:blink 1.25s steps(1,end) infinite}
.float{animation:float 4s ease-in-out infinite}
.pulse{animation:pulse 2.4s ease-in-out infinite}
.orbit{animation:rotate 18s linear infinite}
.spin{animation:rotate 6s linear infinite}
.stream{animation:drift 2.8s linear infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
function save(file,w,h,title,body,defs=''){
 const data=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>${title}</title>
<defs><style>${common}</style><clipPath id="frame">${rect(0,0,w,h,ink,16)}</clipPath>${defs}</defs>
<g clip-path="url(#frame)">${body}</g>
${rect(.75,.75,w-1.5,h-1.5,"none",15.5,'stroke="#8a9bb5" stroke-opacity=".25" stroke-width="1.5"')}
</svg>\n`;
 writeFileSync(folder+file+'.svg',data);
}
// A tiny coffee-drinking mascot from my old avatar.
const shades=[
'       oooooo       ',
'     ooaaaabbo      ',
'    oaaaabbbbbo     ',
'   oaabbbbbbbbbo    ',
'   obbbbbbbbbbbbo   ',
'  oooooooooooooooo  ',
' oaoowwooooowwoooo  ',
'obboowoooooowoooooo ',
'obcoooooocoooooocbo ',
' ooooccocccocccooo  ',
'   obccccccccccbo   ',
'   obcccoccocccbo   ',
'    occccccccccoo   ',
'    obccooooocbo    ',
'   oabbbbbbbbbboo   ',
'  oabbccccccccbboo  ',
'  obbccccccccccboo  ',
' oabbccccccccccbbbo ',
' obboobbbbbbbboobbo ',
'  oo            oo  '];
function pixel(rows,palette){
 return rows.map((row,y)=>Array.from(row).map((key,x)=>palette[key]?rect(x,y,1,1,palette[key]):'').join('')).join('');
}
const monkey=pixel(shades,{o:'#060910',a:'#f6a25f',b:'#ab582e',c:'#f3c891',w:'#a5e6ff'});
const cup=path('M-3 12h5v1h-5z M-2 13h3v5h-3z M0 9h1v3H0z',light)+rect(-2,14,3,3,'#cc8e57');
const laptop=path('M6 12h15l-2 7H6z','#485571')+rect(3,19,17,1,'#97abc4')+rect(12,15,2,2,mint);
const corners='M25 88v-22h22 M241 88v-22h-22 M25 306v22h22 M241 306v22h-22';
const rows=[
 ['focus','Data science · Analytics · Data engineering'],
 ['build','ML services · Web &amp; mobile apps'],
 ['prev','RUTUBE · 2 years in video ML'],
 ['home','Saint Petersburg · English / Russian'],
];
const hero=rect(0,0,960,358,ink)+rect(0,0,960,42,'#1a2230')+
 [gold,'#fa8590',mint].map((c,i)=>dot(26+i*20,21,5.5,c)).join('')+
 label(480,27,16,'danya@spb  ~  whoami',dim,400,mono,'middle')+
 dot(925,21,5,mint,'class="pulse"')+
 `<image x="33" y="74" width="200" height="246" preserveAspectRatio="xMidYMid meet" xlink:href="data:image/jpeg;base64,${portrait}"/>`+
 path(corners,mint,2)+
 label(275,116,51,'Daniil Chepko',light,700,sans,'start','letter-spacing="-1.5"')+
 label(277,154,24,'ML Engineer',mint,700,mono)+label(458,154,21,'/  Python + Go',dim)+
 group('translate(837 72) scale(4.25)','<g class="float">'+monkey+cup+laptop+'</g>')+
 rect(278,180,650,1,'#2b3746')+
 rows.map(([k,v],i)=>label(278,214+i*34,19,k,gold)+label(370,214+i*34,19,v)).join('')+
 rect(382+rows.at(-1)[1].length*11.45,300,10,19,mint,0,'class="blink"');
save('profile-en',960,358,'Daniil Chepko · ML Engineer · Saint Petersburg',hero);
const mini=rect(0,0,540,297,ink)+rect(0,0,540,39,'#1a2230')+
 [gold,'#fa8590',mint].map((c,i)=>dot(22+i*18,20,5,c)).join('')+
 label(272,26,18,'danya@spb  ~  whoami',dim,400,mono,'middle')+
 `<image x="19" y="63" width="168" height="210" xlink:href="data:image/jpeg;base64,${portrait}"/>`+
 label(207,93,35,'Daniil Chepko',light,700,sans,'start','letter-spacing="-1"')+
 label(208,128,21,'ML Engineer',mint,700)+
 label(208,158,18,'Data science · Analytics',light,400)+
 label(208,187,18,'Data engineering',dim)+
 label(208,222,19,'ex-RUTUBE',gold)+
 label(208,258,18,'English / Russian',light)+
 rect(401,243,9,17,mint,0,'class="blink"')+
 group('translate(443 204) scale(3.1)','<g class="float">'+monkey+cup+laptop+'</g>');
save('profile-mini-en',540,297,'Daniil Chepko · ML Engineer · ex-RUTUBE',mini);
// Project illustrations are drawn in a 140 x 140 local coordinate system.
const stars=(c)=>many(18,i=>dot((i*71+13)%137,(i**2*11+19)%137,i%4===0?1.7:.9,c,i%2?'opacity=".45"':'class="pulse"'));
const pipe=(d,c)=>path(d,'#253943',13)+path(d,c,2.5,'stroke-dasharray="12 10" class="stream"');
const vena=stars(sky)+
 many(8,i=>{const h=[17,34,29,56,39,15,46,20][i];return rect(4+i*16,74-h,15,h,'#253b50')+many(Math.floor(h/8),j=>rect(7+i*16,68-8*j,3,3,(i+j)%3?sky:'#49637a')+rect(13+i*16,68-8*j,3,3,(i+j)%2?'#49637a':gold))})+
 rect(0,74,140,3,sky)+pipe('M1 92H81Q90 92 90 101V115Q90 124 100 124H139',sky)+
 pipe('M1 121H50Q59 121 59 112V100Q59 92 68 92H139',mint)+
 dot(59,92,9,ink)+dot(59,92,6,gold)+dot(59,92,15,'none','stroke="#ffbd76" stroke-width="2" class="pulse"');
const panel=rect(-21,-10,42,20,'#2e678e',2,'stroke="#93e5ff" stroke-width="1.5"')+
 path('M-11 -10v20M0 -10v20M11 -10v20M-21 0h42','#7bbddc',1);
const satellite=rect(-42,-2,84,4,light)+group('translate(-39 0)',panel)+group('translate(39 0)',panel)+rect(-13,-16,26,32,gold,4)+rect(-13,-10,26,10,'#ffe0a9')+
 path('M-11 19h22l-6 7H-5Z',light)+rect(-2,26,4,6,sky);
const littora=stars(mint)+path('M78 61L23 115L101 127Z','url(#scan)')+
 many(4,i=>path(`M0 ${97+i*12} q12 -9 24 0t24 0t24 0t24 0t24 0t24 0`,['#2e6871','#3d9392','#4dbaad',mint][i],3))+
 group('translate(79 48) rotate(19)','<g class="float">'+satellite+'</g>')+
 dot(51,109,4,gold)+dot(51,109,11,'none','class="pulse" stroke="#ffc37b" stroke-width="2"');
const fir=(x,y,s,c)=>group(`translate(${x} ${y}) scale(${s})`,rect(-2,-11,4,12,c)+path('M0-52L-12-31H-7L-16-19H-9L-19-7H19L9-19H16L7-31H12Z',c));
const kroma=dot(94,40,26,'#ffb06b')+path('M0 78L47 21L88 66L111 51L140 88V130H0Z','#414055')+
 path('M26 47L47 21L69 46L51 38L44 45L39 39Z','#edd9ba')+
 many(7,i=>fir(6+21*i,113-i%2*12,.7+(i%3)*.41,'#586054'))+
 many(5,i=>fir(7+32*i,135,1.1+(i%3)*.29,'#233e3b'))+
 group('translate(67 130)','<g class="float">'+path('M0 0C-33 0-30-27-20-42Q-20-30-13-29Q-4-38-6-62Q12-53 13-30Q19-33 19-40C35-15 20 0 0 0','#fa7047')+path('M-2 0Q-22-4-9-28Q-7-19-4-19Q3-24 3-36Q24-3-2 0','#ffcf70')+'</g>')+
 many(5,i=>dot(50+i*8,46+(i*11)%23,2,gold,'class="pulse"'));
const ellipse=(rx,ry,c)=>`<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="1.6"/>`;
const lilac='#c0aaff';
const nord=stars(lilac)+group('translate(70 70)',dot(0,0,43,'#322f54','stroke="#c0aaff" stroke-width="2"')+
 group('rotate(22)',ellipse(20,43,'#7967a9')+ellipse(43,13,'#7967a9')+ellipse(35,43,'#7967a9')+path('M0-43V43M-43 0H43','#7967a9',1))+
 '<g class="orbit">'+ellipse(67,23,lilac)+dot(67,0,5,light)+dot(-67,0,5,lilac)+'</g>'+
 '<g class="orbit" style="animation-direction:reverse;animation-duration:12s">'+group('rotate(70)',ellipse(63,29,'#88c7ff')+dot(-63,0,5,sky)+dot(0,-29,4,light))+'</g>');
function card(key,title,sub,stat,award,color,bg,art){
 const body=rect(0,0,480,196,'url(#wash)')+
 label(22,39,16,award,color,700)+
 label(21,91,40,title,light,700,sans)+
 label(22,126,20,sub,'#edeff5',400,sans)+
 label(22,168,17,stat,color,700)+
 group('translate(325 29) scale(.94)',art);
 save(key,480,196,title+' · '+sub+' · '+stat,body,grad('wash','#101620',bg,1,0)+grad('scan','#357379','#79f9ce'));
}
card('vena','Vena','Tunnel incident forecasts','313.5M sensor events','3RD / MOSCOW LDT 2026',sky,'#102536',vena);
card('littora','Littora','Marine litter detection','F1 0.91 · 72h drift','2ND / COSMOHACK 2026',mint,'#102d2e',littora);
card('kroma','KROMA','Wildfire mapping','F1 0.96 · 27.5M pixels','EARTH OBSERVATION',gold,'#362326',kroma);
card('nord48','NORD-48','Satellite network simulator','1,128 failure pairs','ORBITAL NETWORKS',lilac,'#251e41',nord);

// A silent record sleeve. The bars are decorative, independent of the track.
const rose='#ff8aba';
const record=dot(0,0,82,'#070914','stroke="#f198b5" stroke-width="1.5"')+
 many(15,i=>dot(0,0,33+3*i,'none',`stroke="${i%3===0?'#4c3b5b':'#242333'}" stroke-width="1"`))+
 '<g class="spin">'+
 many(2,i=>group('rotate('+(180*i+14)+')',path('M-17 -78A80 80 0 0 1 23-76L9-30A31 31 0 0 0-8-30Z','#a599d4',0,'opacity=".22"')+path('M32 -72L40-68L16-27L13-29Z','#f9c6ff',0,'opacity=".22"')))+
 dot(0,0,30,'url(#disc)')+path('M-26 -6H26M-26 -2H26M-25 2H25','#902e65',1.5)+
 label(0,17,10,'VI',ink,700,sans,'middle')+dot(0,-19,4,'#fff9ac')+'</g>'+dot(0,0,5,ink)+dot(0,0,2,light);
function palm(x,y,scale,angle){
 const shadow='#0c0e23';
 const leaves=many(7,i=>group('rotate('+[-25,22,64,118,174,213,265][i]+') scale('+(i%3===0?1:.78)+')',
 path('M0 0Q25-39 68-5Q48-12 41-7L40-14L37-7L29-6L30-13L25-5L18-4L19-10L14-4Z',shadow)));
 return group(`translate(${x} ${y}) scale(${scale}) rotate(${angle})`,path('M-4-2Q8 62-16 148H0Q16 58 4-2Z',shadow)+leaves);
}
const sun=dot(812,90,63,'url(#sun)')+many(7,i=>rect(742,86+9*i,139,1.5+i*.77,'#a44976'));
const city=many(24,i=>{
 const h=10+(i**3*13)%56;
 const x=555+i*18, y=158-h;
 return rect(x,y,19,h,'#24183f')+rect(x+3,y-4,10,4,'#24183f')+
 many(Math.floor((h-2)/7),j=>rect(x+3,y+j*7+2,3,2,(i+j)%2?'#fa909c':'#69518d')+rect(x+10,y+j*7+2,4,2,'#69518d'));
});
const water=rect(538,156,422,44,'#322048')+
 many(100,i=>rect(587+(i*89)%380,157+i*7%39,i*17%33+3,1.6,i%3===0?'#ff9494':'#81559a',0,i%4?'opacity=".66"':'class="pulse"'));
const equalizer=many(58,i=>{
 const size=6+Math.floor(27*Math.sin(i*.23)**2*(.6+.4*Math.cos(i*.97)));
 return rect(225+6.35*i,146-size/2,3.9,size,i<35?rose:'#806895',2,
 `style="transform-origin:0 146px;animation:sound ${.56+(i%7)*.09}s ease-in-out -${i*.17}s infinite"`);
});
const sleeve=rect(0,0,960,196,'url(#sky)')+sun+city+water+
 palm(699,89,.85,-14)+palm(923,46,1.28,9)+palm(861,111,.66,-20)+
 rect(0,0,960,196,'url(#shade)')+group('translate(110 98)',record)+
 label(225,44,16,'ON REPEAT',rose,700,mono,'start','letter-spacing="2.6"')+
 label(223,83,29,'flow in a hurricane (GTA VI)',light,700,sans)+
 label(225,115,20,'VIZIOFF','#ffc9de',600,mono)+equalizer;
save('on-repeat',960,196,'On repeat · flow in a hurricane (GTA VI) · VIZIOFF',sleeve,
 grad('sky','#37255f','#ff7b83')+grad('disc','#ffda82','#fb5ba1')+grad('sun','#fff4af','#fd528c')+
 '<linearGradient id="shade"><stop stop-color="#141121"/><stop offset=".54" stop-color="#1c122b"/><stop offset=".79" stop-color="#22162e" stop-opacity="0"/></linearGradient>');

// Compact record sleeve for narrow profile columns.
const miniSleeve=rect(0,0,600,210,'url(#sky)')+
 group('translate(-225 15)',sun+city+water+palm(798,63,1,9))+
 rect(0,0,600,210,'url(#shade)')+
 group('translate(100 105)',record)+label(203,51,19,'ON REPEAT',rose,700)+
 label(202,93,29,'flow in a hurricane',light,700,sans)+
 label(203,129,21,'VIZIOFF · GTA VI','#ffcee8',600)+
 group('translate(39 53) scale(.73)',equalizer);
save('record-small',600,210,'VIZIOFF · flow in a hurricane (GTA VI)',miniSleeve,
 grad('sky','#37255f','#ff7b83')+grad('disc','#ffda82','#fb5ba1')+grad('sun','#fff4af','#fd528c')+
 '<linearGradient id="shade"><stop stop-color="#141121"/><stop offset=".61" stop-color="#1c122b"/><stop offset=".94" stop-color="#22162e" stop-opacity="0"/></linearGradient>');

// Two more competition entries, linked to short write-ups.
const rail=stars(sky)+dot(106,31,19,'#f2ba8e')+
 path('M0 83L33 34L59 64L85 42L136 90V110H0Z','#22445c')+
 path('M0 107H139M0 114H139','#808ea8',2)+
 path('M0 124H140M0 130H140','#528ac3',2,'class="stream" stroke-dasharray="7 15"')+
 group('translate(1 44)',rect(4,21,63,36,'#6c9deb',4)+path('M69 21H100Q112 21 131 49Q137 57 125 57H69Z','#cceeff')+
 path('M87 25H102Q109 25 119 39H87Z','#28517a')+rect(4,46,124,5,'#ff886d')+
 many(4,i=>rect(11+i*14,27,10,12,'#19304c',2))+
 many(4,i=>dot(16+i*30,57,5,'#0d121a','stroke="#7991ab" stroke-width="2"'))+
 dot(128,49,3,'#fff3c1','class="pulse"'));
const audio=stars(lilac)+path('M9 83V63a60 60 0 0 1 120 0V83',lilac,6)+
 rect(1,66,21,47,'#b599ff',8)+rect(116,66,21,47,'#b599ff',8)+
 many(13,i=>{const h=[10,24,43,24,14,35,69,29,11,26,44,21,8][i];
 return rect(30+i*6,82-h/2,4,h,i===6?'#ffbeac':'#87e5e1',2,
 `style="transform-origin:0 82px;animation:sound ${.8+(i%5)*.16}s ease-in-out -${i*.19}s infinite"`);})+
 path('M126 113Q126 131 107 131H86',lilac,3)+rect(70,126,23,9,lilac,4);
card('tutu','TuTuMCP','Group travel planner','5 services · 154 tests','TUTU / AI AGENTS',sky,'#142843',rail);
card('voices','Voice search','Speaker retrieval','11,053 voices','KRYPTONITE DATATHON',lilac,'#2b1e46',audio);
function contact(id,name,color,icon){
 const body=rect(0,0,210,58,'#141c28')+group('translate(15 13)',icon)+label(58,37,23,name,color,700,sans)+
 path('M176 36l15-15m-12 0h12v12',color,2.4);
 save('link-'+id,210,58,name,body);
}
contact('telegram','Telegram',sky,path('M1 16L31 3L25 30L15 22L10 26L11 19L25 9L8 17Z',sky));
contact('linkedin','LinkedIn','#9bbdff',rect(1,1,30,30,'#9bbdff',4)+label(5,25,24,'in',ink,700,sans));
contact('email','Email',mint,rect(1,5,30,22,mint,4)+path('M2 7L16 18L30 7',ink,2.3));
contact('gitlab','GitLab',gold,path('M0 16L5 2L10 13H22L27 2L32 16L16 30Z','#ff9560')+path('M10 13H22L16 30Z','#fc6441'));
contact('x','Follow',light,path('M1 2H10L18 13L27 2H31L20 15L32 31H23L14 19L4 31H0L12 17Z M7 5L25 28H26L9 5Z',light));
