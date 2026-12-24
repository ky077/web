(()=>{const hero=document.querySelector('.hero'),wrap=hero.querySelector('.wrap'),card=hero.querySelector('aside'),header=document.querySelector('header');
function align(){
const w=innerWidth,desktop=w>=1024,y=desktop?145:w>=768?472:w>=425?408:w>=328?439.5:484.5;
const extra=desktop?0:hero.querySelector('article').getBoundingClientRect().height+12;
wrap.style.paddingTop=Math.max(0,y-header.getBoundingClientRect().height-extra)+'px';
if(desktop){
const x=card.getBoundingClientRect().left-hero.getBoundingClientRect().left-Math.max(68,(hero.clientWidth-card.getBoundingClientRect().left)*.085);
const width=Math.max(wrap.offsetHeight*2.74,(hero.clientWidth-x)/(1-.644));
const crop=width/2.74-wrap.offsetHeight;
hero.style.setProperty('--by',-Math.min(crop*.43,width*.034)+'px');
hero.style.setProperty('--bw',width+'px');hero.style.setProperty('--bh',width+'px');hero.style.setProperty('--bx',(x-width*.644)+'px')
}}
const observer=new ResizeObserver(align);[header,hero,hero.querySelector('article')].forEach(el=>observer.observe(el));window.addEventListener('resize',align);align()})();