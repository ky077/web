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
bar.innerHTML='<small>每個 Google 帳號最多選 3 ~ 5 款，僅可取消自己的讚</small><output aria-live="polite"></output><button type="button" hidden></button>'
const header=document.querySelector('header')
if(header.dataset.voteHint)bar.querySelector('small').textContent=header.dataset.voteHint
const carousel=document.querySelector('#prev')
const confirmLogout=document.querySelector('#confirmLogout')
const voteLimit=document.querySelector('#voteLimit')
const signingOut=document.querySelector('#signingOut')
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
const favorites=document.querySelector('#favorites')
const tabSession=document.currentScript?.hasAttribute('data-tab-session')
const toast=document.querySelector('#voteToast')
let toastTimer
function notifyVote(message,duration=1800,result=false){
 if(!toast)return
 clearTimeout(toastTimer)
 toast.classList.toggle('voteResult',result)
 toast.textContent=message
 toastTimer=setTimeout(()=>{toast.textContent=''},duration)
}
if(toast&&matchMedia('(max-width: 700px), (pointer: coarse)').matches){
 try{
  if(!localStorage.getItem('mandarinSwipeShown')){
   notifyVote('← 左右滑動切換款式 →',3000)
   localStorage.setItem('mandarinSwipeShown','1')
  }
 }catch{notifyVote('← 左右滑動切換款式 →',3000)}
}
const account=document.createElement('section'),avatar=document.createElement(favorites?'button':'section')
if(favorites){
 avatar.type='button'
 avatar.setAttribute('popovertarget','favorites')
 avatar.setAttribute('aria-label','查看我的愛心')
}
account.className='account';avatar.className='avatar'
login.before(account);account.append(avatar,login)
if(favorites){
 const arrow=document.createElement('button')
 arrow.type='button'
 arrow.className='favoritesArrow'
 arrow.setAttribute('popovertarget','favorites')
 arrow.setAttribute('aria-label','展開或收起我的愛心')
 avatar.after(arrow)
}
function profile(u){
 account.classList.toggle('online',!!u)
 if(favorites){
  avatar.disabled=!u
  if(!u)favorites.hidePopover?.()
 }
 avatar.title=u?.displayName|| (u?'已登入':'未登入')
 const fallback=()=>{avatar.textContent=u?(Array.from(u.displayName||'G')[0]):'G'}
 fallback()
 if(u?.photoURL?.startsWith('https://')){
  const photo=new Image()
  photo.alt='Google 頭像';photo.referrerPolicy='no-referrer'
  photo.onerror=()=>{if(photo.parentNode===avatar)fallback()}
  photo.src=u.photoURL;avatar.replaceChildren(photo)
 }
}
let countsError='', ballotError='',known=false
let pendingVote=null
function displayedPicks(){
 if(!pendingVote||pendingVote.uid!==user?.uid)return picks
 const next={...picks}
 if(pendingVote.removing)delete next[pendingVote.key]
 else next[pendingVote.key]=true
 return next
}
function render(){
 const displayed=displayedPicks()
 if(favorites){
  avatar.disabled=!user||!known||!!ballotError
  favorites.dispatchEvent(new CustomEvent('pickschange',{detail:avatar.disabled?{}:displayed}))
 }
 const n=Object.keys(displayed).length
 status.textContent=countsError||ballotError||error||(!config?'投票尚未開放':busy?'處理中…':!ready?'載入中…':user?'已選 '+n+' / 5':'登入後可按讚')
 login.textContent=user?'登出':'Google 登入'
 login.disabled=busy||!!(confirmLogout&&user&&!known&&!ballotError)
 for(const {btn,id} of controls){
  const key=id(), active=!!user && displayed[key]===true
  const count=counts[key]??'—'
  btn.firstChild.textContent=count
  btn.title=active?'取消我自己的讚':'按讚'
  btn.setAttribute('aria-label',key+'，'+count+' 讚，'+btn.title)
  btn.setAttribute('aria-pressed',String(active))
  btn.disabled=!ready||busy||(!voteLimit&&!active&&n>=5)
 }
}
render()
if(!config)return
let auth,db,A,F
try{
 const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
 const [app,a,f]=await Promise.all(['app','auth','firestore'].map(x=>import(base+x+'.js')))
 A=a; F=f
 const project=app.initializeApp(config,"mandarin-page")
 const persistence=tabSession?A.browserSessionPersistence:A.inMemoryPersistence
 auth=A.initializeAuth(project,{persistence,popupRedirectResolver:A.browserPopupRedirectResolver})
 db=F.getFirestore(project)
}catch(e){error='投票服務無法載入';render();return}
const ballot=uid=>F.doc(db,'mandarinVotes',uid)
let stop,loaded=false
function update(){ready=known&&loaded&&!countsError&&!ballotError;render()}
function failure(e){
 console.warn(e.code)
 return e.code==='permission-denied'?'投票權限不足，請聯絡管理員':'投票連線失敗，請重新整理'
}
F.onSnapshot(F.collection(db,'mandarinCounts'),snap=>{
 counts={}
 for(const key of '1-A 1-B 1-C 1-D 1-E 1-F 2-A 2-B 2-C 2-D 3-A 4-A 5-A 5-B 6-A'.split(' ')) counts[key]=0
 for(const d of snap.docs)counts[d.id]=d.data().count
 for(const label of document.querySelectorAll('[data-vote-count]')){
  label.textContent=counts[label.dataset.voteCount]??0
 }
 loaded=true;update()
},e=>{countsError=failure(e);update()})
const idleMs=20*60*1000
let deadline=0,timer,leaving=false
async function logout(){
 clearTimeout(timer)
 deadline=0
 stop?.();stop=null
 user=null;picks={};known=false;profile(null);update()
 return A.signOut(auth)
}
function expire(){
 if(!user||!deadline||Date.now()<deadline)return false
 logout().catch(()=>location.reload())
 error='閒置 20 分鐘，已登出';render()
 return true
}
function activity(){
 if(!user||expire())return
 deadline=Date.now()+idleMs
 clearTimeout(timer);timer=setTimeout(expire,idleMs)
}
for(const event of ['pointerdown','keydown','wheel','touchmove','pointermove'])
 window.addEventListener(event,activity,{passive:true,capture:true})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)expire()})
