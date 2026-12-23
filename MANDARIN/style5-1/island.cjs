const fs=require('fs')
const svg=(cls,v,body)=>'<svg class="'+cls+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+v+'">'+body+'</svg>'
const logo=svg('brandMark','48 48',`<circle cx="24" cy="24" r="23" fill="#23425f"/><circle cx="12" cy="12" r="5" fill="#e26049"/><path fill="#fff" d="M31 4l3 2 4 1-3 4-1 7-4 8-3 4-3 7-1 6-3-4-5-3-3-6 1-5 4-5 3-5 5-4 2-4z"/><path fill="#3e6a5c" d="M15 29l10-13 1 7 6-6-9 15-1-8z"/><path d="M29 34q4-3 7-1t6 0M28 39q3-3 6-2t5 0M6 24v4m4-7v10" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`)
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const art=svg('sceneArt','1440 360',`<defs><linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#b5382b"/><stop offset="1" stop-color="#dc8870"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#c9e1dd"/><stop offset="1" stop-color="#edf5f2"/></linearGradient></defs>
<g fill="none" stroke="#3e6a5c" opacity=".16">${repeat(4,i=>'<circle cx="651" cy="165" r="'+(96+i*19)+'"/>')}</g>
<circle cx="651" cy="165" r="76" fill="url(#sunset)"/>
<path fill="#d4e4df" d="M0 119L97 155L178 136L232 166L305 146L377 184L464 124L492 135L554 107L617 167L677 196L755 139L811 166L969 61L1140 132L1298 92L1440 130V265H0Z"/>
<path fill="#9dbfb5" d="M0 165L118 184L200 152L333 210L385 198L462 155L501 176L520 162L646 227L721 197L784 158L851 179L979 105L1200 197L1440 65V260H0Z"/>
<path fill="#568678" d="M0 130L58 154L124 207L206 190L315 231L412 202L471 215L526 204L620 247L779 216L900 136L1000 202L1120 179L1200 220L1440 136V269H0Z"/>
<path fill="#28594f" d="M0 187Q58 181 142 219L245 241L341 225L455 252H745L902 205L1161 249L1325 211L1440 159V267H0Z"/>
<path fill="url(#sea)" d="M0 251H1440V360H0Z"/>
<g class="isleSea" fill="none" stroke="#fff" stroke-width="2">${repeat(9,i=>'<path d="M0 '+(255+i*12)+'q180 -8 360 0t360 0t360 0t360 0"/>')}</g>
<g stroke="#fff" stroke-width="3" stroke-linecap="round">${repeat(10,i=>'<path d="M'+(608+i*3+10*Math.sin(i))+' '+(256+i*8)+'h'+(85-i*5)+'"/>')}</g>
<g class="isleBirds" fill="none" stroke="#23425f" stroke-linecap="round" stroke-width="2.4"><path d="M759 93q9-2 15 6 5-12 18-13"/><path d="M801 68q8-2 12 5 4-9 15-10"/><path d="M730 72q5-2 9 3 4-7 10-7"/></g>
<path class="isleBoat" fill="#23425f" d="M524 283h75l-12 9h-51ZM559 277v-61q-29 32-28 61ZM564 277v-42l18 42Z"/>
<style>
@media(prefers-reduced-motion:no-preference){
.isleBirds{animation:glide6 13s ease-in-out infinite alternate}
.isleBirds path{transform-box:fill-box;transform-origin:50% 92%;animation:wing6 1.8s ease-in-out infinite alternate}
.isleBirds path:nth-child(2){animation-delay:-.7s}
.isleBirds path:nth-child(3){animation-delay:-1.2s}
.isleBoat{transform-origin:561px 286px;animation:sail6 5.6s ease-in-out infinite}
.isleSea{animation:ripple6 5s ease-in-out infinite alternate}
}
@keyframes glide6{0%{transform:translate(-52px,7px)}50%{transform:translate(0,-13px)}100%{transform:translate(55px,2px)}}
@keyframes wing6{to{transform:scaleY(.42)}}
@keyframes sail6{0%,100%{transform:translateY(1px) rotate(-2deg)}30%{transform:translateY(-3px) rotate(.8deg)}60%{transform:translateY(1px) rotate(2deg)}82%{transform:translateY(-1px)}}
@keyframes ripple6{to{transform:translateY(3px);opacity:.63}}
</style>`)
const css=`
.v6 .hero a[href$="/how-to-learn"]{display:inline-flex;align-items:center;gap:.35rem;text-decoration:none!important}
.v6 .hero .learnLabel{font-weight:500}
.v6 .hero a:hover>.learnLabel{text-decoration:underline;text-underline-offset:.22em}
.v6 .hero .helpIcon{width:1.1em;height:1.1em;flex:none}
.v6 .card>div:first-child:after{content:none}
.v6 .wordDate{display:inline-flex;align-items:center;gap:.38rem;font:500 .875rem/1.5 var(--font-body);color:#3e5e4e}
.v6 header{background:var(--color-surface,#fff)}
.v6 #main-content{height:auto;min-height:0;scroll-margin-top:0}
.v6 .hero{padding-block:clamp(2rem,4vw,4rem) max(12vw,calc(25vw - 13rem))}
.v6 .hero>div:first-child{padding-bottom:6vw}
.v6 .hero .sceneArt{opacity:1}
.v6 .hero h1{font:900 clamp(2.25rem,4vw,3rem)/1.25 var(--font-heading);letter-spacing:0}
.v6 .hero h1+p{font:400 1.125rem/1.75 var(--font-body);color:#55585e}
.v6 .hero a:first-child{font:500 1.125rem/1.5 var(--font-body)}
.v6 .card{box-shadow:0 0 0 5px rgba(255,255,255,.72),0 12px 36px #10243a12;padding:1.25rem 1.5rem;gap:.75rem}
.v6 .card>div:first-child span{font:500 .75rem/1.5 var(--font-body)}
.v6 .card>div:nth-child(2){padding-top:2.75rem}
.v6 .card .landing-grid-9>span:first-child{font:400 1.875rem/1.25 var(--font-body);color:#55585e;top:-2.75rem}
.v6 .card .font-teaching{font:400 7.5rem/1 var(--font-teaching)}
.v6 .card>button:before,.v6 .card>button:after{content:"";width:25px;height:20px;background:repeating-linear-gradient(90deg,#3e6a5c 0 2px,transparent 2px 5px);clip-path:polygon(0 40%,25% 20%,45% 0,70% 35%,100% 20%,100% 80%,70% 65%,45% 100%,25% 80%,0 60%)}
.v6 .card>button svg{display:none}
.v6 #faq h2{font:700 1.875rem/1.25 var(--font-heading)}
.v6 #faq summary{font:500 1rem/1.5 var(--font-body)}
.v6 #faq p{font:400 .9375rem/1.75 var(--font-body);color:#55585e}
.v6 #faq summary:hover,.v6 #faq summary:hover .q,.v6 #faq summary:hover:after{color:#b5382b;text-decoration:none!important}
@media(max-width:950px){.v6 .hero{padding-bottom:21.5vw}.v6 .hero>div:first-child{padding-bottom:0}}
@media(max-width:359px){.v6 .hero{padding-inline:1rem}.v6 .hero h1{font-size:2.25rem}.v6 .card>div:first-child span{left:.6rem}}
`
module.exports=(html,dir)=>{
fs.writeFileSync(dir+'logo.svg',logo);fs.writeFileSync(dir+'hero.svg',art)
return html.replace(/card\.firstElementChild\.dataset\.date=.*?\n/,`const stamp=document.createElement('time')
stamp.className='wordDate'
stamp.dateTime=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
stamp.innerHTML='<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="16" height="14" rx="2"/><path d="M6 2v4m8-4v4M2 9h16M6 13h2"/></svg>'
stamp.append(en?d.toLocaleDateString('en-US',{month:'short',day:'numeric'}):(d.getMonth()+1)+' 月 '+d.getDate()+' 日')
card.firstElementChild.append(stamp)
`).replace(/(<a [^>]*\/how-to-learn">)(如何學習|How to learn)<span[^>]*>.*?<\/span>/g,'$1<b class="learnLabel">$2</b><svg class="helpIcon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="10" r="8.5"/><path d="M7.5 7.5a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1-1.5 2M10 14v.1"/></svg>').replace(/<svg class="brandMark".*?<\/svg>/gs,logo).replace(/<svg class="sceneArt".*?<\/svg>/gs,art).replace('#main-content{scroll-margin-top:100vh}','#main-content{scroll-margin-top:0}').replace(/<style id="island">.*?<\/style>/s,'').replace('</head>','<style id="island">'+css+'</style></head>')
}
