(()=>{const hero=document.querySelector('.hero'),wrap=hero.querySelector('.wrap'),card=hero.querySelector('aside'),header=document.querySelector('header');
function align(){
const w=innerWidth,desktop=w>=1024,y=desktop?145:w>=768?472:w>=425?408:w>=328?439.5:484.5;
const extra=desktop?0:hero.querySelector('article').getBoundingClientRect().height+12;
wrap.style.paddingTop=Math.max(0,y-header.getBoundingClientRect().height-extra)+'px';
if(desktop){
const x=card.getBoundingClientRect().left-hero.getBoundingClientRect().left-Math.max(112,(hero.clientWidth-card.getBoundingClientRect().left+hero.getBoundingClientRect().left)*.19);
const width=Math.max(wrap.offsetHeight*3,(hero.clientWidth-x)/(1-.608));
const crop=width/3-wrap.offsetHeight;
hero.style.setProperty('--by',-crop*.72+'px');
hero.style.setProperty('--bw',width+'px');hero.style.setProperty('--bh',width/3+'px');hero.style.setProperty('--bx',(x-width*.608)+'px')
}}
const observer=new ResizeObserver(align);[header,hero,hero.querySelector('article')].forEach(el=>observer.observe(el));window.addEventListener('resize',align);align()})();