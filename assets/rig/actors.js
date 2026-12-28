// Atlas. Costumes attach to the head or body. Props are independently choreographed.
const atlasCast=(()=>{
 const people={M:kit},both=[-1,1],ivory=0xfff1d1,ink=0x172750,red=0xde2043,
 gold=0xffc437,green=0x056449,salt=0xc7d1df,chestnut=0x572638,teal=0x018f98,pink=0xf36998
 const sizes={M:1,B:1.03,F:.78,G:1.05,A:1.10,R:1.14,D:1.07,L:.72,V:1.09,E:1.04,1:.88,2:.96,3:1.01,4:1.06,5:1.11,6:.93}

 // Kit's dark pocket always stays under the yellow chest insignia.
 box(kit.body,0,.108,.185,.321,.112,.021,0x0754dc,.01,.002)
 for(let s of both)rod(kit.body,[s*.10,.163,.2],[s*.154,.096,.20],.007,0x51beff)
 function make(id,coat,pants,hair,style=6,kind='extra'){
   const w=people[id]=actor(kind,coat,pants,hair,style,sizes[id])
   if(kind==='extra'&&isNaN(+id))for(const q of w.sides){
     ball(q.hand,-.055*q.s,-.003,.025,.034,.048,.033,FACE,.0048,18).rotation.z=-.55*q.s
     for(let a of both)stroke(q.hand,[[a*.019,.033,.055],[a*.019,.049,.047],[a*.016,.069,.013]],.0027,flat(0x6c527e))
   }
   return w
 }
 function band(g,y,rad,h,c,r2=rad){let o=cyl(g,0,y,0,rad,h,c,.006,r2,40);o.scale.z*=.977;return o}
 function front(g,x,y,w,h,c,z=.183){return box(g,x,y,z,w,h,.022,c,.008,.002)}
 function stud(g,x,y,c=brass,z=.202,r=.016){return ball(g,x,y,z,r,r,.009,c,.002,12)}
 function peak(h,top,visor,accent,sail=false){
   ball(h,0,.316,-.024,.36,.143,.35,top,.009)
   band(h,.256,.331,.113,top,sail?.383:.336)
   band(h,.216,.329,.047,visor)
   ball(h,0,.192,.265,.274,.022,.177,visor,.006).rotation.x=.079
   tube(h,[[-.214,.228,.252],[0,.214,.339],[.214,.228,.252]],.009,accent)
   stud(h,0,.296,accent,.368,.048)
   stud(h,0,.296,visor,.379,.025)
 }
 function sleeves(w,c,cuff){
   for(let s of w.sides){
     for(let key of ['arm','fore','el','sh','yoke'])s[key].material=mat(c)
     s.cuff.material=mat(cuff)
   }
 }
 function lapel(b,c){
   for(const s of both)front(b,.069*s,.356,.056,.208,c,.199).rotation.z=-.569*s
 }
 function animate(w,fn){
  const raw=w.pose
  w.pose=(t,x,z,yaw,o={})=>{let data=raw(t,x,z,yaw,o);fn(t,o);w.root.updateMatrixWorld(true);return data}
 }
 // Mina. Red pompom beanie, braids and yellow boots.
 {
   const w=make('F',0xffb511,0x36305e,0x502135,6,'nia'),h=w.head,b=w.body
   const hat=w.hat=group(h),ruby=0xf33136
   ball(hat,0,.265,-.019,.361,.247,.356,ruby,.009)
   band(hat,.216,.368,.107,0xe92037,.354)
   band(hat,.181,.368,.012,0xff6045)
   for(let j=-11;j<=11;j++){
     let a=j*TAU/24
     rod(hat,[.369*sin(a),.193,.36*cos(a)],[.36*sin(a),.253,.351*cos(a)],.005,0xb21228)
   }
   ball(hat,-.12,.507,.031,.105,.103,.105,cream,.007)
   for(let j=0;j<6;j++)ball(hat,-.12+.074*cos(j*TAU/6),.509+.076*sin(j*TAU/6),.023,.047,.052,.062,cream,0,14)
   const braids=both.map(s=>{
    let g=group(h,s*.272,.03,-.019)
    for(let i=0;i<3;i++)ball(g,.066*s+i*.011*s,-.102*i,0,.068-i*.007,.097,.104-i*.018,0x502135,.006,16)
    ball(g,.092*s,-.222,0,.061,.03,.073,red,.003)
    return g
   })
   for(const q of w.sides){q.foot.children[3].material=mat(0xffc117);q.foot.children[4].material=mat(0xffd734);q.cuff.material=mat(0xffef97);cyl(q.foot,0,.058,0,.102,.13,0xffc117,.005,.109);cyl(q.foot,0,.12,0,.112,.032,0xffe565,.004)}
   for(const y of [.174,.32])box(b,0,y,y>.2?.217:.231,.132,.027,.026,0xffee9a,.012,.002)
   animate(w,(t,o)=>{hat.visible=!o.hatOff;braids.forEach((q,i)=>{q.rotation.z=.11*both[i]+.09*sin(t*4.2+i*.4)+.20*(o.walk||0)*sin(P*(o.phase||0))})})
 }
 // Basile. Freestanding round frames with temples, curls and varsity piping.
 {
   const w=make('B',0x8e1941,0x322554,0x552221),b=w.body,h=w.head,g=group(h)
   sleeves(w,ivory,0x711439)
   for(let j=-3;j<=3;j++){
     let x=j*.095
     ball(g,x,.309-.012*j*j,.121-.008*j*j,.119,.115,.131,j%2?0x572331:0x693129,.006,18)
   }
   for(let s of both){
     ball(g,s*.313,.129,.091,.061,.091,.097,0x592031,.005)
     tor(h,s*.128,-.014,.363,.104,.010,0x321a38,.002)
     tube(h,[[s*.232,-.01,.362],[s*.335,.004,.122],[s*.337,-.025,.01]],.009,0x321a38)
     front(b,.127*s,.118,.107,.019,ivory).rotation.z=.62*s
   }
   tube(h,[[-.026,0,.363],[0,.013,.364],[.026,0,.363]],.01,0x321a38)
   front(b,0,.239,.018,.421,ivory)
   for(let j=0;j<4;j++)stud(b,0,.092+j*.098)
   front(b,.137,.291,.077,.096,0xffcd4a)
   front(b,.137,.291,.036,.051,0x9c163b,.197)
   animate(w,(t,o)=>g.position.y=.007*sin(4.1*t)+.018*(o.walk||0)*cos(2*P*(o.phase||0)-.6))
 }
 return people
})()