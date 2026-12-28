const milk=0xfbf6ff, tan=0xffdecf, dark=flat(INK),navy=0x163562,orange=0xff4b19,honey=0xffbc08,denim=0x194c89
function fringe(p,col,style){
 let g=group(p),faceWidth=.356
 let verts=[],idx=[]
 for(let j=0;j<=14;j++)for(let i=0;i<=48;i++){
 let a=TAU*i/48,u=cos(a),rim=.98+(.92-.88*u)*.57+.07*cos(a*4+.5),b=.001+rim*j/14;
 verts.push(.365*sin(b)*sin(a),.374*cos(b)+.008,.355*cos(a)*sin(b))
 let q=j*49+i;if(i*j)idx.push(q-50,q-49,q,q-50,q,q-1)}
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals()
 let cap=mesh(g,geo,col,0,0,0,.009);cap.material=cap.material.clone();cap.material.side=T.DoubleSide
 if(style===0){
 for(let s of [-1,1]){let t=ball(g,s*.305,.135,.079,.058,.137,.103,col,.008);t.rotation.z=-s*.36}
 let tuft=group(g,0,.255,.024)
 for(let [x,y,z,rx,ry,rz,a] of [[-.19,.035,.161,.13,.068,.09,.31],[-.021,.056,.134,.22,.091,.109,.24],[.136,.049,.132,.185,.085,.111,-.29],[.198,.008,.167,.136,.056,.094,-.36],[-.145,.124,.04,.139,.046,.092,-.38]]){
 let o=ball(tuft,x,y,z,rx,ry,rz,col,.007);o.rotation.z=a}
 for(let j=0;j<2;j++)tube(g,[[-.267,.191+.036*j,.17],[-.215,.204+.039*j,.24],[-.159,.217+.04*j,.252]],.014,brass,.004)
 tube(tuft,[[-.108,.102,.225],[-.022,.116,.215],[.07,.105,.214]],.007,0x676091)
 return tuft}
 if(style===1||style===3){
 for(let s of [-1,1]){
 ball(g,s*.299,-.054,.036,.096,.312,.189,col,.009).rotation.z=s*.087
 ball(g,s*.17,.24,.149,.191,.089,.123,col,.009).rotation.z=-.49*s}
 ball(g,0,-.062,-.19,.35,.34,.226,col,.01)
 if(style===1){
 let pin=group(g,.255,.185,.218)
 for(let i=0;i<5;i++)ball(pin,.044*cos(i*TAU/5),.044*sin(i*TAU/5),0,.032,.034,.022,cream,.004)
 ball(pin,0,0,.018,.031,.031,.023,honey)}
 }else if(style===2){
 for(let j=-2;j<3;j++)ball(g,j*.108,.303-.036*abs(j),.044,.135,.104,.163,col,.008,14)
 }else if(style===4)ball(g,.215,.294,-.145,.156,.146,.15,col,.009,12)
 return null
}
function makeFace(g,kind,hair,style){
 let white=ball(g,0,0,0,.351,.348,.341,FACE,.010,52),eyes=[]
 let lead=kind==='kit',tuft=lead?null:fringe(g,hair,style)
 if(lead){
 white.scale.set(.37,.341,.347)
 for(let s of [-1,1]){
 let pad=group(g,s*.339,-.022,-.012);pad.rotation.z=s*.12
 ball(pad,0,0,0,.066,.108,.098,0x17285e,.008)
 ball(pad,s*.032,0,0,.045,.084,.076,0x10eaff,.005)
 ball(pad,s*.06,0,0,.021,.055,.052,0x162b66)
 let halo=tor(pad,s*.078,0,0,.036,.0035,flat(0x18eaff));halo.rotation.y=P/2
 let dots=group(g);dots.rotation.y=s*.604
 for(let i=0;i<3;i++){let x=s*(i-1)*.025;ball(dots,x,i===1?-.066:-.087,.344+.004*(i===1),.009,.009,.01,flat(0x0baad8))}
 }}
 
 for(let s of [-1,1]){
 let pivot=group(g);pivot.rotation.y=s*.345
 let eye=group(pivot,0,-.012,lead?.329:.321)
 ball(eye,0,0,.013,.059,.077,.016,dark)
 ball(eye,0,-.034,.026,.035,.025,.006,flat(lead?0x01bfe7:0x5c3993))
 ball(eye,-.016,.024,.032,.016,.019,.007,flat(0xfffdfc))
 ball(eye,.018,-.026,.034,.006,.007,.004,flat(0xfef9ff))
 let brow=group(pivot,0,.103,.325)
 tube(brow,[[-.071,-.006,-.005],[0,.009,.004],[.071,-.002,-.005]],.016,dark)
 for(let a of [-1,1])ball(brow,.071*a,-.004,-.005,.015,.014,.015,dark)
 let closed=tube(pivot,[[-.065,-.015,.331],[0,.014,.342],[.065,-.015,.331]],.012,dark)
 if(lead){closed.position.z=.009;eye.scale.x=1.03}
 let cheek=ball(pivot,s*.043,-.097,.324,.047,.015,.003,flat(kind=='nia'?0xffb2b4:0xffd8d6))
 cheek.rotation.x=.27;cheek.visible=!lead
 if(kind==='nia')tube(eye,[[s*.04,.019,.018],[s*.065,.025,.01],[s*.082,.044,0]],.009,dark)
 eyes.push({s,eye,brow,closed})
 }
 let smile=tube(g,[[-.06,-.106,.322],[0,-.137,.317],[.06,-.106,.322]],.012,dark)
 smile.position.z=lead?.006:0;let smirk=tube(g,[[-.058,-.113,.329],[-.01,-.124,.325],[.045,-.112,.33],[.07,-.085,.33]],.011,dark);let worried=tube(g,[[-.049,-.138,.313],[0,-.116,.325],[.049,-.138,.313]],.011,dark)
 let talk=group(g,0,kind==='dad'?-.156:-.135,kind==='dad'?.307:.32);talk.rotation.x=.31
 ball(talk,0,0,0,.065,.058,.012,dark)
 ball(talk,.003,-.025,.01,.041,.018,.005,flat(0xff7287))
 ball(talk,0,.03,.01,.037,.009,.004,flat(0xfff7ee))
 if(kind==='dad'||(kind=='extra'&&style==4)){for(let s of [-1,1])tor(g,s*.125,-.005,.364,.096,.008,dark);box(g,0,.004,.366,.052,.014,.014,dark)}
 return function(t,opt){
 let {lookX=0,lookY=0,brow=0,shock=0,open=0,sad=0,shut=0,blink=1,phase=0}=opt
 if(tuft)tuft.rotation.z=.04*sin(phase*2-.75)+.027*sin(3.4*t)
 let bl=shut||blink*max(0,1-abs(((t+1.18)%3.27)-1.8)/.101);
 for(let {s,eye,brow:b,closed} of eyes){
 let wink=opt.wink&&s<0; b.position.y=.104+shock*.035+s*brow*.021+.004*sin(t*3.15)
 b.position.z=(lead?.345:.338)-b.position.y*.212+.004*abs(brow)
 b.rotation.z=s*(.13-.44*sad)+brow*.32
 eye.position.x=lookX*.026;eye.position.y=(lead?-.003:-.018)+lookY*(lead?.013:.024)
 eye.scale.y=(1+shock*.15-.38*(opt.sly||0))*(1-.94*bl);eye.visible=!wink&&bl<.79;closed.visible=!eye.visible}
 let speak=open>.075||shock>.48;
 talk.visible=speak;smile.visible=!speak&&sad<.5;worried.visible=!speak&&!smile.visible
 smirk.visible=smile.visible&&opt.sly>.35;if(smirk.visible)smile.visible=false;talk.scale.set(.55+.404*open,.248+(lead?.468:.614)*open+.201*shock,1)
 }}
