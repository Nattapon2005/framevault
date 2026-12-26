const chapters=[
  ['Origin','The hills, <br><em>at dawn.</em>','Our journey begins in Uji, where rows of tea follow the soft curves of the hills.','Before harvest, farmers shade the plants to encourage a deeper green and a smooth, savoury flavour.'],
  ['Harvest','The first <br><em>leaves.</em>','Step between the rows as the first tender shoots are gathered.','A basket fills slowly. Each handful carries the pale tips and soft young leaves of the spring flush.'],
  ['Craft','Between <br><em>stones.</em>','Steamed and dried tea leaves become a fine green powder in the mill.','After the stems and veins are removed, the remaining leaf flakes are called tencha. A slow stone mill grinds them into matcha.'],
  ['Café','Behind the <br><em>curtain.</em>','Follow the stone path beneath the green noren and into the tea house.','A split fabric curtain called a noren marks the entrance. Inside, the bowls are warmed and the tea is sifted.'],
  ['Ritual','A slow <br><em>pour.</em>','At the counter, fresh matcha flows into a glass of milk and ice.','For one bowl, sift 2 g of matcha. Add 60 ml of warm water and whisk briskly in a zigzag, just below the surface.'],
  ['Latte','One last <br><em>pour.</em>','Fresh matcha meets cold milk and ice in our signature iced latte.','Fill a glass with ice and 150 ml of cold milk. Slowly pour a freshly whisked bowl of matcha over the ice. Stir before the first sip.']
];
const $=selector=>document.querySelector(selector);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let active=-1,page=0,progress=0;
const dialog=$('dialog');
const tourEnd=()=>$('#tour').offsetHeight-innerHeight;
const recipes=[
  ['Iced Matcha Latte','Bright green tea, cold milk and a mellow finish.','Sift 2 g of matcha into a bowl. Whisk with 50 ml of warm water until foamy. Fill a glass with ice and 150 ml of cold milk. Pour the matcha over the milk and stir.'],
  ['Usucha','Light and grassy, with a savoury edge.','Warm a tea bowl, empty it and dry it. Sift in 2 g of matcha. Add 70 ml of water at 75°C. Whisk in short zigzags until a fine foam forms. Drink straight from the bowl.'],
  ['Matcha Oat Latte','Warm, silky and gently sweet from the oats.','Sift 2 g of matcha and whisk with 40 ml of warm water. Warm 160 ml of oat milk and froth it lightly. Pour it slowly into the tea, finishing with a spoonful of foam.']
];
const pageCount=chapters.length+recipes.length;
recipes.forEach(([name,taste],i)=>{
  const item=document.createElement('div');
  item.className='drink';
  item.style.setProperty('--panel',i*50+'%');
  item.innerHTML='<div class="drinkArt"></div><h3>'+name+'</h3><p>'+taste+'</p><button>View recipe <span aria-hidden="true">↗</span></button>';
  const button=item.querySelector('button');
  button.setAttribute('aria-label','View recipe for '+name);
  button.onclick=()=>openJournal(chapters.length+i);
  $('#drinks').append(item);
});
function reveal(elements, x, y, stagger){
  if(reduced.matches)return;
  elements.forEach((element,i)=>{
    element.animate([
      {opacity:.15,transform:'translate('+x+'px,'+y+'px)'},
      {opacity:1,transform:'translate(0,0)'}
    ],{duration:490,delay:i*stagger,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
  });
}
const menuObserver=new IntersectionObserver(entries=>{
  const visible=entries.filter(entry=>entry.isIntersecting).map(entry=>entry.target);
  visible.forEach(item=>menuObserver.unobserve(item));
  reveal(visible,0,32,90);
},{threshold:.12});
document.querySelectorAll('.menuHeading,.drink').forEach(item=>menuObserver.observe(item));
function showMenu(){
  stop();
  $('#menuTitle').focus({preventScroll:true});
  $('#menu').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
}
$('#menuLink').onclick=showMenu;
$('#origin').onclick=()=>openJournal(0);
$('#restart').onclick=()=>{go(0);$('#home').focus({preventScroll:true})};
let tour;
function stop(){
  tour?.kill();
  tour=null;
  $('#play').textContent='▷ Play tour';
}
$('#play').onclick=()=>{
  if(tour)return stop();
  const end=tourEnd();
  const cursor={y:scrollY>=end-4?0:scrollY};
  $('#play').textContent='Ⅱ Pause tour';
  tour=gsap.to(cursor,{y:end,duration:28*(1-cursor.y/end),ease:'none',
    onUpdate:()=>scrollTo(0,cursor.y),onComplete:stop});
};
for(const type of ['wheel','touchstart','keydown']){
  addEventListener(type,event=>{if(tour && !event.target.closest?.('#play'))stop()},{passive:true});
}
function go(index){
  stop();
  scrollTo({top:tourEnd()*index/5,behavior:reduced.matches?'instant':'smooth'});
}
chapters.forEach(([name],index)=>{
  for(const selector of ['nav','aside']){
    const button=document.createElement('button');
    button.setAttribute('aria-label',name);
    if(selector==='nav')button.textContent=name;
    button.onclick=()=>go(index);
    $(selector).append(button);
  }
});
function caption(target,index){
  const [name,title,copy,detail]=chapters[index];
  const journal=target==='section';
  $(target+' small').textContent='0'+(index+1)+' / '+name;
  $(target+(journal?' h2':' h1')).innerHTML=journal?title.replace('<br>',''):title;
  $(target+' p').textContent=journal?detail:copy;
  const art=$(journal?'.art':'#poster');
  art.style.setProperty('--x',index%2*100+'%');
  art.style.setProperty('--y',Math.floor(index/2)*50+'%');
}
function turn(index){
  const direction=Math.sign(index-page);
  page=(index+pageCount)%pageCount;
  const recipe=page-chapters.length;
  $('.art').classList.toggle('recipe',recipe>=0);
  if(recipe>=0){
    const [name,,method]=recipes[recipe];
    $('.art').style.setProperty('--panel',recipe*50+'%');
    $('section small').textContent='Tea journal / One serving';
    $('section h2').textContent=name;
    $('section p').textContent=method;
  }else{
    caption('section',page);
    if(page===0){
      $('section small').textContent='Uji · Kyoto, Japan';
      $('section p').textContent='Our story begins in Uji, south of Kyoto. Before the spring harvest, growers shade the rows of tea to bring out a smooth, savoury taste. Turn the page to follow the leaves from the basket to the stone mill.';
    }
  }
  dialog.scrollTop=0;
  if(dialog.open)reveal(document.querySelectorAll('.art,section small,section h2,section p'),direction*18,0,30);
}
function openJournal(index){
  stop();
  turn(index);
  dialog.showModal();
}
$('#book').onclick=()=>openJournal(active);
$('#close').onclick=()=>dialog.close();
$('#prev').onclick=()=>turn(page-1);
$('#forward').onclick=()=>turn(page+1);
$('#home').onclick=()=>go(0);
$('#next').onclick=()=>active===5?showMenu():go(active+1);
addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  const step=event.key==='ArrowRight'?1:-1;
  if(dialog.open)turn(page+step);
  else if(scrollY<=tourEnd())go(Math.max(0,Math.min(5,active+step)));
});
function update(value){
  progress=reduced.matches?Math.round(value):value;
  const index=Math.round(progress);
  if(active!==index){
    const direction=Math.sign(index-active);
    active=index;
    caption('article',index);
    reveal(document.querySelectorAll('article small,article h1,article p'),0,direction*15,40);
    ambience.scene(index);
    $('#next span').textContent=index===5?'Explore the menu':index?'Next stop':'Scroll to begin';
    document.querySelectorAll('nav button,aside button').forEach((button,i)=>button.setAttribute('aria-current',String(i%6===index)));
  }
  $('article').style.opacity=1-.55*Math.pow(Math.abs(progress-index)*2,4);
  window.drawWorld?.(progress);
}
update(0);
gsap.registerPlugin(ScrollTrigger);
const flight={time:0};
gsap.to(flight,{time:5,ease:'none',onUpdate:()=>update(flight.time),scrollTrigger:{start:0,end:tourEnd,scrub:reduced.matches?true:.32}});
// Scroll World seek coalescing: apply only the newest target after each decode.
const film=$('video');
const flowStops=[0,12,21,28,32,34.8];
const previewStops=[0,75,135,195,255,330].map(frame=>frame/24);
let usingPreview=false;
let painted=film.readyState>=2;
function refresh(){
  if(film.readyState>=2)painted=true;
  film.hidden=!painted;
  $('#poster').hidden=painted;
  if(film.seeking || !film.duration || film.error)return;
  const i=Math.min(4,Math.floor(progress));
  const stops=usingPreview?previewStops:flowStops;
  const seconds=stops[i]+(stops[i+1]-stops[i])*(progress-i);
  const target=Math.min(film.duration-1/24,Math.round(seconds*24)/24);
  if(Math.abs(film.currentTime-target)>.019)film.currentTime=target;
}
window.drawWorld=refresh;
for(const event of ['loadeddata','seeked','canplay'])film.addEventListener(event,refresh);
film.addEventListener('error',()=>{
  painted=false;
  if(!usingPreview){
    usingPreview=true;
    film.src='flight.mp4';
  }
  refresh();
});
refresh();
if(location.protocol==='file:'){
  film.src='flow-flight.mp4';
}else{
  fetch('flow-flight.mp4').then(response=>{
    if(!response.ok)throw Error('Missing film');
    return response.blob();
  }).then(blob=>{
    film.src=URL.createObjectURL(blob);
  }).catch(()=>{film.src='flow-flight.mp4'});
}
