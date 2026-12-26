const projects=[
  ['mori','MORI','Tea house','GSAP','Cinematic','Take the visitor from a Japanese hillside through harvest, stone grinding, a café and the first pour of an iced matcha latte. Use a warm rice-paper background, forest green serif headlines and a pill-shaped chapter menu. Scrub a supplied film through six stops with GSAP ScrollTrigger. Pair every chapter with a journal entry. Finish with three drinks and interactive recipe cards.'],
  ['supercar','VELOCE','Automotive','Canvas','Cinematic','Design a launch page for a red concept supercar on a desert runway. Use the supplied exterior and cockpit footage as a reversible image sequence. Draw frames on canvas and preload a small neighborhood around the playhead. Overlay a black gradient, white italic display type and red technical details. Add chapter shortcuts, a gallery and a downloadable configuration card.'],
  ['orbita','ORBITA','Space exploration','WebGL','3D','Build an interactive Saturn expedition. Ray trace a banded sphere and its ring plane with a WebGL shader. Map scrolling to a continuous camera path through the cloud belts and icy rings, ending in eclipse. Use a star field, gold highlights and ivory serif headings. Add a four-stop flight plan and keyboard navigation.'],
  ['etale','Étale','Fragrance','Three.js','3D','Create a luxury fragrance reveal on a deep midnight blue stage. Model a fluted scallop shell and a luminous faceted crystal perfume bottle with Three.js. Tie the opening of the shell, lift and rotation of the bottle to one reversible scroll timeline. Use restrained cream typography, fine chapter markers and soft moving highlights.'],
  ['arch-residence','ARCH','Architecture','Three.js','3D','Build a private residence walkthrough on a wooded cliff. Move the camera from an exterior view into the lounge, library and terrace. Blend supplied architectural images with a procedural scene and reflective water. Use muted olive accents, generous margins, precise typography and a minimal contact action.'],
  ['turbofan-xray','AEROLAB','Engineering','Three.js','3D','Design an interactive engineering exhibit about a turbofan engine. Generate concentric fan stages, metallic blades and a cutaway shell with Three.js. Let scroll reveal the compressor, combustion chamber and turbine. Animate curved airflow paths through the assembly. Use an instrument-inspired interface with clear part labels and a reset control.']
].map(([id,name,subject,tech,type,brief])=>({
  id,name,subject,tech,type,
  prompt:'Create an original responsive '+subject.toLowerCase()+' landing page using '+tech+'. '+brief+' Support mouse, touch, keyboard and reduced motion. Keep controls visible on small screens. Deliver complete runnable source, asset paths and local setup instructions.',
  setup:['mori','orbita'].includes(id)?'Extract the ZIP and open index.html in a modern browser.':'Extract the ZIP. From its folder run npm install, then npm run dev.'
}));
const $=selector=>document.querySelector(selector);
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('fv-saved')||'[]').filter(id=>projects.some(p=>p.id===id)))}catch{}
let mode='Templates',filter='All',selected,promptView,timer;
const reels={mori:'flow-flight.mp4',supercar:'assets/feature-C3-cLtBT.mp4'};
function hoverPreview(card,id){
  if(!reels[id]||!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;
  const film=document.createElement('video');
  film.muted=true;
  film.playsInline=true;
  film.loop=true;
  film.preload='none';
  film.src='library/'+id+'/'+reels[id];
  card.querySelector('.cover').prepend(film);
  film.onplaying=()=>film.classList.toggle('playing',!film.paused);
  const stop=()=>{
    film.pause();
    film.classList.remove('playing');
  };
  card.onpointerenter=()=>film.play().catch(stop);
  card.onpointerleave=stop;
  card.addEventListener('click',stop);
}
function notify(message){
  clearTimeout(timer);
  $('#status').textContent=message;
  timer=setTimeout(()=>$('#status').textContent='',2600);
}
function render(){
  $('#saved span').textContent=saved.size;
  $('#library h2').textContent=mode==='Prompts'?'AI Prompts':mode;
  const search=$('input').value.trim().toLowerCase();
  document.querySelectorAll('.cover video').forEach(film=>film.pause());
  $('.cards').replaceChildren();
  const results=projects.filter(p=>(mode!=='Saved'||saved.has(p.id)) &&
    (filter==='All'||p.type===filter||p.tech===filter) &&
    [p.name,p.subject,p.tech,p.type,p.id].join(' ').toLowerCase().includes(search));
  $('.empty').hidden=results.length>0;
  $('.empty p').textContent=mode==='Saved'&&!saved.size?'Use the bookmark on any project to save it here.':'No matching projects.';
  for(const project of results){
    const card=document.createElement('article');
    const {name,id,tech,subject}=project;
    const action=mode==='Prompts'?'Read prompt':'Live preview';
    card.innerHTML=`<button class="open" aria-label="${action} — ${name}">
      <div class="cover"><img src="library/${id}.jpg" alt=""><span>${action} ↗</span></div>
      <strong>${name}</strong><small>${subject} · ${tech}</small></button>
      <button class="bookmark" aria-pressed="${saved.has(id)}" aria-label="Save ${name}">${$('#saved svg').outerHTML}</button>`;
    hoverPreview(card,id);
    const bookmark=card.querySelector('.bookmark');
    bookmark.onclick=()=>{
      if(saved.has(id))saved.delete(id);else saved.add(id);
      try{localStorage.setItem('fv-saved',JSON.stringify([...saved]))}catch{notify('Saved for this session only')}
      bookmark.setAttribute('aria-pressed',String(saved.has(id)));
      $('#saved span').textContent=saved.size;
      if(mode==='Saved')render();
    };
    card.querySelector('.open').onclick=()=>openProject(project,mode==='Prompts');
    $('.cards').append(card);
  }
}
let studio=false;
let brand='';
function openProject(project,asPrompt=false,custom=false){
  studio=custom;
  selected=project;
  promptView=asPrompt;
  $('dialog').showModal();
  detail();
}
function promptText(){
  if(!studio || !brand.trim())return selected.prompt;
  return 'Adapt this concept for the brand '+brand.trim()+'. Use its name throughout the interface. '+selected.prompt;
}
function detail(){
  $('#title').textContent=studio&&promptView?'Prompt Studio':selected.name;
  $('#download').href='library/'+selected.id+'.zip';
  $('#switch').textContent=promptView?'Live preview':studio?'Prompt Studio':'Read prompt';
  const url='library/'+selected.id+'/index.html';

  $('#panel').innerHTML=promptView?
    '<div class="brief"><h3>Build prompt</h3><p></p><h3>Run the template</h3><p></p></div>':
    `<iframe allowfullscreen title="${selected.name} preview" src="${url}"></iframe><a class="external" href="${url}" target="_blank" rel="noopener">Full screen ↗</a>`;
  if(promptView){
    if(studio){
      const fields=document.createElement('div');
      fields.className='builder';
      fields.innerHTML='<label>Template<select></select></label><label>Brand name<input maxlength="70" placeholder="Your brand"></label>';
      $('.brief').prepend(fields);
      const select=$('.builder select');
      projects.forEach(p=>select.add(new Option(p.name,p.id)));
      select.value=selected.id;
      select.onchange=()=>{
        selected=projects.find(p=>p.id===select.value);
        $('#download').href='library/'+selected.id+'.zip';
        $('.brief p').textContent=promptText();
        $('.brief p:last-child').textContent=selected.setup;
      };
      const input=$('.builder input');
      input.value=brand;
      input.oninput=()=>{
        brand=input.value;
        $('.brief p').textContent=promptText();
      };
    }
    $('.brief p').textContent=promptText();
    $('.brief p:last-child').textContent=selected.setup;
  }
}
$('#switch').onclick=()=>{promptView=!promptView;detail()};
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(promptText());
    $('#copy').textContent='Copied ✓';
    setTimeout(()=>$('#copy').textContent='Copy prompt',1800);
  }catch{
    promptView=true;
    detail();
    window.getSelection().selectAllChildren($('.brief p'));
    $('#copy').textContent='Press Ctrl+C';
  }
};
$('#close').onclick=()=>$('dialog').close();
$('dialog').onclose=()=>{$('#panel').replaceChildren();$('#copy').textContent='Copy prompt'};
for(const name of ['All','Cinematic','3D','GSAP','WebGL','Three.js','Canvas']){
  const button=document.createElement('button');
  button.textContent=name;
  button.onclick=()=>{
    filter=name;
    for(const item of $('.filters').children)item.setAttribute('aria-pressed',String(item===button));
    render();
  };
  $('.filters').append(button);
}
function browse(next,category="All"){
  mode=next;
  $('input').value='';
  Array.from($('.filters').children).find(button=>button.textContent===category).click();
  $('#library').scrollIntoView();
}
document.querySelectorAll('[data-mode]').forEach(link=>link.onclick=e=>{
  e.preventDefault();browse(link.dataset.mode);
});
$('#saved').onclick=()=>browse('Saved');
$('#reset').onclick=()=>browse('Templates');
$('input').oninput=render;
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!$('dialog').open&&e.target!==$('input')){
    e.preventDefault();$('#library').scrollIntoView();$('input').focus({preventScroll:true});
  }
});
$('.filters button').click();
document.querySelectorAll('[data-studio]').forEach(button=>{
  button.onclick=()=>openProject(selected||projects[0],true,true);
});
document.querySelectorAll('[data-category]').forEach(button=>{
  button.onclick=()=>browse('Templates',button.dataset.category);
});
const rail=$('.rail');
const motion=matchMedia('(prefers-reduced-motion: no-preference)');
const visibleSlides=new Set();
function syncReels(){
  for(const video of rail.querySelectorAll('video')){
    if(visibleSlides.has(video)&&motion.matches&&!document.hidden&&!$('dialog').open){
      video.play().catch(()=>{});
    }else video.pause();
  }
}
const visibility=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.intersectionRatio>.25)visibleSlides.add(entry.target);
    else visibleSlides.delete(entry.target);
  }
  syncReels();
},{threshold:[0,.25,.5]});
for(const index of [1,0,2,5,4,3]){
  const project=projects[index];
  const {id,name,subject}=project;
  const slide=document.createElement('button');
  slide.className='slide '+id;
  slide.setAttribute('aria-label','Preview '+name);
  const art=document.createElement(reels[id]?'video':'img');
  if(reels[id]){
    art.muted=true;
    art.playsInline=true;
    art.loop=true;
    art.preload='metadata';
    art.poster=id==='mori'?'library/mori/flow-poster.webp':'library/supercar/frames/000.webp';
    art.src='library/'+id+'/'+reels[id];
    visibility.observe(art);
  }else{
    art.alt='';
    art.src=id==='orbita'?'saturn.jpg':'library/'+id+'.jpg';
  }
  slide.append(art);
  if(index<3){
    const title=document.createElement('b');
    title.textContent=name;
    slide.append(title);
  }
  slide.insertAdjacentHTML('beforeend','<span class="caption">'+subject+'<i>↗</i></span>');
  slide.onclick=()=>openProject(project);
  rail.append(slide);
}
function shift(direction){
  const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
  const max=rail.scrollWidth-rail.clientWidth;
  let target=rail.scrollLeft+step*direction;
  if(direction>0 && rail.scrollLeft>=max-2)target=0;
  if(direction<0 && rail.scrollLeft<=2)target=max;
  rail.scrollTo({left:target,behavior:motion.matches?'smooth':'instant'});
}
$('#back').onclick=()=>shift(-1);
$('#ahead').onclick=()=>shift(1);
motion.addEventListener('change',syncReels);
document.addEventListener('visibilitychange',syncReels);
new MutationObserver(syncReels).observe($('dialog'),{attributes:true,attributeFilter:['open']});
