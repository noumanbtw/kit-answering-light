function stroke(g,pts,r,m,e=0){
 tube(g,pts,r,m,e,16)
 for(let p of [pts[0],pts.at(-1)])ball(g,...p,r,r,r,m,e,16)
}
function glove(parent,sign,simple){
 let g=group(parent)
 ball(g,0,0,0,.077,.074,.066,FACE,.0065,simple?16:36)
 if(!simple){
  ball(g,-.055*sign,-.003,.025,.034,.048,.033,FACE,.0048,28).rotation.z=-.55*sign
  for(let a of [-1,1])stroke(g,[[a*.019,.033,.055],[a*.019,.049,.047],[a*.017,.064,.03],[a*.016,.069,.013]],.0027,flat(0x6c527e))
 }
 return g
}
// Pose origins are the exact contact points. +X goes from the fingertip back to the wrist.
function detailedHand(p,sign,pinch){
 let g=group(p)
 ball(g,.119,.008,0,.068,.063,.062,FACE,.006,32)
 let ink=flat(0x77638e)
 if(pinch){
  stroke(g,[[.088,.025,-.021],[.056,.034,-.02],[.019,.021,-.017],[.005,.004,-.017]],.0186,FACE,.003)
  stroke(g,[[.101,.01,.023],[.062,.003,.038],[.025,-.008,.034],[.005,-.004,.023]],.0195,FACE,.003)
  for(let i=0;i<2;i++)ball(g,.088+i*.041,-.023,.034,.029,.04,.028,FACE,.0038,26).rotation.z=-.34
 }else{
  stroke(g,[[.091,.024,.014],[.047,.021,.018],[.02,.019,.016]],.0205,FACE,.0035)
  stroke(g,[[.132,.033,.025],[.106,.049,.027],[.079,.041,.017]],.02,FACE,.0035)
  for(let i=0;i<2;i++)ball(g,.068+.033*i,-.014,.03,.026,.039,.023,FACE,.003,24)
 }
 return g
}
