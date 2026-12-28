const P=Math.PI, TAU=P*2,{sin,cos,abs,min,max,sqrt,pow,floor}=Math, sat=x=>min(1,max(0,x)),ss=x=>sat(x)**2*(3-2*sat(x)),S=(t,a,b)=>ss((t-a)/(b-a)),mix=(a,b,x)=>a+(b-a)*x,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),UP=V(0,1,0);
let seed=1337;function rnd(){return (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296}const pick=a=>a[floor(rnd()*a.length)];
let W=+(new URLSearchParams(location.search).get('w')||1920),H=Math.round(W*9/16)
const R=new T.WebGLRenderer({powerPreference:'high-performance',antialias:false,preserveDrawingBuffer:true});
R.setSize(W,H);document.body.appendChild(R.domElement);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
let gl=R.getContext(),gpu=gl.getExtension("WEBGL_debug_renderer_info");console.log(gpu?gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL):'WebGL');
const world=new T.Scene(),cam=new T.PerspectiveCamera(36,16/9,.045,143),sky=new T.HemisphereLight(0xfffaff,0xf6d1dd,1.89),sun=new T.DirectionalLight(0xffedcc,2.12),fill=new T.DirectionalLight(0xb2dcff,.84);
world.add(sky,sun,sun.target,fill);fill.position.set(1,3,-4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-3.8,right:3.8,top:3.8,bottom:-3.8,near:1,far:45});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00029;sun.shadow.normalBias=.008;sun.shadow.radius=3;
world.fog=new T.FogExp2(0xffe3cd,.029);
const INK=0x240f48, FACE=0xfefeff,wood=0xad5537,cream=0xffe9b8,brass=0xffb229
function put(g,parent,x=0,y=0,z=0){g.position.set(x,y,z);parent.add(g);return g}
function group(p,...v){return put(new T.Group(),p,...v)}
let matBank=new Map,geoBank=new Map
const cached=(key,fn)=>{if(!geoBank.has(key))geoBank.set(key,fn());return geoBank.get(key)}
function mat(col,mode=0){
 if(col?.isMaterial)return col;let k=col+'_'+mode;
 if(!matBank.has(k)){
 let m=mode==1?new T.MeshBasicMaterial({color:col}):new T.MeshPhongMaterial({color:col,shininess:mode==2?35:7,specular:mode==2?0x49373c:0x09060c})
 if(col===FACE&&!mode){m.color.set(0xc4d5f4);m.emissive.set(0xa5a5b4)}
 matBank.set(k,m)}
 return matBank.get(k)
}
const flat=c=>mat(c,1),glaze=c=>mat(c,2);
const edges=new Map
function contour(w){
 if(!edges.has(w)){
 let m=new T.MeshBasicMaterial({color:INK,side:T.BackSide});
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vec3 norm=normalize(normalMatrix*normal);
 mvPosition.xyz += norm * ${(w*.82).toFixed(5)};
 gl_Position=projectionMatrix*mvPosition;`)};
 m.customProgramCacheKey=()=>''+w;edges.set(w,m)}
 return edges.get(w)
}
function mesh(p,geo,m,x,y,z,out=0){
 let o=put(new T.Mesh(geo,mat(m)),p,x,y,z);o.receiveShadow=o.castShadow=!o.material.isMeshBasicMaterial;
 if(out>0){let edge=new T.Mesh(geo,contour(out));o.add(edge)}
 return o
}
function ball(p,x,y,z,a,b,c,m,ed=0,res=32){let o=mesh(p,cached('b'+res,()=>new T.SphereGeometry(1,res,Math.max(9,res*2/3|0))),m,x,y,z,ed);o.scale.set(a,b,c);return o}
function box(p,x,y,z,a,b,c,m,r=0,ed=0){
 let o=mesh(p,r?cached([a,b,c,r].join(),()=>new RoundedBoxGeometry(a,b,c,2,r)):cached('cube',()=>new T.BoxGeometry),m,x,y,z,ed);if(!r)o.scale.set(a,b,c);return o}
function cyl(p,x,y,z,r,h,m,ed=0,rt=r,n=24){
 let o=mesh(p,cached('c'+[rt/r,n],()=>new T.CylinderGeometry(rt/r,1,1,n)),m,x,y,z,ed);o.scale.set(r,h,r);return o}
function tor(p,x,y,z,r,t,m,ed=0,n=40){return mesh(p,cached('t'+[r,t,n],()=>new T.TorusGeometry(r,t,8,n)),m,x,y,z,ed)}
function rod(p,a,b,r,m,e=0,rt=r,n=12){let o=cyl(p,0,0,0,r,1,m,e,rt,n);return line(o,V(...a),V(...b))}
function line(o,a,b){let d=b.clone().sub(a);o.position.lerpVectors(a,b,.5);o.scale.y=d.length();o.quaternion.setFromUnitVectors(UP,d.normalize());return o}
function tube(p,points,r,m,e=0,n=14){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>V(...v))),n,r,8,false),m,0,0,0,e)}
function texture(w,h,paint,srgb=true){let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);let tx=new T.CanvasTexture(c);if(srgb)tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx}
function plaque(p,x,y,z,width,height,txt,col='#fff6cd',bg='',f='bold 76px Georgia'){
 let w=768,h=Math.round(w*height/width);
 let map=texture(w,h,(c,w,h)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,w,h)}c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.font=f.replace('76',Math.round(h*.77));c.fillText(txt,w/2,h*.535,w*.96)})
 let o=mesh(p,new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z);return o
}
const smear=texture(128,128,(c,w,h)=>{let g=c.createRadialGradient(64,64,0,64,64,63);for(let [s,a] of [[0,.55],[.43,.26],[1,0]])g.addColorStop(s,'rgba(42,16,59,'+a+')');c.fillStyle=g;c.fillRect(0,0,128,128)})
function ao(p,x,y,z,w,d,alpha=.66){
 let o=mesh(p,cached('smear',()=>new T.PlaneGeometry()),new T.MeshBasicMaterial({map:smear,transparent:true,opacity:alpha,depthWrite:false}),x,y,z);o.rotation.x=-P/2;o.scale.set(w,d,1);o.renderOrder=1;return o}
function bake(g){
 g.updateMatrixWorld(true);let parts=new Map()
 g.traverse(o=>{if(!o.isMesh)return;let key=o.geometry.id+':'+o.material.id;if(!parts.has(key))parts.set(key,[]);parts.get(key).push(o)})
 let inv=g.matrixWorld.clone().invert(); g.clear()
 for(let arr of parts.values()){let a=arr[0],i=new T.InstancedMesh(a.geometry,a.material,arr.length);i.castShadow=a.castShadow;i.receiveShadow=a.receiveShadow;
 arr.forEach((o,j)=>i.setMatrixAt(j,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)));i.computeBoundingSphere();g.add(i)}
}
const bg=mesh(world,new T.SphereGeometry(96,36,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'uniform float night;varying vec3 p;void main(){float f=clamp(normalize(p).y*2.,0.,1.);vec3 lit=mix(vec3(.99,.88,.69),vec3(.105,.49,1.),pow(f,.64));vec3 dim=mix(vec3(.157,.049,.239),vec3(.006,.017,.084),pow(f,.61));gl_FragColor=vec4(mix(lit,dim,night),1.);}'}),0,0,0);bg.receiveShadow=bg.castShadow=false;bg.material.uniforms.night={value:0};
let rt=new T.WebGLRenderTarget(W,H,{samples:4,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)}),post=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
const U={pic:{value:rt.texture},depth:{value:rt.depthTexture},focus:{value:4},iris:{value:3},time:{value:0},stop:{value:0},burst:{value:0}}
const fragmentShader=`varying vec2 uvp;
uniform sampler2D pic, depth;
uniform float focus,iris,time,stop,burst;
float dist(vec2 p){return .045*143./(143.-texture2D(depth,p).r*(143.-.045));}
void main(){
 vec2 p=uvp;float d=dist(p);float coc=clamp(abs(d-focus)/d*iris,0.,15.);
 vec3 col=texture2D(pic,p).rgb;float weight=1.;
 if(coc>.58){
 vec2 dir=vec2(.81,.59);
 for(int i=0;i<13;i++){
 dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
 vec2 q=p+dir*vec2(.00052,.00093)*coc*sqrt((float(i)+.5)/13.);
 float k=step(d*.85,dist(q))*.92+.08;col+=texture2D(pic,q).rgb*k;weight+=k;
 }}
 col/=weight;
 float lumin=dot(col,vec3(.2126,.7152,.0722));
 col=mix(vec3(lumin),col,1.035-.105*stop);
 col*=mix(vec3(1.,1.,1.),vec3(.80,1.02,1.12),stop);
 col=mix(col,vec3(.78,1.,1.),burst*.60);
 col*=1.045-.19*dot(p-.5,p-.5);
 col+=vec3(.005,.001,.009)*pow(1.-lumin,5.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy+time,vec2(13.13,84.22)))*12637.32)-.5)*.013;
}`
post.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 uvp;void main(){uvp=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader})))
function look(pos,tar,fov,blur=4,roll=0,focus=0){cam.position.copy(pos);cam.up.set(0,1,0);cam.lookAt(tar);cam.rotateZ(roll);cam.fov=fov;cam.updateProjectionMatrix();U.focus.value=focus||pos.distanceTo(tar);U.iris.value=blur}
function render3(time,fx=0,fy=0,fz=0){
 bg.position.copy(cam.position);U.time.value=time;sun.target.position.set(fx,fy,fz);sun.position.set(fx-6,8+fy,5+fz);
 R.setRenderTarget(rt);R.render(world,cam);R.setRenderTarget(null);R.render(post,ortho)
}


