(async()=>{
const config = {
  apiKey: "AIzaSyC4UOUD-ES76cgefLKxwqlaxqYYZGtN2Z0",
  authDomain: "mandarin-74676.firebaseapp.com",
  projectId: "mandarin-74676",
  storageBucket: "mandarin-74676.firebasestorage.app",
  messagingSenderId: "723932596454",
  appId: "1:723932596454:web:e419c62917b0c7eff89327",
  measurementId: "G-CK3BLKQ1CG"
}
const bar=document.createElement('aside')
bar.id='voting'
bar.innerHTML='<small>每個 Google 帳號最多選 3 ~ 5 款，按紅心可取消</small><output aria-live="polite"></output><button type="button" hidden></button>'
const header=document.querySelector('header')
const carousel=document.querySelector('#prev')
header.append(bar)
const status=bar.querySelector('output'), login=bar.querySelector('button')
let user, picks={}, counts={}, ready=false, busy=false, error=''
const controls=[]
function add(parent,source){
 const btn=document.createElement('button')
 btn.type='button'
 btn.className='heart'
 btn.innerHTML='<i></i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C9 18 2 13 2 7.8A5.4 5.4 0 0 1 12 5.2A5.4 5.4 0 0 1 22 7.8C22 13 15 18 12 21Z"/></svg>'
 parent.prepend(btn)
 const id=()=>source.getAttribute('src').match(/style(\d-[A-F])-home/)[1]
 controls.push({btn,id})
 btn.onclick=()=>vote(id())
 new MutationObserver(render).observe(source,{attributes:true,attributeFilter:['src']})
}
if(carousel) add(document.querySelector('main nav'),document.querySelector('main img'))
for(const box of document.querySelectorAll('article .preview')) add(box,box.querySelector('img'))
for(const choice of document.querySelectorAll('.variant [data-letter]')){
 const frame=document.createElement('div')
 frame.className='thumb'
 choice.before(frame)
 frame.append(choice)
 add(frame,choice.querySelector('img'))
}
function render(){
 const n=Object.keys(picks).length
 status.textContent=error||(!config?'投票尚未開放':busy?'處理中…':!ready?'載入中…':user?'已選 '+n+' / 5':'登入後可按讚')
 login.textContent=user?'登出':'Google 登入'
 login.disabled=busy
 for(const {btn,id} of controls){
  const key=id(), active=!!picks[key]
  const count=counts[key]??'—'
  btn.firstChild.textContent=count
  btn.setAttribute('aria-label',key+'，'+count+' 讚，'+(active?'取消按讚':'按讚'))
  btn.setAttribute('aria-pressed',String(active))
  btn.disabled=!ready||busy||(!active&&n>=5)
 }
}
render()
if(!config)return
let auth,db,A,F
try{
 const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
 const [app,a,f]=await Promise.all(['app','auth','firestore'].map(x=>import(base+x+'.js')))
 A=a; F=f
 const project=app.initializeApp(config)
 auth=A.getAuth(project)
 db=F.getFirestore(project)
}catch(e){error='投票服務無法載入';render();return}
const ballot=uid=>F.doc(db,'mandarinVotes',uid)
let stop,loaded=false,known=false
function update(){ready=known&&loaded;render()}
function fail(e){console.warn(e.code);error='投票連線失敗，請重新整理';ready=false;render()}
F.onSnapshot(F.collection(db,'mandarinCounts'),snap=>{
 counts={}
 for(const key of '1-A 1-B 1-C 1-D 1-E 1-F 2-A 2-B 2-C 2-D 3-A 4-A 5-A 5-B 6-A'.split(' ')) counts[key]=0
 for(const d of snap.docs)counts[d.id]=d.data().count
 for(const option of document.querySelectorAll('select[data-vote-counts] option')){
  const label='款式 '+option.value+' · '+(counts[option.value]??0)+' 讚'
  if(option.text!==label) option.text=label
 }
 loaded=true;update()
},fail)
A.onAuthStateChanged(auth,u=>{
 stop?.()
 user=u;picks={};known=!u;login.hidden=false;update()
 if(u)stop=F.onSnapshot(ballot(u.uid),snap=>{
  picks=snap.data()?.picks||{};known=true;update()
 },fail)
})
login.onclick=()=>perform(()=>user?A.signOut(auth):signin())
async function signin(){
 return (await A.signInWithPopup(auth,new A.GoogleAuthProvider())).user
}
async function perform(fn){
 busy=true;error='';render()
 try{await fn()}catch(e){
 console.warn(e.code)
 error=e.message==='limit'?'最多選五款，請先取消一款':e.code?.startsWith('auth/')?'登入未完成，請重試':'操作未完成，請確認連線後重試'
 }finally{busy=false;render()}
}
function vote(key){
 const removing=!!picks[key]
 perform(async()=>{
  const u=user||await signin()
  const ref=ballot(u.uid),total=F.doc(db,'mandarinCounts',key)
  await F.runTransaction(db,async tx=>{
   const next={...(await tx.get(ref)).data()?.picks}
   if(!!next[key]!==removing)return
   if(removing)delete next[key]
   else next[key]=true
   if(Object.keys(next).length>5)throw Error('limit')
   const count=(await tx.get(total)).data()?.count||0
   tx.set(ref,{picks:next,last:key})
   tx.set(total,{count:count+(removing?-1:1)})
  })
 })
}
})()

