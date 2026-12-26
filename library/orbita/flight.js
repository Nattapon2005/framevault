const chapters=[
  ['Saturn','Solar system / Planet VI','Saturn','Fly through the rings of a gas giant and into the shadow of its far side.'],
  ['Clouds','Upper atmosphere','Cloud belts','High winds stretch the upper clouds into bands of honey, cream and pale gold.'],
  ['Rings','Ring plane','Ice & dust','From this side, the rings catch sunlight filtering through countless pieces of ice.'],
  ['Eclipse','Far side','Eclipse','With the Sun hidden behind Saturn, a thin line of light traces the planet’s edge.']
];
const select=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const dialog=select('dialog');
let current=-1, position=0, pending=0, last=0;
const track=()=>document.documentElement.scrollHeight-innerHeight;
function jump(index){
  dialog.close();
  scrollTo({top:track()*index/3,behavior:reduced.matches?'instant':'smooth'});
}
chapters.forEach(([name],i)=>{
  for(const parent of ['nav','#routes']){
    const button=document.createElement('button');
    button.textContent=name;
    if(parent==='#routes')button.append(' ↗');
    button.onclick=()=>jump(i);
    select(parent).append(button);
  }
});
select('#home').onclick=()=>jump(0);
select('#menu').onclick=()=>dialog.showModal();
select('#close').onclick=()=>dialog.close();
select('#next').onclick=()=>jump((current+1)%4);
addEventListener('keydown',e=>{
  if(dialog.open)return;
  if(e.key==='ArrowRight')jump(Math.min(3,current+1));
  if(e.key==='ArrowLeft')jump(Math.max(0,current-1));
});
function paint(now){
  pending=0;
  let target=Math.min(3,Math.max(0,scrollY/track()*3));
  if(reduced.matches)target=Math.round(target);
  const dt=Math.min(65,now-last);
  last=now;
  position+= (target-position)*(reduced.matches?1:1-Math.exp(-dt/85));
  if(Math.abs(target-position)<.0005)position=target;
  else schedule();
  render(position);
  const chapter=Math.round(position);
  if(chapter!==current){
    current=chapter;
    const [,category,title,description]=chapters[current];
    select('#category').textContent=category;
    select('h1').textContent=title;
    select('p').textContent=description;
    select('output').textContent='0'+(chapter+1)+' / 04';
    select('#next b').textContent=['Scroll to explore','Cross the rings','See the eclipse','Return to Saturn'][current];
    select('#next span').textContent=current===3?'↑':'↓';
    document.querySelectorAll('nav button').forEach((button,i)=>button.setAttribute('aria-current',String(i===chapter)));
  }
  select('main').classList.toggle('closeup',position>.5 && position<2.5);
  select('article').style.opacity=.65+.35*Math.min(1,(.5-Math.abs(position-current))*6);
  select('nav').style.setProperty('--progress',position/3*100+'%');
}
function schedule(){
  if(!pending)pending=requestAnimationFrame(paint);
}
function resize(){
  const scale=Math.min(1.6,devicePixelRatio,2000/innerWidth);
  sky.width=surface.width=Math.round(innerWidth*scale);
  sky.height=surface.height=Math.round(innerHeight*scale);
  drawStars();
  schedule();
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',resize);
resize();
