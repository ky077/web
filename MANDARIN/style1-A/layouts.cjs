const base=`
main{overflow:clip}
header nav>a:first-child,header summary,footer summary,[data-testid^="locale-switcher"] a,a[href$="/login"],.hero a:first-child,a:has(.brandMark),.partners a,button{ text-decoration:none!important }
.v5 .hero,.v6 .hero{box-sizing:border-box;width:100%;max-width:none;padding-inline:max(2rem,calc((100% - 1160px)/2))}@media(max-width:767px){.v5 .hero,.v6 .hero{padding-inline:1.25rem}}
:root{--b:#23425f;--d:#10243a;--r:#b5382b;--m:#1f6b63;--line:#d8dfe6;--tint:#edf1f5}
body,header{background:var(--paper,#fff)}
.hero{max-width:1160px;position:relative;isolation:isolate;grid-template-columns:45% 53%;gap:2%;padding-block:3.75rem;align-items:center}
.hero h1{font:700 clamp(2.3rem,3.85vw,3rem)/1.3 notoSansTC,sans-serif;letter-spacing:-.03em;color:var(--d)}
.hero h1+p{max-width:26em;margin-top:1.4rem}
.hero a:first-child{background:var(--action,var(--r));border-color:transparent}
.hero>div+div{width:100%;position:relative;display:grid;justify-items:center;align-items:center}
.hero .sceneArt{display:block;width:100%;height:auto;margin:0;pointer-events:none;overflow:visible}
.card{width:min(100%,360px);position:relative;gap:.9rem;border:1px solid var(--line);box-shadow:none;border-radius:18px;padding:1.35rem;color:var(--d)}
.card>div:first-child span{font-size:1rem;font-weight:700;background:none}
.card>div:nth-child(2){padding-top:2.5rem}
.card>button{background:var(--b);color:white}
.card button{min-height:42px;white-space:normal;line-height:1.45}
.card button[aria-pressed]{padding:.45rem;border-color:var(--b)}
.card button[aria-pressed=true]{background:var(--b)}
.card [role=status]{font-size:.875rem}
.card .landing-grid-9{width:168px;height:168px}
.card .font-teaching{font-size:140px}
.card .landing-grid-9>span:first-child{top:-2.15rem;font-size:1.4rem}
#faq{max-width:940px;padding-block:4rem 5rem}
#faq h2{font:700 1.9rem/1.4 notoSansTC,sans-serif;color:var(--d)}
#faq summary{padding-block:1.15rem;line-height:1.5}
#faq summary:after{flex:none}
#faq .q{flex:1;text-wrap:balance}
#faq p{max-width:none}
#faq summary:hover{color:var(--action,var(--r))}
#faq i{font:500 .9rem/1.5 notoSansTC,sans-serif;color:var(--b);flex:none}
.mini .card{width:min(100%,435px);display:grid;grid-template-columns:35% 1fr;gap:.55rem 1rem;padding:1.15rem}
.mini .card>*{grid-column:2}
.mini .card>div:nth-child(2){grid-column:1;grid-row:1/5;align-self:center}
.mini .card .landing-grid-9{width:116px;height:116px}
.mini .card .font-teaching{font-size:98px}
.mini .card p{text-align:left;font-size:.94rem}
.mini .card>button{padding:.5rem}
.mini .card button[aria-pressed]{min-height:38px}
.mini .card [role=status]{grid-column:1/-1}
@media(max-width:950px){
.hero{grid-template-columns:100%;gap:2rem;padding-block:2.5rem}
.hero>div:first-child{width:100%;max-width:480px;margin:auto}
.hero>div+div{max-width:530px}
.hero h1{font-size:clamp(1.75rem,8.7vw,2.3rem)}
.hero h1+p{font-size:1rem;margin-top:1rem}
.hero>div:first-child>div{margin-top:1.4rem}
#faq{padding-block:2.75rem}
#faq h2{font-size:1.6rem}
}
@media(max-width:460px){
.mini .card{padding:.95rem;grid-template-columns:40% 1fr;gap:.55rem .8rem}
.mini .card .landing-grid-9{width:92px;height:92px}
.mini .card .font-teaching{font-size:78px}
.mini .card>div:first-child{grid-column:1/-1}
.mini .card>div:nth-child(2){grid-row:2/4}
.mini .card [role=group]{grid-column:1/-1}
.mini .card>button{font-size:.875rem;align-self:center}
.mini .card p{text-align:center}
#faq summary{gap:.75rem}
}
`
const themes=[`
.v1{--paper:#fbfbf9}
.v1 main{overflow-x:clip}
.v1 .hero::before{content:"";position:absolute;z-index:-1;inset:0 auto 0 50%;width:100vw;transform:translateX(-50%);background:radial-gradient(ellipse min(54vw,840px) 49% at calc(50% + min(24vw,273px)) 49%,#edf1f5,transparent)}
@media(max-width:950px){.v1 .hero::before{background:radial-gradient(ellipse 80% 35% at 50% 65%,#edf1f5,transparent)}}
.v1 .hero h1:first-line{color:var(--b)}
.v1 .hero a:first-child,.v1 .card button{border-radius:50px}
.v1 .hero .sceneArt{width:95%;transform:translateX(-2.5%)}
.v1 .card{margin-top:-15%;justify-self:center;box-shadow:0 14px 40px #10243a14;border-radius:24px}
.v1 .card [role=group]{border-radius:30px;background:#edf1f5;padding:3px;gap:0}
.v1 .card button[aria-pressed]{border:none;background:none;color:var(--b)}
.v1 .card button[aria-pressed=true]{background:white;box-shadow:0 2px 5px #10243a1a}
#faq{max-width:1120px;display:grid;grid-template-columns:24% 1fr}
#faq h2{text-align:left;margin-top:1rem}
#faq summary:after{width:32px;height:32px;display:grid;place-items:center;background:#edf1f5;border-radius:50%}
#faq [open] summary:after{background:var(--b);color:white}
#faq details{padding-inline:0}
#faq summary::before{content:"";width:.48rem;height:.48rem;border:solid var(--b);border-width:0 2px 2px 0;transform:rotate(-45deg);flex:none}
#faq [open] summary::before{transform:rotate(45deg)}
#faq summary:hover{text-decoration:none}
#faq summary:hover .q{text-decoration:underline;text-underline-offset:4px}
@media(max-width:760px){#faq{display:block}#faq h2{margin-top:0}}
`,`
.v2{--paper:#faf6ee;--b:#1f6b63;--action:#1f6b63}
.v2 .hero h1{color:var(--m)}
.v2 .hero a:first-child{border-radius:40px}
.v2 .card [role=group]{gap:1rem;justify-content:center}.v2 .card button[aria-pressed]{border:none;border-bottom:2px solid transparent;border-radius:0;background:white;color:var(--m)}.v2 .card button[aria-pressed=true]{border-color:var(--m);font-weight:700}.v2 .card{margin-top:2rem;border:0;border-radius:0 32px 32px 32px;box-shadow:0 6px 28px #3e5e4e10;padding:1.25rem}
.v2 .card:before{content:'';position:absolute;top:-20px;left:0;border:12px solid transparent;border-left-color:white;border-bottom-color:white}
.v2 .card button{border-radius:26px}
.v2 .card>div:first-child span:before{background:#efb36f;width:11px;height:11px}
.v2 .card .landing-grid-9{border-color:#3e6a5c80}
@media(min-width:951px){.v2 .hero{grid-template-columns:50% 45%;gap:5%}.v2 .hero>div:first-child{grid-column:1;grid-row:1}.v2 .hero>div+div{grid-column:2;grid-row:1}}
#faq{border:none;max-width:850px}
#faq h2{color:var(--m)}
#faq>div{gap:1rem}
#faq details{padding:0;border:0}
#faq summary{background:white;border-radius:6px 24px 24px;padding:1rem 1.25rem;max-width:92%;width:fit-content;gap:1.4rem}
#faq summary:after{color:var(--m)}
#faq [open] summary{background:#1f6b63;color:white}
#faq [open] summary:after{color:white}
#faq p{margin:.75rem 0 0 auto;padding:1.25rem 1.5rem;background:#eaf1f0;border-radius:24px 6px 24px 24px;width:fit-content;max-width:88%;color:#23425f}
`,`
.v3{--paper:#fff;--b:#23425f;--action:#10243a}
.v3 main{background:radial-gradient(ellipse at 75% 20%,#edf1f5,transparent 48%)}
.v3 .hero h1{font-weight:900}
.v3 .hero .sceneArt,.v3 .card{grid-area:1/1}
.v3 .card{width:min(100%,295px);background:none;border:0;padding:.5rem;gap:.75rem}
.v3 .card>div:first-child{justify-content:center;gap:1rem}
.v3 .card .landing-grid-9{background-color:white;border-color:#90adc7;outline:7px solid #ffffff88;border-radius:6px}
.v3 .card button{border-radius:22px}
.v3 .card>button{align-self:center;min-width:65%;width:auto;padding-inline:1.35rem}
.v3 .card [role=group]{align-self:center;width:80%;border-radius:24px;background:white;padding:3px}
.v3 .card button[aria-pressed]{border:0;min-height:35px}
#faq{border:0;max-width:1060px}
#faq>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
#faq details{border:1px solid #d8dfe6;border-radius:18px;padding:0 1rem;background:white}
#faq details:first-child{grid-column:1/-1}
#faq [open]{box-shadow:0 8px 30px #10243a0a}
#faq i{display:grid;place-items:center;width:36px;height:36px;border:1px solid #d8dfe6;border-radius:50%}
#faq [open] i{background:var(--d);color:white}
#faq p{padding-left:52px}
@media(max-width:1130px){.v3 .hero .sceneArt{width:111%}.v3 .card{width:256px}}
@media(max-width:550px){.v3 .hero .sceneArt{width:125%;opacity:.65}.v3 .sceneArt text,.v3 .sceneArt circle[fill="#fff"]{display:none}.v3 .card{background:#ffffffeb;border-radius:38px;padding:1rem .6rem}}
@media(max-width:760px){#faq>div{grid-template-columns:1fr}#faq p{padding-left:0}}
`,`
.v4{--paper:#f5f9f9}
.v4 .hero{grid-template-columns:46% 50%;gap:4%}
.v4 .hero>div+div{grid-template-columns:100%;row-gap:1.5rem}
.v4 .hero .sceneArt{width:100%;max-width:none;transform:scale(1.06);transform-origin:top center;margin-bottom:clamp(-3.5rem,-10%,-2.25rem)}
.v4 .card{border-radius:3px;box-shadow:0 9px 26px #23425f10;transform:rotate(2deg);border:7px solid white;outline:1px solid #d8dfe6;background:linear-gradient(120deg,#b5382b 12%,white 12% 25%,#23425f 25% 37%,white 37% 50%,#b5382b 50% 62%,white 62% 75%,#23425f 75% 87%,white 87%) 0 0/50px 5px repeat-x,white;padding-top:1.75rem}
.v4 .card>div:first-child span{border-radius:0;border:1px dashed #b5382b;color:#b5382b;padding:.1rem .5rem;height:auto;font-size:.9rem}
.v4 .card>div:first-child span:before{display:none}
.v4 .card>div:first-child:after{font:700 .78rem monospace;color:#3e6a5c;width:56px;height:56px;box-sizing:border-box;margin:-10px 2px;display:grid;place-items:center;border:3px double currentColor;border-radius:50%;transform:rotate(-12deg);background:linear-gradient(transparent 30%,currentColor 30% 32%,transparent 32% 68%,currentColor 68% 70%,transparent 70%)}
.v4 .card button{border-radius:2px}
#faq{border-top:2px solid var(--b);padding-top:2.25rem}
#faq h2{text-align:left}
#faq details{border-bottom:1px dashed #90adc7}
#faq i{font:700 .82rem monospace;letter-spacing:.08em;border-right:1px solid #90adc7;padding:.3rem 1rem .3rem 0}
#faq summary:hover{text-decoration:none}
#faq summary:hover .q{text-decoration:underline;text-underline-offset:.2em}
#faq summary:hover i,#faq summary:hover:after{color:var(--r)}
#faq summary:after{content:'↓';font-size:1.15rem}
#faq [open] summary:after{content:'↑'}
@media(max-width:950px){.v4 .hero>div+div{grid-template-columns:100%;gap:1rem;max-width:530px}.v4 .hero h1 br{display:block}.v4 .hero{grid-template-columns:100%;gap:1.5rem}.v4 .card{transform:none}}
`,`
.v5{--paper:#faf6ee;--b:#3e6a5c}
.v5 .hero{padding-bottom:calc(25.695vw + 1rem);padding-top:5rem;grid-template-columns:49% 49%}
.v5 .hero>div+div,.v6 .hero>div+div{position:static}
.v5 .hero .sceneArt,.v6 .hero .sceneArt{position:absolute;bottom:0;left:0;width:100%;height:auto;max-width:100%;overflow:hidden;z-index:-1}
.v5 .hero h1,.v5 #faq h2{font-family:notoSerifTC,serif;font-weight:900;color:#3e5e4e}
.v5 .card{border:1px solid #dfd5bf;border-radius:8px;box-shadow:6px 7px 0 #f3efe3;padding-top:2rem}
.v5 .card:before{content:'';position:absolute;left:-1px;right:-1px;top:-1px;height:14px;background:repeating-linear-gradient(90deg,#b5382b 0 23px,#f5efe9 23px 46px);border-radius:8px 8px 2px 2px}
.v5 .card>div:first-child span{font-family:notoSerifTC,serif;color:#8a5432}
.v5 .card button[aria-pressed]{border-radius:4px}.v5 .card [role=group]{gap:0}.v5 .card button[aria-pressed]:first-child{border-radius:4px 0 0 4px}.v5 .card button[aria-pressed]:last-child{border-radius:0 4px 4px 0}.v5 .card>div:first-child span:before{width:16px;height:16px;border-radius:2px;transform:rotate(45deg) scale(.72);background:#b5382b}
#faq{border:none}
#faq>div{gap:12px}
#faq details{border:1px solid #e4e2db;border-radius:10px;background:white;padding-inline:1.25rem}
#faq i{color:#3e6a5c;display:grid;place-items:center;background:#eaf1f0;width:36px;height:36px;border-radius:10px}
#faq [open] i{background:#faf3f2;color:#b5382b}
#faq summary{color:#3e5e4e}
#faq p{padding-left:52px}
@media(max-width:950px){.v5 .hero{grid-template-columns:100%;padding-top:2.5rem;padding-bottom:calc(25.695vw + 1.5rem)}#faq p{padding-left:0}}
`,`
.v6{--paper:#fbfbf9;--b:#3e5e4e}
.v6 .hero>div+div{position:static}.v6 .hero{padding-bottom:21vw;padding-top:3rem;grid-template-columns:54% 44%}
.v6 .hero h1,.v6 #faq h2,.v6 #faq summary{font-family:notoSerifTC,serif;font-weight:700;color:#10243a}
.v6 .hero h1{letter-spacing:.06em;line-height:1.55}
.v6 .hero .sceneArt{opacity:.94;position:absolute;bottom:0;left:0;width:100%;height:auto;max-width:100%;overflow:hidden;z-index:-1}
.v6 .card{border-radius:0;border:1px solid #c8d9da;outline:1px solid #c8d9da;outline-offset:5px;background:#fff;padding:1.5rem;width:min(96%,340px)}
.v6 .card>div:first-child span{position:absolute;writing-mode:vertical-rl;height:auto;left:1rem;top:1.5rem;letter-spacing:.2em;padding:.5rem .25rem;border:1px solid #b5382b;color:#b5382b;border-radius:2px;font-family:notoSerifTC,serif}
.v6 .card>div:first-child span:before{display:none}
.v6 .card>div:first-child{justify-content:end}
.v6 .card>button{width:auto;align-self:center;background:transparent;color:#23425f;border:none}
.v6 .card [role=group]{gap:1.5rem;justify-content:center}
.v6 .card button[aria-pressed]{border:0;border-bottom:2px solid transparent;border-radius:0;flex:0 1 5rem}
.v6 .card button[aria-pressed=true]{background:white;color:#b5382b;border-color:#b5382b}
#faq{border:0;display:grid;grid-template-columns:100px 1fr;gap:2rem;max-width:900px}
#faq h2{writing-mode:vertical-rl;justify-self:center;letter-spacing:.3em;text-align:start}
#faq h2:before{content:'';display:block;position:absolute;background:#b5382b;width:12px;height:12px;border-radius:50%;transform:translate(22px,4px)}
#faq i{font-family:notoSerifTC,serif;color:#b5382b}
#faq p{padding-left:2rem}
@media(max-width:950px){.v6 .hero{grid-template-columns:100%;padding-bottom:calc(25vw + 1rem)}.v6 .hero h1{letter-spacing:0}}
@media(max-width:650px){#faq{display:block}#faq h2{writing-mode:horizontal-tb;text-align:center}#faq h2:before{display:none}}
html[lang=en] .v6 #faq h2{writing-mode:horizontal-tb;letter-spacing:0}html[lang=en] .v6 #faq{display:block}
html[lang=en] .v6 .card>div:first-child span{writing-mode:horizontal-tb;letter-spacing:0;position:static}html[lang=en] .v6 .card>div:first-child{justify-content:space-between}
`]
module.exports={base,themes}

module.exports.themes[2]+=`
.v3 main{overflow-x:clip;background:radial-gradient(ellipse at 76% 18%,#d8f5ef,transparent 44%)}
.v3 .hero .sceneArt{width:114%;max-width:none;justify-self:center;align-self:center}
.v3 .hero .card{position:relative;z-index:1;align-self:center;justify-self:center;background:#fafffd;border:1px solid #a4dcd2;border-radius:32px;padding:1.25rem .75rem;box-shadow:0 12px 36px #165f591a}
.v3 .hero .card>button,.v3 .card button[aria-pressed=true],.v3 #faq details[open] i{background:#00766c;color:white}
.v3 .hero .card>button:hover{background:#00584f}
.v3 #faq{max-width:900px}
.v3 #faq>div{grid-template-columns:minmax(0,1fr)}
.v3 #faq summary:hover,.v3 #faq summary:hover i,.v3 #faq summary:hover:after{text-decoration:none!important;color:#00766c}
.v3 #faq summary:hover .q{text-decoration:underline;text-underline-offset:4px}
.v3 #faq details[open]{border-color:#89cfc4}
@media(max-width:550px){.v3 .hero .sceneArt{width:145%;opacity:1}}
`
