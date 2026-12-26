// Filtered wind, bamboo strokes and short glass resonances.
const ambience=(()=>{
  const button=document.querySelector('#sound');
  let context,volume,wind,filter,noise,timer;
  let enabled=false,visible=true,chapter=0;
  function init(){
    context=new AudioContext();
    volume=context.createGain();
    volume.gain.value=0;
    volume.connect(context.destination);
    noise=context.createBuffer(1,context.sampleRate*5,context.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    filter=context.createBiquadFilter();
    filter.type='lowpass';
    wind=context.createBufferSource();
    wind.buffer=noise;
    wind.loop=true;
    wind.connect(filter).connect(volume);
    wind.start();
    const breeze=context.createOscillator();
    breeze.frequency.value=.16;
    const depth=context.createGain();
    depth.gain.value=90;
    breeze.connect(depth).connect(filter.frequency);
    breeze.start();
  }
  function cue(){
    const ice=chapter===5;
    const now=context.currentTime;
    const gain=context.createGain();
    const source=ice?context.createOscillator():context.createBufferSource();
    if(ice){
      source.frequency.value=1350+Math.random()*900;
      source.connect(gain);
    }else{
      source.buffer=noise;
      const band=context.createBiquadFilter();
      band.type='bandpass';
      band.frequency.value=chapter===4?3400:750;
      source.connect(band).connect(gain);
    }
    gain.connect(volume);
    gain.gain.setValueAtTime(0,now);
    gain.gain.linearRampToValueAtTime(ice ? .21:.42,now+(ice ? .003:.08));
    gain.gain.exponentialRampToValueAtTime(.0001,now+.35);
    source.start(now);
    source.stop(now+.36);
    timer=setTimeout(cue,ice?1900+Math.random()*1700:chapter===4?280:940);
  }
  function sync(){
    clearTimeout(timer);
    if(!context)return;
    const playing=enabled && visible && !document.hidden;
    filter.frequency.setTargetAtTime([650,840,350,220,280,190][chapter],context.currentTime,.2);
    volume.gain.setTargetAtTime(playing ? .17:0,context.currentTime,.06);
    if(playing && [2,4,5].includes(chapter))cue();
  }
  button.onclick=async()=>{
    try{
      if(!context)init();
      await context.resume();
      enabled=!enabled;
      button.textContent=enabled?'Sound on':'Sound off';
      button.setAttribute('aria-pressed',String(enabled));
      sync();
    }catch{
      button.textContent='Audio unavailable';
      button.disabled=true;
    }
  };
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    sync();
  }).observe(document.querySelector('#tour'));
  document.addEventListener('visibilitychange',sync);
  return {scene(index){chapter=index;sync()}};
})();