window.addEventListener('focus',expire)
window.addEventListener('pagehide',()=>{
 leaving=true
 if(tabSession){
  try{sessionStorage.setItem('mandarinExpiry',String(deadline))}catch{}
 }else if(user)logout().catch(()=>{})
})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
A.onAuthStateChanged(auth,u=>{
 if(!u){confirmLogout?.close();voteLimit?.close()}
 stop?.();ballotError=''
 user=u
 if(tabSession){
  try{
   deadline=u?Number(sessionStorage.getItem('mandarinExpiry'))||0:0
   sessionStorage.removeItem('mandarinExpiry')
  }catch{}
  if(expire())return
 }
 profile(u);if(u)activity();picks={};known=!u;login.hidden=false;update()
 if(u)stop=F.onSnapshot(ballot(u.uid),snap=>{
  if(user?.uid!==u.uid || auth.currentUser?.uid!==u.uid)return
  picks=snap.data()?.picks||{};known=true;update()
 },e=>{if(user?.uid===u.uid){ballotError=failure(e);update()}})
})
function manualLogout(){
 if(!user||busy||expire())return
 perform(async()=>{
  signingOut.showModal()
  const delay=new Promise(resolve=>setTimeout(resolve,650))
  try{await A.signOut(auth)}
  finally{await delay;signingOut.close()}
 })
}
if(confirmLogout){
 signingOut.oncancel=e=>e.preventDefault()
 confirmLogout.onclose=()=>{
  if(confirmLogout.returnValue==='logout')manualLogout()
 }
}
login.onclick=()=>{
 if(!user||!confirmLogout)return perform(()=>user?logout():signin())
 if(!known||Object.keys(picks).length>=3)return manualLogout()
 confirmLogout.returnValue=''
 confirmLogout.showModal()
}
async function signin(){
 const provider=new A.GoogleAuthProvider()
 provider.setCustomParameters({prompt:'select_account'})
 const result=await A.signInWithPopup(auth,provider)
 await result.user.getIdToken()
 return result.user
}
async function perform(fn){
 busy=true;error='';render()
 try{await fn()}catch(e){
 if(e.message==='limit'&&voteLimit){voteLimit.showModal();return}
 console.warn(e.code)
 const messages={
  'permission-denied':'投票未儲存，請確認投票規則',
  'auth/popup-blocked':'請允許彈出視窗後再登入',
  'auth/popup-closed-by-user':'已取消登入',
  'auth/network-request-failed':'登入連線中斷，請重試',
  'unavailable':'服務暫時無法連線，請確認票數後重試',
  'aborted':'多人同時更新，請確認票數後重試',
  'resource-exhausted':'服務額度或流量已達上限',
  'offline':'目前離線，請連線後再投票'
 }
 error=e.message==='limit'?'最多選五款，請先取消一款':messages[e.code]||('操作未完成（'+(e.code||e.name)+'）')
 }finally{pendingVote=null;busy=false;render()}
}
function vote(key){
 if(!ready||busy||leaving||expire())return
 const removing=!!user && picks[key]===true
 if(voteLimit&&!removing&&Object.keys(picks).length>=5)return voteLimit.showModal()
 if(toast){
  toast.textContent=''
  if(user)pendingVote={uid:user.uid,key,removing}
 }
 perform(async()=>{
  if(!navigator.onLine)throw {code:'offline'}
  const u=user||await signin()
  if(toast&&!pendingVote){
   pendingVote={uid:u.uid,key,removing}
   render()
  }
  const ref=ballot(u.uid),total=F.doc(db,'mandarinCounts',key)
  // Keep the original intent on retry, even if the first commit succeeded.
  for(let attempt=0;attempt<3;attempt++){
   if(leaving||auth.currentUser?.uid!==u.uid||expire())return
   try{
    const saved=await F.runTransaction(db,async tx=>{
   const next={...(await tx.get(ref)).data()?.picks}
   if(auth.currentUser?.uid!==u.uid || (next[key]===true)!==removing)return
   if(removing)delete next[key]
   else next[key]=true
   if(Object.keys(next).length>5)throw Error('limit')
   const count=(await tx.get(total)).data()?.count||0
   if(auth.currentUser?.uid!==u.uid || leaving || (removing && count<1))return
   tx.set(ref,{picks:next,last:key})
   tx.set(total,{count:count+(removing?-1:1)})
   return true
    },{maxAttempts:5})
    if(saved&&auth.currentUser?.uid===u.uid){
     picks=displayedPicks()
     notifyVote(removing?'已取消愛心':'已加入我的愛心',1800,true)
    }
    return
   }catch(e){
    if(attempt===2)throw e
    if(attempt===0&&['unauthenticated','permission-denied'].includes(e.code))await u.getIdToken(true)
    else if(!['aborted','unavailable','deadline-exceeded','internal'].includes(e.code))throw e
    await new Promise(resolve=>setTimeout(resolve,400*(attempt+1)))
   }
  }
 })
}
})()
