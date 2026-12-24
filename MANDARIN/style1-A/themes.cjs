const names=['語言地球','世界對話','文字漫遊','世界臺灣','遇見臺灣','島嶼之聲']
const titles=['Language Globe','Global Dialogue','Mandarin Orbit','Taiwan to the World','Hello Taiwan','Island of Mandarin']
const B='#23425f',D='#10243a',R='#b5382b',G='#3e6a5c',M='#1f6b63',P='#edf1f5',W='#fff',Y='#efb36f',T='#86b7aa',L='#c5dce7',K='#f6d4b3'
const n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('')
const p=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>',l=(d,c=B,w=2,dash='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>'
const o=(x,y,r,c,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const a=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const g=(t,z)=>'<g transform="'+t+'">'+z+'</g>',at=(x,y,z,k=1)=>g('translate('+x+' '+y+') scale('+k+')',z)
const e=(x,y,u,v,c,w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const txt=(x,y,s,c,size)=>'<text x="'+x+'" y="'+y+'" font-family="notoSansTC,Arial,sans-serif" font-weight="500" text-anchor="middle" font-size="'+size+'" fill="'+c+'">'+s+'</text>'
const island='M28 1Q34 3 31 11L26 31Q23 37 20 45L16 59Q14 65 11 58L4 49Q-2 40 4 31L14 13L19 9Z'
const logos=[
o(24,24,21,'none',B,3)+e(24,24,10,21,B,2)+a(7,15,34,18,W)+l('M11 17H37V30H11ZM24 9V39',B,3.5)+o(40,9,5,R),
a(2,5,30,27,M,9)+p('M7 27v12l13-12',M)+a(17,17,29,24,Y,8)+p('M41 37v9l-10-9',Y)+a(17,17,15,15,D,4)+a(21,21,7,7,W,1),
g('rotate(-36 24 24)',e(24,24,25,10,B,2.4))+l('M13 18H35M18 11V22M30 11V22M14 27H34M24 23V39M12 33H36',B,3)+o(39,10,4,R),
o(23,21,19,B)+p('M8 32L6 46L24 38',B)+at(13,5,p(island,W),.54)+o(39,8,5,R)+l('M25 26Q41 28 46 15',T,2),
p('M2 18L24 4L46 18L42 22L24 12L6 22Z',R)+p('M4 22Q14 20 22 26V44Q13 38 4 39ZM26 26Q33 20 44 22V39Q33 38 26 44Z',G)+l('M15 20H33M24 17V30',R,2.6),
o(31,13,9,R)+p('M2 32L20 6L26 23L41 16L46 32Q31 22 21 30L18 20Z',G)+l('M4 37Q17 31 26 36T44 35M9 43Q17 39 26 42T39 42',B,2.5)]
const bubble=(x,y,w,s,c,fg=W)=>at(x,y,a(0,0,w,52,c,22)+p('M18 46L13 64L39 48',c)+txt(w/2,34,s,fg,21))
// Project evenly spaced meridians onto the visible hemisphere.
const meridian=x=>'M0 -184 C'+(x*.552285).toFixed(2)+' -184 '+x+' -101.62 '+x+' 0 S'+(x*.552285).toFixed(2)+' 184 0 184'
const longitude=t=>Math.round(-184*Math.cos(Math.PI*t)*100)/100
const meridians=n(9,i=>'<path class="globeLine" style="animation-delay:-'+(2*i+1)+'s" d="'+meridian(longitude((i+.5)/9))+'" fill="none" stroke="#89aebf" stroke-width="1.4"/>')
const globeMotion='<style>@media (prefers-reduced-motion:no-preference){.globeLine{animation:globeTurn 18s linear infinite}.globeDot{animation:globeOrbit 26s linear infinite}}'+
  '@keyframes globeTurn{'+n(21,i=>i*5+'%{d:path("'+meridian(longitude(i/20))+'")}')+'}'+
  '@keyframes globeOrbit{'+n(101,i=>i+'%{transform:translate('+(285*Math.cos(i*Math.PI/50)).toFixed(2)+'px,'+(76*Math.sin(i*Math.PI/50)).toFixed(2)+'px)}')+'}</style>'
const satellite=(r,color,delay)=>'<g class="globeDot" style="animation-delay:-'+delay+'s" transform="translate('+(285*Math.cos(delay*Math.PI/13))+' '+(76*Math.sin(delay*Math.PI/13))+')">'+o(0,0,r,color)+'</g>'
const greeting=(i,x,y,...args)=>at(x,y,
  '<g class="greetingFloat" style="--period:'+ [5.6,6.4,5][i] +'s;--phase:'+(-i*1.7)+'s">'+
  '<g class="greetingPulse" style="animation-delay:'+i*3+'s">'+bubble(0,0,...args)+'</g></g>')
const greetingMotion=`<style>
@media (prefers-reduced-motion:no-preference){
  .greetingFloat{animation:greetingFloat var(--period) ease-in-out var(--phase) infinite}
  .greetingPulse{transform-box:fill-box;transform-origin:center;animation:greetingPulse 9s ease-in-out infinite}
}
@keyframes greetingFloat{0%,100%{transform:translateY(6px)}50%{transform:translateY(-6px)}}
@keyframes greetingPulse{0%,22%,100%{transform:scale(1)}10%{transform:scale(1.08)}}
</style>`
// In orbit coordinates the upper arc passes behind the sphere.
// Clip the track and its moving dots together at the sphere's silhouette.
const globeRing=g('rotate(-22)',
  '<defs><clipPath id="globeOrbitVisible"><path d="M-300 -100H300V100H-300Z M-185 0A185 185 0 0 1 185 0Z" clip-rule="evenodd"/></clipPath></defs>'+
  '<g clip-path="url(#globeOrbitVisible)">'+e(0,0,285,76,B,1.6)+satellite(7,R,11.2)+satellite(9,B,24.2)+'</g>')
const globe=globeMotion+greetingMotion+at(315,213,o(0,0,184,'#e7f1f6',B,2)+g('rotate(-17)',meridians+l('M-184 0H184M-167-76Q0-31 167-76M-167 76Q0 31 167 76M-121-138Q0-104 121-138M-121 138Q0 104 121 138','#89aebf',1.4))+globeRing+o(-86,-95,7,R,W,3)+o(119,63,8,M,W,3))+greeting(0,55,52,116,'Hello',B)+greeting(1,414,26,100,'你好',R)+greeting(2,30,262,132,'Xin chào',W,B)+o(527,212,5,R)+o(207,20,4,M)
const face=(skin,hair,shirt,type)=> (type===1?n(8,i=>o(67+53*Math.cos(i*.6+2.5),69+54*Math.sin(i*.6+2.5),29,hair)):a(7,4,120,157,hair,57))+p('M-24 246V208Q-18 143 66 143Q147 143 156 211V246',shirt)+a(46,104,40,68,skin,18)+a(21,31,92,109,skin,46)+o(23,92,11,skin)+o(112,92,11,skin)+(type===1?n(5,i=>o(26+i*20,36+Math.sin(i*2)*6,19,hair)):p('M15 82Q-1-7 70 1Q135 4 120 79Q94 60 82 37Q61 71 15 82',hair))+o(49,85,3,D)+o(89,85,3,D)+l('M61 110Q70 119 80 107',D,2.5)+(type===2?e(48,86,17,15,D,2)+e(90,86,17,15,D,2)+l('M65 86H73',D,2):'')+l('M29 159Q66 213 103 159',W,3)
const people=o(298,214,204,'#e1efe9')+at(86,131,face('#b97048',D,M,1),.88)+at(383,131,face('#f0b990','#954e32',Y,2),.88)+at(225,94,face(K,D,'#426a86',0),1.03)+bubble(35,40,116,'Hello',Y,D)+bubble(201,10,124,'你好！',M)+bubble(412,39,130,'Halo!',B)+l('M28 348H560',M,2)
const orbit=at(300,260,n(3,i=>g('rotate('+[-28,34,85][i]+')',e(0,0,248-i*10,158+i*14,['#90adc7','#b7cbdf','#d8dfe6'][i],1.4)))+o(0,0,201,'none','#b7cbdf',1)+o(-181,-90,7,R)+o(201,-5,5,B)+o(56,-195,6,R)+o(-225,105,4,B))+[[80,176,'語'],[465,93,'yǔ'],[511,331,'ㄩˇ'],[111,389,'文'],[145,65,'wén'],[467,425,'華']].map(([x,y,s])=>o(x,y,26,W,'#d8dfe6')+txt(x,y+7,s,B,19)).join('')
const land='M20 90L68 49L128 46L145 67L191 48L224 73L177 120L150 128L122 154L136 185L104 160L76 106L42 115ZM179 32L241 14L235 54L201 68ZM139 177L195 188L230 217L198 269L168 316L155 246L131 217ZM248 132L280 115L326 126L360 181L332 211L308 266L274 217L271 182L241 172ZM247 107L298 58L320 73L368 41L433 43L466 30L572 64L533 92L490 95L463 144L431 141L451 188L414 152L398 184L375 139L339 146L313 112L273 110ZM456 229L501 209L531 254L491 275L449 260ZM436 197L495 199L521 214L452 210ZM544 270L560 256L554 287Z'
const map='<defs><pattern id="land" width="6" height="6" patternUnits="userSpaceOnUse">'+o(3,3,2,'#99bdc3')+'</pattern></defs>'+p(land,'url(#land)')+[[101,105],[185,221],[293,94],[324,179],[505,249]].map(([x,y])=>l('M469 153Q'+((469+x)/2)+' '+(Math.min(153,y)-118)+' '+x+' '+y,B,1.5,'4 6')+o(x,y,5,B)).join('')+o(469,153,29,W,R,1.5)+at(456,129,p(island,R),.78)+txt(469,204,'TAIWAN',B,14)
const tower=at(821,10,l('M40 0V58',B,3)+a(31,34,18,30,M)+n(8,j=>at(0,54+j*25,p('M12 0H68L62 24H18Z',j%2?M:G)+l('M16 6H64M18 12H62M20 18H60',T,1)))+p('M14 254H66L80 333H0Z',M))
const house=(c,h)=>a(0,0,115,h,c)+p('M-6 0L57-27L122 0Z',R)+n(3,j=>a(10+j*35,14,24,35,B,3)+l('M22 14V49',W,1))+a(9,61,97,h-61,D)+n(9,j=>a(j*13,59,13,18,j%2?W:R,3))
const city=o(1020,158,95,'#efb36f')+p('M0 281L129 205L215 247L401 174L577 233L679 151L805 233L971 191L1040 231L1223 137L1440 215V370H0Z','#c4dad0')+n(17,j=>a(50+j*86,260-j%4*13,68,85,'#91b8ae'))+tower+at(102,233,house('#edc995',114))+at(220,201,house('#df9472',146))+at(338,226,house('#f4dbb4',121))+at(1080,224,house('#f4dbb4',123))+at(1196,195,house('#edc995',152))+a(0,345,1440,25,B)+n(3,j=>at([45,532,1350][j],234,a(0,0,8,111,B)+o(4,10,42,G)+o(-20,35,31,M)))+at(645,267,a(0,0,381,78,'#fff9ef',20)+a(0,48,381,20,R)+n(12,j=>a(12+j*30,10,22,30,B,5))+n(4,j=>o(43+95*j,77,12,D)))+l('M0 364H1440',W,2)+at(930,172,l('M50 48L75 0',B,9)+p('M0 36H102L88 166H15Z','#dca574')+n(11,j=>o(22+j%5*14,152-Math.floor(j/5)*15,6,D))+a(-5,29,112,12,M,5),1.03)
const ocean=o(412,116,66,R)+n(14,i=>e(430,158,400+i*39,92+i*5,'#c8d9da',.75))+p('M0 196L121 149L165 155L284 92L413 166L538 124L645 171L758 127L902 138L1082 58L1220 101L1345 35L1440 92V260H0Z','#bfd4ce')+p('M0 98L87 122L217 212L381 174L480 205L650 141L799 204L967 165L1048 200L1277 118L1440 128V261H0Z','#82aaa0')+p('M0 124Q98 135 222 239L333 228L461 249L612 206L839 253L1011 218L1102 228L1440 94V288H0Z',G)+a(0,252,1440,108,'#eaf1f0')+n(11,i=>l('M0 '+(253+i*10)+'q175 -10 360 0t360 0t360 0t360 0','#9dbec0',1))+p('M607 287H688L673 296H621ZM645 282V206L613 282ZM653 281V228L676 281Z',B)+l('M491 68q9-3 14 5 4-12 18-12M531 48q8-1 10 5 4-9 14-9',B,2)
module.exports={names,titles,logos,draw:[globe,people,orbit,map,city,ocean],size:['600 420','600 356','600 520','600 330','1440 370','1440 360']}


module.exports.logos[2]="<path fill=\"#23425f\" d=\"M3 17Q13 16 22 23V44Q14 38 3 39Z\"/><path fill=\"#008478\" d=\"M26 23Q35 16 45 17V39Q34 38 26 44Z\"/><path fill=\"#008478\" stroke=\"white\" stroke-width=\"2\" d=\"M16 2H33A8 8 0 0 1 33 18H26L19 24V18H16A8 8 0 0 1 16 2Z\"/><path stroke=\"white\" stroke-width=\"3.5\" stroke-linecap=\"round\" d=\"M18 10h0m6 0h0m6 0h0\"/>"

const movingOrbit = module.exports.draw[2].replaceAll('#90adc7','#35aa9b').replaceAll('#b7cbdf','#7bcfc3')
let dotIndex=0, wordIndex=0
const orbitStyle='<style>.sceneArt .traveller{transform-origin:0 0;animation:travel 46s linear infinite}.sceneArt .upright{animation-direction:reverse}@keyframes travel{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.sceneArt .traveller{animation:none}}</style>'
module.exports.draw[2]=orbitStyle+movingOrbit.replace(/<circle cx="[-0-9]+" cy="[-0-9]+" r="[7546]"[^>]*\/>/g,dot=>{
 const [angle,a,b,time,phase]=[[-28,248,158,18,200],[34,238,172,26,0],[85,228,186,35,180],[-28,248,158,18,20]][dotIndex++]
 // Two opposite rotations give (a cos t, b sin t) without scaling the circle.
 const ball=dot.replace(/cx=".*?" cy=".*?"/,'cx="0" cy="0"')
 return '<g transform="rotate('+angle+')"><g transform="rotate('+phase+')"><g class="traveller" style="animation-duration:'+time+'s"><g transform="translate('+((a+b)/2)+' 0) rotate('+(-2*phase)+')"><g class="traveller upright" style="animation-duration:'+(time/2)+'s"><g transform="translate('+((a-b)/2)+' 0)">'+ball+'</g></g></g></g></g></g>'
}).replace(/<circle cx="(\d+)" cy="(\d+)" r="26"[^>]*><text [^>]*>.*?<\/text>/g,(pair,x,y)=>{
 const phase=[190,310,10,130,250,70][wordIndex++]
 return '<g transform="translate(300 260) rotate('+phase+')"><g class="traveller"><g transform="translate(201 0)"><g class="traveller upright"><g transform="rotate('+(-phase)+') translate(-'+x+' -'+y+')">'+pair+'</g></g></g></g></g>'
})

