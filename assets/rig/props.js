const buildings={},inventory={},setCache={},one=(name,fn)=>{let g=group(world);inventory[name]=g;fn(g);g.visible=false;return g}
;(()=>{
 const red=0xf33136,iv=0xffffe7,steel=0x436086,gold=glaze(0xffc028),cyan=0x35ebff,teal=0x028b93,blue=0x154677,black=0x18183f
 const B=(g,x,y,z,w,h,d,c,r=.016,o=.004)=>box(g,x,y,z,w,h,d,c,r,o),disk=(g,x,y,z,r,d,c)=>cyl(g,x,y,z,r,d,c,.004,r,30).rotateX(P/2)
 const panel=(g,x,y,z,w,h,s,bg='',ink='#16234b')=>plaque(g,x,y,z,w,h,s,ink,bg,'bold 76px Trebuchet MS')
 one('key',g=>{
 tor(g,0,.12,0,.081,.019,gold,.005);tor(g,0,.12,0,.047,.009,gold)
 B(g,0,-.064,0,.044,.236,.041,gold);for(let x of [-.153,-.101])B(g,.037,x,.001,.061,.034,.041,gold)
 tube(g,[[-.052,.12,.012],[-.02,.099,.012],[.023,.141,.012],[.048,.12,.012]],.011,teal)
 });one('fish',g=>{
 ball(g,0,0,0,.173,.104,.072,glaze(0xff771d),.006)
 for(let s of [-1,1]){
  ball(g,-.18,s*.045,0,.072,.036,.026,red,.004).rotation.z=-s*.66
  ball(g,.09,.016,s*.054,.044,.046,.021,iv,.003)
  ball(g,.105,.019,s*.073,.021,.026,.01,black)
  ball(g,-.032,-.018,s*.068,.052,.025,.011,0xffcb20).rotation.z=.45*s
 }
 ball(g,-.042,.087,0,.076,.038,.014,red,.003);ball(g,.16,-.021,0,.03,.02,.039,red)
 })
 one('float',g=>{
 ball(g,0,0,0,.136,.173,.128,glaze(red),.008);cyl(g,0,0,0,.139,.059,iv,.003);tor(g,0,.174,0,.04,.014,gold,.003)
 B(g,0,.006,.14,.036,.07,.008,red,.002);B(g,0,.043,.14,.05,.014,.012,blue,.002)
 tube(g,[[-.053,-.145,.054],[-.083,-.083,.09],[-.055,-.071,.102],[-.069,-.041,.111]],.005,black)
 })
})()