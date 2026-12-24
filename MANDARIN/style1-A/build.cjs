const fs=require('fs'),raw=fs.readFileSync('../原始檔/首頁改版相關/首頁-線上版.html','utf8')
const css=`
body{overflow-wrap:anywhere}
main *,footer *,header *{min-width:0}
.hero{padding-block:4rem;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:3rem}
.hero h1{line-height:1.32;letter-spacing:.025em;color:var(--color-primary-800)}
.hero h1:before{content:"";display:block;width:2.5rem;height:3px;background:var(--color-accent);margin-bottom:1.5rem}
.hero h1+p{line-height:1.75;text-wrap:pretty}
.hero a:first-child{gap:1.5rem;height:auto;padding: .78rem 1.5rem}
.hero a:first-child:after{content:"→"}
.hero a+a{color:var(--color-primary);font-weight:500}
.hero a+a span{display:none}
.hero>div+div{width:min(100%,420px)}
.card{width:100%;border-radius:16px;box-shadow:0 10px 30px #10243a0a,0 2px 4px #10243a08;gap:1rem}
.card>div:first-child{justify-content:space-between}
.card>div:first-child span{font-size:.9375rem;color:var(--color-primary);border:none;padding:0;gap:.6rem}
.card>div:first-child span:before{content:"";width:7px;height:7px;background:var(--color-accent);border-radius:50%}
.card>div:first-child:after{content:attr(data-date);font-size:.875rem;color:var(--color-text-muted);font-variant-numeric:tabular-nums}
.card>div:nth-child(2){padding:2.75rem 0 0}
.card .landing-grid-9>span:first-child{top:-2.6rem;font-size:1.5rem;color:var(--color-primary)}
.card>button{background:var(--color-primary-subtle);border:0;color:var(--color-primary);height:auto;padding:.65rem}
.card button[aria-pressed]{height:auto;padding:.4rem;border-color:var(--color-primary)}
.card [role=group]{gap:.5rem}
#faq{border-top:1px solid var(--color-border);padding-block:3rem 4.5rem;max-width:820px}
#faq>div{gap:0}
#faq details{background:transparent;border:0;border-bottom:1px solid var(--color-border);border-radius:0;padding:0 .5rem}
#faq summary{display:flex;justify-content:space-between;gap:1rem;align-items:center;list-style:none;color:var(--color-primary-800)}
#faq summary:after{content:"+";font:1.4rem/1 sans-serif;color:var(--color-primary)}
#faq [open] summary:after{content:"−";color:var(--color-accent)}
#faq p{padding-left:0;max-width:94%;line-height:1.75}
summary:hover,a:hover{text-underline-offset:4px;text-decoration:underline}
button:hover{filter:brightness(.94)}
:is(a,button,summary):active{filter:brightness(.8)}
:focus-visible{outline:3px solid var(--color-accent);outline-offset:3px}
header summary,footer summary{border-color:var(--color-text-muted)}
.account{position:relative}.account summary{cursor:pointer;color:var(--color-primary)}
.account div{position:absolute;right:0;background:white;padding:1rem;width:max-content;z-index:5;border:1px solid var(--color-border)}
.account a{display:block;padding:.4rem}
@media(max-width:950px){.hero{grid-template-columns:100%;padding-block:2.5rem;gap:2.25rem}.hero>div:first-child{max-width:30rem;margin:auto}.hero h1{font-size:clamp(1.85rem,8vw,2.25rem)}.hero h1+p{font-size:1rem}.hero a:first-child{gap:.6rem;padding:.65rem 1rem;font-size:1rem}.card{padding:1.125rem}#faq{padding-block:2.5rem}}
@media(max-width:450px){.hero>div:first-child>div{gap:.5rem}footer *,header *,main button,main a{white-space:normal!important;max-width:100%}}
`
function setup(en){
const q=s=>document.querySelector(s),card=q('.card'),grid=q('.landing-grid-9'),sound=q('.card>button'),buttons=card.querySelectorAll('[aria-pressed]')
const d=new Date(),day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
const [word,py,zy,cn,pos,meaning]=[['學','xué','ㄒㄩㄝˊ','動詞','verb','to learn, to study'],['忙','máng','ㄇㄤˊ','狀態動詞','stative verb','busy'],['人','rén','ㄖㄣˊ','名詞','noun','person'],['看','kàn','ㄎㄢˋ','動詞','verb','to watch, to read'],['好','hǎo','ㄏㄠˇ','狀態動詞','stative verb','good'],['說','shuō','ㄕㄨㄛ','動詞','verb','to speak'],['字','zì','ㄗˋ','名詞','noun','character']][day%7]
card.firstElementChild.dataset.date=d.toLocaleDateString(en?'en-US':'zh-TW',{month:'2-digit',day:'2-digit'})
grid.querySelector('.font-teaching span').textContent=word
card.querySelector('p').textContent=(en?pos:cn)+' · '+meaning
function show(i){
buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
grid.firstElementChild.textContent=grid.lastElementChild.textContent=i?py:zy
sound.innerHTML='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>'+(en?'Listen':'聽發音')+' '+(i?py:zy)
}
buttons.forEach((b,i)=>b.onclick=()=>show(i));show(1)
const status=document.createElement('div');status.setAttribute('role','status');card.append(status);status.hidden=true
sound.onclick=()=>{status.hidden=true;function fail(){status.hidden=false;status.textContent=en?'Mandarin voice unavailable.':'目前無法播放華語語音。'}
try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang='zh-TW';u.rate=.8;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()};speechSynthesis.speak(u)}catch{fail()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('header details[open],footer details[open]').forEach(x=>{x.open=false;x.firstElementChild.focus()})})
}
const pages={};let base=raw.replace('<body>','<body class="style05">').replace('</head>','<style>'+css+'</style></head>').replace('<section class="','<section class="hero ').replace('class="flex flex-col bg-surface text-text border-solid','class="card flex flex-col bg-surface text-text border-solid').replace('<details class="rounded-base border border-solid border-border bg-surface px-5.5">','<details open class="rounded-base border border-solid border-border bg-surface px-5.5">').replace('<title>','<title>style05 ｜ 華語好學網 ｜ ')
const url='https://mandarin.rcpet.edu.tw/zh-TW'
for(let mode of ['public','member','en']){
let s=base,en=mode==='en'
if(mode==='member')s=s.replace(/<a [^>]+>登入<\/a>/g,'<details class="account"><summary>我的帳號</summary><div><a href="'+url+'/learn">學習足跡</a><a href="'+url+'/settings">個人設定</a><a href="index.html">登出預覽</a></div></details>').replace('/login">開始學習','/learn">繼續學習')
if(en){
let translations=['Frequently asked questions','Is the platform free?','Yes. The Ministry of Education funds free courses and AI tools for Mandarin learners worldwide.','Can I start as a complete beginner?','Yes. Begin with pronunciation and follow the videos with multilingual subtitles.','Which test do the courses prepare me for?','Courses cover TOCFL levels A1–C1 and include practice questions.','Do I need an app?','No. Learn in your browser and sync progress across devices.','How does social sign-in work?','We never receive your password. Manage linked accounts in Settings.']
s=s.replace('<html lang="zh-TW"','<html lang="en"').replace(/<section id="faq".*?<\/section>/s,x=>x.replace(/>([^<>]*[一-龥][^<>]*)</g,()=> '>'+translations.shift()+'<')).replaceAll('zh-TW/','en/')
for(let [a,b] of Object.entries({'華語智慧學習平台':'Mandarin Learning','課程資訊':'Courses','TOCFL模擬測驗':'TOCFL practice','學習足跡':'My learning','登入':'Sign in','學華語，':'Learn Mandarin.','從第一單元開始。':'Start with Unit 1.','開始學習':'Start learning','如何學習':'How to learn','每日一字':'Daily character','注音':'Zhuyin','拼音':'Pinyin','關於平台':'About','個人設定':'Settings','政策':'Policies','帳號':'Account','平台':'Platform','無障礙聲明':'Accessibility','隱私權政策':'Privacy','服務條款':'Terms','語言':'Language','教育部':'Ministry of Education','國立臺灣師範大學':'National Taiwan Normal University'}))s=s.replaceAll('>'+a+'<','>'+b+'<')
s=s.replace(/用短影片[^<]+/,'Watch short videos and practise one sentence at a time. Your AI learning partner is here to help.').replaceAll('<span>正體中文','<span>English').replaceAll('<span>正中','<span>EN').replaceAll('指導單位：','Supervised by ').replaceAll('執行單位：','Developed by ').replaceAll('無障礙標章','Accessibility')
}
s=s.replace('</body>','<script>('+setup.toString()+')('+en+')</script></body>')
pages[mode]=s
}
const {names,titles}=require('./themes.cjs'),{base:shared,themes}=require('./layouts.cjs')
const notes=['經緯線與多語問候・浮動字卡','人物插畫與對話式問答','漢字軌道與標音練習','臺灣航線與航空明信片','城市街景與生活字卡','山海長卷與直排書頁']
for(let i=0;i<6;i++){
const dir='../style1-'+'ABCDEF'[i]+'/'
for(const [mode,page] of Object.entries(pages)){
let html=page.replace('style05 ｜','style05-'+(i+1)+' '+names[i]+' ｜')
html=require('./brand.cjs')(html,i,mode==='en',dir)
html=require('./panels.cjs')(html,i,mode==='en').replace('</head>','<style>'+shared+themes[i]+'</style></head>')
if(i===0)html=(s=>s.replace(/\.card>div:first-child:after\{content:attr\(data-date\)[^}]*\}/,'').replace(/card\.firstElementChild\.dataset\.date=.*?\n/,''))(html)
if(i===5)html=require('./island.cjs')(html,dir)
fs.writeFileSync(dir+'Huayu-v3-home-'+mode+'.html',html)
if(mode==='public')for(const file of ['index.html','首頁-線上版.html'])fs.writeFileSync(dir+file,html)
}
fs.writeFileSync(dir+'Huayu-v3-home.md','# '+names[i]+'　'+titles[i]+'\n\n'+notes[i]+'。公開版、會員預覽、英文預覽均使用原始首頁的五組問答及內嵌字型。每日一字以七字輪替示範，語音使用裝置的華語語音。\n\n共用產生程式位於 style1-A/build.cjs，於該目錄執行可更新六版。\n')
}
fs.writeFileSync('../style05.html',`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>華語好學網｜國際與臺灣</title><style>
*{box-sizing:border-box}body{margin:auto;padding:3vw;max-width:1680px;background:#f3f5f6;color:#10243a;font:16px/1.5 system-ui}header,nav,a{display:flex;align-items:center;gap:12px;flex-wrap:wrap}header{justify-content:space-between}h1{font-size:clamp(24px,3vw,36px);margin:.5rem 0}nav{position:sticky;top:0;background:#f3f5f6;padding:16px 0;z-index:1;border-bottom:1px solid #c9ccd1}button{font:inherit;padding:8px 16px;cursor:pointer;border:1px solid #c9ccd1;border-radius:24px;background:white;color:#23425f}button[aria-pressed=true]{background:#23425f;color:white}main{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}section{margin:2.5rem auto}h2{font-size:1.2rem;color:#3e6a5c}article{min-width:0}a{color:inherit;text-decoration:none;align-content:start}a:hover b{text-decoration:underline}b{font-size:1.15rem}small{color:#55585e}em{margin-left:auto;font-style:normal}p{margin:0 0 6px;width:100%;color:#55585e;font-size:.92rem}.shot{width:100%;box-shadow:0 6px 20px #10243a10;border-radius:6px;max-width:var(--limit,100%);margin:auto}article a>div{min-height:54px}@media(max-width:1000px){main{grid-template-columns:repeat(2,1fr)}}@media(max-width:690px){main{grid-template-columns:1fr}button{padding:6px 11px;font-size:.9rem}nav{gap:6px}}</style><header><h1>華語好學網　首頁設計</h1><small>STYLE 05　／　國際與臺灣</small></header><nav>${[1280,375,320].map((w,i)=>'<button aria-pressed="'+(!i)+'" data-w="'+w+'">'+['桌機','手機','小螢幕'][i]+' '+w+'</button>').join('')}</nav>${['A　國際 × 華語','B　國際 × 臺灣 × 華語'].map((s,j)=>'<section><h2>'+s+'</h2><main>'+names.map((name,i)=>{let dir='style1-'+'ABCDEF'[i]+'/';return Math.floor(i/3)===j?'<article><a target="_blank" rel="noopener" href="'+dir+'index.html"><img width="42" height="42" alt="" src="'+dir+'logo.svg"><div><b>0'+(i+1)+'　'+name+'</b><br><small>'+titles[i]+'</small></div><em>↗</em><p>'+notes[i]+'</p><img class="shot" alt="'+name+'完整首頁" src="'+dir+'public1280.png"></a></article>':''}).join('')+'</main></section>').join('')}<script>const buttons=document.querySelectorAll('button');buttons.forEach(b=>b.onclick=()=>{let w=b.dataset.w;buttons.forEach(x=>x.setAttribute('aria-pressed',b===x));document.documentElement.style.setProperty('--limit',w+'px');document.querySelectorAll('.shot').forEach(img=>img.src=img.src.replace(/public[0-9]+/,'public'+w))})</script></html>`)

