const kit=actor('kit',0x1152fa,0x182655,0,0)
world.fog.density=.017
const edgeLight=new T.DirectionalLight(0xffd188,3.4)
edgeLight.position.set(-3,2,-4);world.add(edgeLight)
function clearStage(){
 for(let a of Object.values(atlasCast))a.root.visible=false
 for(let a of Object.values(inventory))a.visible=false
}
function show(a,t,x,z,yaw,opts){
 a.root.visible=true; a.pose(t,x,z,yaw,opts); return a
}
function attach(o,a,s,x,y,z,scale=1,rot=0){
 o.visible=true;o.position.copy(a.sides[s].hand.position).add(V(x,y,z)).applyMatrix4(a.root.matrixWorld)
 o.rotation.set(0,a.root.rotation.y*.45,rot);o.scale.setScalar(scale)
}
function grad(top,mid,btm){
 return texture(1024,1024,(c,w,h)=>{
 let g=c.createLinearGradient(0,0,0,h)
 for(let [d,color] of [[0,top],[.61,mid],[1,btm]])g.addColorStop(d,color)
 c.fillStyle=g;c.fillRect(0,0,w,h)
 })
}
const screen=group(world),sh=ao(screen,0,.001,0,1.95,1.1,.72)
const studioBg=grad('#96d9ee','#f2fcf8','#a7dbf5')
function portrait(t,angle,mode){
 clearStage();screen.visible=true;world.background=studioBg;bg.visible=false
 sun.intensity=2.02;sky.intensity=1.7;fill.intensity=1.5
 const listening=mode===1,run=mode===2,neutral=mode===3
 let k=show(kit,t,0,0,angle,{walk:run?1:0,running:run,phase:run?t*3.3:0,lean:run?.21:0,nod:listening?-.06:.02,turn:neutral?0:-.13+.08*sin(2*t),tilt:neutral?0:listening?.12:-.042,shock:listening?.66:0,brow:neutral?0:listening?-.77:.52,sly:mode===0?.42:0,lookX:listening?.58:0,left:neutral||run?null:listening?[-.41,1.47,.08]:[-.54,1.08+.045*cos(3*t),.36],right:neutral||run?null:listening?[.38,.7,.23]:[.36,.68,.02]})
 if(mode===0)attach(inventory.key,k,0,0,.103,.035,1.14,.24+.095*sin(3*t))
 look(V(0,1.15,4.1),V(0,.944,0),30,1)
 render3(t)
}

