const css=`
.brandMark{width:38px;height:38px;flex:none}footer .brandMark{width:32px;height:32px}
.hero h1:before,.hero h1:after{display:none}
.hero .sceneArt{display:block;width:min(72%,300px);height:auto;margin:0 0 1.55rem}
.partners{display:flex;flex-direction:column;gap:14px;margin-top:24px}
.partners>div{display:flex;align-items:center;gap:14px;color:var(--color-text-muted);font-size:.8125rem;line-height:1.5}
.partners span{width:5em;flex:none}
 .partners a{display:block;max-width:calc(100% - 6.5em)}.partners img{display:block;height:auto;max-width:100%;object-fit:contain}
.partners a:hover{opacity:.85}
@media(max-width:950px){.hero .sceneArt{width:min(65%,230px);margin-bottom:1.25rem}.hero{padding-top:2rem}}
@media(max-width:450px){.brandMark{width:32px;height:32px}.hero .sceneArt{width:60%}.partners{width:100%}}
`
module.exports=function brand(html,i,en,dir){
const fs=require('fs')
const svg=(cls,v,content)=>'<svg class="'+cls+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+v+'">'+content+'</svg>'
const {logos,draw,size}=require('./themes.cjs'),mark=svg('brandMark','48 48',logos[i]),scene=svg('sceneArt',size[i],draw[i])
fs.writeFileSync(dir+'logo.svg',mark)
fs.writeFileSync(dir+'hero.svg',scene)
let partners='<div class="partners">'
for(const [file,url,label,name,w] of [['教育部','edu',en?'Supervised by':'指導單位',en?'Ministry of Education':'教育部',114],['師大','ntnu.edu',en?'Developed by':'執行單位',en?'National Taiwan Normal University':'國立臺灣師範大學',210]]){
const data=fs.readFileSync('../原始檔/首頁改版相關/'+file+'.png').toString('base64')
partners+='<div><span>'+label+'</span><a href="https://www.'+url+'.tw" target="_blank" rel="noopener noreferrer"><img width="'+w+'" alt="'+name+'" src="data:image/png;base64,'+data+'"></a></div>'
}
return html.replace('class="style05"','class="style05 v'+(i+1)+([0,1,3,4].includes(i)?' mini':'')+'"').replace('</head>','<style>'+css+'</style></head>').replace(/<span aria-hidden="true" class="[^"]*seal-rotate[^"]*">華<\/span>/g,mark).replace('<div class="card ',scene+'<div class="card ').replace(/<p [^>]*>[^<]*<a href="https:\/\/www.edu.tw".*?<\/p>/,partners+'</div>')
}
