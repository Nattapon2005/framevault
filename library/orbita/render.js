const sky = document.querySelector('#stars');
const surface = document.querySelector('#space');
const gl = surface.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:false});
function drawStars(){
  const ctx=sky.getContext('2d');
  let seed=1921;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<sky.width*sky.height/440;i++){
    const x=random()*sky.width, y=random()*sky.height;
    const r=.23+random()**9*1.25;
    ctx.fillStyle='rgba(255,246,226,'+(.12+random()*.8)+')';
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    if(r>1.35){
      const glow=ctx.createRadialGradient(x,y,0,x,y,8);
      glow.addColorStop(0,'#ffdcb990');glow.addColorStop(1,'#ffc68900');
      ctx.fillStyle=glow;ctx.fillRect(x-8,y-8,16,16);
    }
  }
}
function makeRenderer(){
  if(!gl) return fallback;
  const program=gl.createProgram();
  function shader(type,code){
    const part=gl.createShader(type);
    gl.shaderSource(part,'#version 300 es\n'+code);
    gl.compileShader(part);
    if(!gl.getShaderParameter(part,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(part));
    gl.attachShader(program,part);
  }
  shader(gl.VERTEX_SHADER,`
  void main(){
    vec2 point=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
    gl_Position=vec4(point,0.,1.);
  }`);
  shader(gl.FRAGMENT_SHADER,`
  precision highp float;
  uniform vec2 size;
  uniform float travel;
  out vec4 pixel;
  float hash(float x){return fract(sin(x*13.719)*4315.31);}
  float noise(float x){
    float i=floor(x),f=fract(x);
    return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));
  }
  float rock(float r){
    float edges=smoothstep(1.1,1.39,r)*(1.-smoothstep(2.21,2.29,r));
    float gap=smoothstep(.026,.036,abs(r-1.951));
    float dust=.44+.28*noise(r*51.)+.21*noise(r*410.)+.14*noise(r*1730.);
    return edges*gap*dust*(r<1.51?.45:1.)*(r>2.?.73:1.);
  }
  void main(){
    float p=travel;
    bool portrait=size.x/size.y<.8;
    float approach=smoothstep(0.,1.4,p);
    float leave=smoothstep(1.55,3.,p);
    float distanceZ=mix(portrait?4.75:3.6,1.69,approach)+leave*2.85;
    float tilt=.37-.6*smoothstep(.38,1.78,p)+.48*leave;
    float roll=.39+.25*sin(p*1.95);
    vec3 pole=vec3(-sin(roll)*cos(tilt),cos(roll)*cos(tilt),sin(tilt));
    vec2 offset=portrait?vec2(0.,.18):vec2(.195,-.005);
    vec2 uv=(gl_FragCoord.xy-size*(.5+offset))/(portrait?size.x:size.y);
    vec3 eye=vec3(0.,0.,distanceZ);
    vec3 ray=normalize(vec3(uv,-1.14));
    float phase=.38-.32*p-.77*smoothstep(1.,2.5,p);
    vec3 sun=normalize(vec3(-cos(phase),.54,sin(phase)));
    sun=normalize(mix(sun,vec3(-.035,.05,-1.),smoothstep(2.,3.,p)));
    float along=dot(ray,eye);
    float impact=length(eye-ray*along);
    float hit=1e5;
    vec4 base=vec4(0.);
    float grain=hash(gl_FragCoord.x+gl_FragCoord.y*317.);
    if(impact<1.){
      hit=-along-sqrt(1.-impact*impact);
      vec3 normal=normalize(eye+ray*hit);
      float band=dot(normal,pole);
      float lat=band+.002*sin(45.*normal.x+band*8.)+.001*noise(100.*normal.y);
      float pattern=.68+.25*noise(lat*16.)+.13*noise(lat*48.)+.07*noise(lat*294.)+.032*noise(lat*790.);
      vec3 gas=mix(vec3(.82,.55,.34),vec3(1.,.91,.73),noise(lat*9.))*pattern;
      gas=mix(gas,vec3(.47,.47,.45),smoothstep(.65,1.,abs(lat))*.63);
      float light=dot(normal,sun);
      float shadowZ=-band/dot(sun,pole);
      float shadow=shadowZ>0.?rock(length(normal+sun*shadowZ)):0.;
      float rim=pow(1.-max(0.,-dot(normal,ray)),3.);
      vec3 lit=gas*(.045+1.2*pow(max(0.,light),.61)*(1.-shadow*.77));
      lit+=vec3(1.,.71,.38)*rim*(.18+max(0.,light));
      base=vec4(lit+vec3(.012,.014,.021)+.018*(grain-.5),1.);
    }else{
      float glow=exp(-14.*(impact-1.))*(.25+.48*leave);
      base=vec4(1.,.67,.34,glow);
    }
    // Intersect the sightline with the ring plane, including its shadowed arc.
    float t=-dot(eye,pole)/dot(ray,pole);
    if(t>0. && t<hit){
      vec3 point=eye+t*ray;
      float r=length(point);
      if(r>1.1 && r<2.29){
        float density=rock(r);
        float shade=dot(point,sun)<0.?smoothstep(.94,1.04,length(cross(point,sun))):1.;
        vec3 dust=mix(vec3(.58,.42,.3),vec3(1.,.91,.73),noise(r*32.));
        vec3 ring=dust*(density+.28)*(.12+.88*shade)+.05*(grain-.5);
        float alpha=min(1.,density*1.24)*smoothstep(0.,.32,t);
        float opacity=alpha+base.a*(1.-alpha);
        base=vec4(mix(base.rgb,ring,alpha/max(.001,opacity)),opacity);
      }
    }
    pixel=base;
  }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const size=gl.getUniformLocation(program,'size');
  const travel=gl.getUniformLocation(program,'travel');
  return progress=>{
    gl.viewport(0,0,surface.width,surface.height);
    gl.uniform2f(size,surface.width,surface.height);
    gl.uniform1f(travel,progress);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}
function fallback(progress){
  surface.style.background='radial-gradient(circle at 68% 40%,#ebc088, #6c4424 14%,#16141a 24%,transparent 24.2%)';
  surface.style.transform='scale('+(1+Math.sin(progress*Math.PI/3)*.45)+')';
}
const render=makeRenderer();