;(async()=>{let b=await require('playwright').chromium.launch({channel:'chrome'})
try{let p=await b.newPage();p.on('pageerror',e=>console.log(e.message))
for(let n=1;n<=6;n++){
let dir='../style1-'+'ABCDEF'[n-1]+'/'
for(let mode of ['public','member','en']){
await p.goto(require('url').pathToFileURL(process.cwd()+'/'+dir+'Huayu-v3-home-'+mode+'.html').href)
if(!await p.evaluate(()=>document.querySelectorAll(".brandMark").length===2 && document.querySelectorAll(".sceneArt").length===1 && [...document.images].filter(x=>x.closest(".partners")&&x.naturalWidth).length===2))throw Error(mode+n)
for(let width of [1280,1024,375,320]){
await p.setViewportSize({width,height:820})
await p.evaluate(()=>document.fonts.ready)
if(await p.evaluate(()=>{let r=document.querySelector('.card').getBoundingClientRect();return r.x<0||r.right>innerWidth}))throw Error('card outside '+n+' '+width);if(!await p.evaluate(()=>{
const text=document.querySelector('h1').getBoundingClientRect(),card=document.querySelector('.card').getBoundingClientRect()
return (innerWidth>950?text.left<card.left:text.bottom<card.top)&& document.querySelectorAll('.partners>div>span + a>img').length===2&&[...document.querySelectorAll('.partners a')].every(x=>!x.textContent.trim())
}))throw Error('layout/partner '+n+' '+width)
if(mode==='public'&&width===1280){
for(const sel of ['header nav>a:first-child','header a[href$="/login"]','header [data-testid^="locale"] summary','footer summary','.hero a:first-child']){
const link=p.locator(sel).first();await link.hover({timeout:2000});if(await link.evaluate(x=>getComputedStyle(x).textDecorationLine!=='none'))throw Error(sel)
}
await p.mouse.move(0,0);await p.evaluate(()=>window.scrollTo(0,0))
}
let stats=await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('h1').offsetHeight,document.querySelector('.card').offsetHeight])
if(stats[0]>width||mode==='public')console.log(n,mode,width,stats)
if(mode==='public'&&width!==1024)await p.screenshot({path:dir+'public'+width+'.png',fullPage:true})
}
await p.locator('[aria-pressed]').first().click({timeout:1500})
await p.locator('#faq summary').first().click()
if(await p.locator('#faq details[open]').count()||await p.locator('[aria-pressed]').first().getAttribute('aria-pressed')!=='true')throw Error(mode);await p.evaluate(()=>{document.querySelectorAll('#faq summary').forEach(s=>s.click());if(document.querySelectorAll('#faq details[open]').length!==5||document.body.scrollWidth>320)throw Error('FAQ');document.querySelectorAll('[aria-pressed]')[1].click()})
}}
await p.setViewportSize({width:1140,height:1300})
await p.goto(require('url').pathToFileURL(process.cwd()+'/../style05.html').href)
await p.screenshot({path:process.env.TEMP+'/style05-check.png',fullPage:true})
}finally{await b.close()}})()