function shoe(p,s,c,mini=false){
 let g=group(p)
 box(g,0,-.1055,.045,.187,.035,.324,dark,.016)
 box(g,0,-.085,.045,.188,.055,.326,0xfff4e9,.025,.007)
 box(g,0,-.062,.047,.187,.019,.324,navy,.009)
 box(g,0,-.008,.031,.179,.115,.285,c,.049,.008)
 ball(g,0,-.026,.132,.09,.054,.074,milk,.006)
 if(!mini)for(let j=0;j<2;j++)box(g,0,.048-j*.008,.055+j*.035,.117,.011,.018,milk,.005)
 if(c===0x1162eb){for(let j=0;j<3;j++)box(g,s*.089,-.012,-.045+j*.03,.01,.056,.013,0x3af9ff,.004).rotation.x=.43}
 return g
}
function joint(a,b,hint,L1,L2){
 let u=b.clone().sub(a),d=max(.01,u.length());u.divideScalar(d)
 let proj=(d*d+L1*L1-L2*L2)/(2*d)
 hint.addScaledVector(u,-hint.dot(u)).normalize()
 return a.clone().addScaledVector(u,proj).addScaledVector(hint,sqrt(max(.00013,L1*L1-proj*proj)))
}
function actor(kind='extra',color=orange,legs=navy,hair=0x21183c,style=0,size=1){
 const hero=kind==='milo',ni=kind==='nia',simple=kind==='extra'
 let lead=kind==='kit';let root=group(world);root.scale.setScalar(size)
 let body=group(root),head=group(body,0,.836,0),sides=[]
 let face=makeFace(head,kind,hair,style)
 if(!ni)box(body,0,.238,0,.483,.551,.349,color,.106,.011)
 if(ni){
 // Shape the entire coat as a single continuous flared shell. Keep the hem on its surface.
 const profile=[[0,-.096],[.27,-.096],[.291,-.095],[.302,-.087],[.304,-.075],[.302,-.055],[.281,.074],[.252,.239],[.247,.343],[.244,.414],[.233,.461],[.207,.487],[.178,.504],[0,.51]]
 const coat=mesh(body,new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),56),color,0,0,0,.010)
 coat.scale.z=.765
 const hem=tor(body,0,-.056,0,.3005,.012,cream,0,56);hem.scale.y=.765;hem.rotation.x=P/2
 ball(body,0,.443,-.145,.36,.252,.254,color===0xffb511?0xe89309:0x087277,.012)}
 else{
 box(body,0,.042,0,.5,.09,.36,color,.042,.009)
 if(hero||(!lead&&style%2))box(body,0,.156,0,.497,.074,.371,milk,.023,.004)}
 ball(body,0,.48,-.065,.29,.118,.227,hero?0xda3312:color,.009)
 if(lead){
 ball(body,0,.407,-.188,.292,.169,.171,0x15479d,.008)
 box(body,0,.04,.003,.51,.067,.373,0x123286,.029,.004)
 box(body,0,.04,.004,.514,.02,.379,0x30deff,.008)
 for(let k of [-1,1]){
 tube(body,[[k*.079,.464,.129],[k*.094,.393,.182],[k*.118,.319,.185]],.012,0x5afffd,.003)
 ball(body,k*.118,.311,.185,.014,.023,.015,brass,.002)
 tube(body,[[k*.201,.078,.18],[k*.126,.159,.184],[k*.084,.164,.184]],.009,0x133287,.001)
 }
 ball(body,0,.246,.177,.089,.089,.02,0x102c84,.006)
 tor(body,0,.246,.186,.091,.004,0x46bffb)
 let bolt=new T.Shape; [[.004,.064],[-.045,-.008],[-.005,-.008],[-.02,-.063],[.043,.009],[.007,.008],[.031,.064]].forEach(([x,y],j)=>bolt[j?'lineTo':'moveTo'](x,y));bolt.closePath()
 mesh(body,new T.ExtrudeGeometry(bolt,{depth:.005,bevelEnabled:false}),flat(0xffe419),0,.244,.2).scale.setScalar(1.14)
 }else if(!simple){
 if(ni)tube(body,[[0,-.05,.231],[0,.09,.213],[0,.236,.192],[0,.423,.185]],.008,color===0xffb511?0xdb7707:0x005d67);else box(body,0,.223,.19,.018,.409,.017,0x9d1b26,.005)
 for(let s of [-1,1]){
 const u=hero&&s<0?-.054:s*.106
 tube(body,[[s*.089,.48,.148],[u,.4,.198],[u,.321,.209]],.01,milk,.003)
 ball(body,u,.314,.211,.015,.022,.014,brass,.003)}
 if(ni)for(let j=0;j<3;j++)ball(body,0,.019+j*.16,[.228,.208,.193][j],.025,.024,.015,brass,.004)}
 else if(style==2)box(body,0,.303,.012,.485,.066,.334,cream,.02)
 let bag=null
 if(hero){
 tube(body,[[-.219,.493,-.036],[-.211,.45,.124],[-.13,.321,.203],[-.05,.159,.196],[.093,.098,.176],[.229,.087,.044]],.032,navy,.006)
 bag=group(body,-.034,.154,.222);bag.rotation.z=.137
 box(bag,0,0,0,.277,.18,.095,0x026581,.035,.009)
 box(bag,0,.033,.043,.277,.103,.04,0x0a90a3,.02,.006)
 box(bag,0,0,.066,.051,.059,.016,brass,.006,.004)}
 for(let s of [-1,1]){
 let foot=shoe(root,s,lead?0x1162eb:hero?orange:ni?0xffac16:color,simple)
 let upper=cyl(root,0,0,0,.096,1,legs,.009,.086,16),lower=cyl(root,0,0,0,.087,1,legs,.009,.075,16),knee=ball(root,0,0,0,.089,.091,.091,legs,.007,16)
 let arm=cyl(root,0,0,0,.095,1,color,.009,.082,16),fore=cyl(root,0,0,0,.084,1,color,.009,.074,16)
 let sh=ball(root,0,0,0,.095,.095,.095,color,.008,16),el=ball(root,0,0,0,.085,.085,.084,color,.007,16),hand=glove(root,s,simple)
 let cuff=cyl(root,0,0,0,.084,1,lead?0x28ddee:hero?honey:cream,.0055,.0735,simple?16:36)
 let yoke=cyl(root,0,0,0,.098,1,color,.008,.091,14);let contact=ao(root,0,.0008,0,.55,.659,.93)
 sides.push({s,foot,upper,lower,knee,arm,fore,sh,el,hand,cuff,contact,yoke})}
 let last={}
 function pose(t,x,z,yaw,o={}){
 let {walk=0,step=.39,pace=.48,phase=0,bend=0,lean=0,tilt=0,turn=0,nod=0,sway=0,hip=0,lift=0,drift=0}=o
 root.position.set(x,lift,z);root.rotation.y=yaw
 let ph=phase*P,w=walk,breath=.007*sin(t*3.88+phase*.1)
 let cy=.698-.037*abs(cos(ph))*w+breath-bend
 if(o.seated)cy=.562+breath;
 body.position.set(-.022*sin(ph)*w,cy,0)
 body.rotation.set(lean+.037*w,sway-.097*cos(ph)*w,tilt+.014*sin(ph)*w,'YXZ')
 head.rotation.set(nod-.66*lean-.018*sin(ph*2)*w,turn,.031*sin(t*2.8)-.6*tilt,'YXZ')
 head.position.y=.837+.005*cos(t*3.3)
 if(bag)bag.rotation.z=.137-.028*w*sin(ph-.68)
 face(t,{...o,phase:w*ph})
 body.updateMatrix();last={x,z,yaw,hipY:cy}
 for(let part of sides){
 let {s,foot,upper,lower,knee,arm,fore,sh,el,hand,cuff,contact}=part
 let u=((phase+(s===1?0:1))%2+2)%2,flight=u>1?u-1:0
 let arc=sin(flight*P),dist=pace*(u<=1?.5-u:.5-u+2*ss(flight))
 let sole=V(s*(.135+.028*bend+.008*w*arc),.125+w*(.092*arc**1.4+.061*arc),w*dist+.048*s*(1-w)+drift)
 let planted=null;
 if(o.running){
   // The toe leaves the ground behind the pelvis. The knee leads the returning foot.
   let q=u/2,f=(q-.285)/.715,fl=sat(f),height=.33*sin(fl*P)**1.28+.071*max(0,sin(fl*TAU))
   let z=q<.285?.216-1.733*q:-.278-.127*sin(P*fl*2)+.494*ss(fl)
   planted={foot:V(s*.131,.126+height+(.0426+.033*sin(ph*2+3.05))*(q<.285?0:sin(fl*P)),z),pitch:q<.285?0:.914*sin(fl*P)*(.51+.61*cos(fl*P)),yaw:s*.019,arc:fl<=0?0:sin(fl*P),stance:q<.285}
 } if(planted){sole=planted.foot;arc=planted.arc}
 if(o.seated){sole.z=.382;sole.y=.145+.022*sin(t*4+s);sole.x=s*.144}
 if(o.air>0){
  let a=sat(o.air),wave=sin(t*4.8+s*.4),k=s>0?1:-1
  sole.lerp(V(s*.171,.26+.092*k+.035*wave,.197*k-.032+.071*wave),a)
  planted={pitch:.22-.37*k+.13*wave,yaw:s*.16,stance:false}
 }
 contact.visible=lift<=.008 && !o.air && !o.hideAO
 let top=V(s*.123,.018,0).applyMatrix4(body.matrix)
 let mid=joint(top,sole,V(s*.07,0,1),.321,.308)
 knee.position.copy(mid);line(upper,top,mid);line(lower,mid,sole);
 foot.position.copy(sole);foot.rotation.set(planted?planted.pitch:.266*sin(flight*TAU)*w,planted?planted.yaw:s*.076,0)
 contact.position.set(sole.x,.0008,sole.z);contact.material.opacity=.977-.818*arc*(hero?1:w);contact.rotation.z=foot.rotation.y
 let a=V(s*.24,.383,0).applyMatrix4(body.matrix)
 let b=V(s*(.323+.014*sin(2*t)),cy-.096+.044*w, .109-.244*w*cos(ph)*s)
 let opts=o[s<0?'left':'right']
 if(opts)b.lerp(V(...opts.slice(0,3)),opts[3]??1)
 let anchor=a.clone(),extra=a.distanceTo(b)-.603
 part.yoke.visible=extra>.004
 if(part.yoke.visible){
   a.addScaledVector(b.clone().sub(a).normalize(),min(.236,extra))
   line(part.yoke,anchor,a)
 }
 let bendDir=V(s*(hero&&o.frame<110?.95:.59),-.91,-.69)
 if(ni&&s>0)bendDir.set(1,.44,-.16)
 let midArm=joint(a,b,bendDir,.295,.29)
 sh.position.copy(a);el.position.copy(midArm);line(arm,a,midArm)
 let unit=b.clone().sub(midArm).normalize()
 let length=b.distanceTo(midArm),custom=(s===-1?o.detailedLeft:o.detailedRight)
 let end=b.clone().addScaledVector(unit,-(custom?.042:.046)),start=b.clone().addScaledVector(unit,-min(length*.70,.114))
 line(fore,midArm,start.clone().addScaledVector(unit,.009))
 line(cuff,start,end)
 hand.visible=!custom
 hand.position.copy(b)
 // The sleeve ends inside the cuff, so no red surface can break through a white glove.
 let across=V(s*.31,.16,1).applyAxisAngle(UP,-yaw)
 let axis=unit.clone().cross(across)
 if(axis.lengthSq()<.0001)axis=unit.clone().cross(V(1,0,0))
 axis.normalize()
 hand.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(axis,unit,axis.clone().cross(unit)))
 last[s===-1?'L':'R']={shoe:sole.toArray(),stance:planted?planted.stance:(flight===0||w<.01),knee:mid.toArray(),hand:b.toArray(),reach:a.distanceTo(b)}
 }
 root.updateMatrixWorld(true);return last}
 return {root,head,body,sides,pose,bag}
}
