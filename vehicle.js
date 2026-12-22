/* Original C8-inspired mid-engine sports car. No manufacturer logos or borrowed game models. */
'use strict';
function buildSportsCar(B,scene){
 const root=new B.TransformNode('sports car',scene), wheels=[];
 function material(n,hex,spec=.22,gloss=32){let m=new B.StandardMaterial(n,scene);m.diffuseColor=B.Color3.FromHexString(hex);m.specularColor=new B.Color3(spec,spec,spec);m.specularPower=gloss;return m}
 const paint=material('Torch red metallic','#b72024',.82,95),carbon=material('carbon trim','#15191e',.18),black=material('rubber','#191b1d',.05),glass=material('dark glass','#243e4e',.83,128),rim=material('machined alloy','#b8c5cc',.88,96),brake=material('brake disc','#5d6267',.45),red=material('bright red caliper','#c82025',.25),led=material('white LEDs','#eaf5ff',.35),tail=material('red LED','#d6222e',.3);led.emissiveColor=new B.Color3(.68,.78,.82);tail.emissiveColor=new B.Color3(.66,.02,.015);paint.backFaceCulling=glass.backFaceCulling=carbon.backFaceCulling=false;
 function box(n,w,h,d,x,y,z,mat,parent=root){let m=B.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);m.material=mat;m.parent=parent;m.position.set(x,y,z);return m}
 function poly(n,points,indices,mat,parent=root){let m=new B.Mesh(n,scene),v=new B.VertexData();v.positions=points.flat();v.indices=indices;v.normals=[];B.VertexData.ComputeNormals(v.positions,v.indices,v.normals);v.applyToMesh(m);m.material=mat;m.parent=parent;return m}
 function quad(n,pts,m,parent=root){return poly(n,pts,[0,1,2,0,2,3,2,1,0,3,2,0],m,parent)}
 function loft(n,sections,m){let p=[],idx=[];for(const sec of sections){let [z,w,low,shoulder,top]=sec;p.push([-w*.8,low,z],[-w,low+.06,z],[-w,shoulder,z],[-w*.72,top,z],[w*.72,top,z],[w,shoulder,z],[w,low+.06,z],[w*.8,low,z])}let N=8;for(let i=0;i<sections.length-1;i++)for(let j=0;j<N;j++){let a=i*N+j,b=i*N+(j+1)%N,c=(i+1)*N+j,d=(i+1)*N+(j+1)%N;idx.push(a,b,c,b,d,c)}for(let j=1;j<N-1;j++){idx.push(0,j+1,j);let a=(sections.length-1)*N;idx.push(a,a+j,a+j+1)}return poly(n,p,idx,m)}
 // Sculpted wedge with raised wheel arches; body mass over rear axle and low pointed nose.
 const shell=loft('sculpted body',[
 [-2.36,.80,.28,.57,.68],[-2.19,.96,.24,.74,.80],[-1.85,1.015,.28,.78,.84],[-1.56,1.025,.56,.80,.87],[-1.22,1.015,.60,.79,.88],[-.92,.98,.32,.72,.86],[-.55,.96,.22,.65,.84],[.25,.92,.22,.64,.77],[.78,.96,.24,.68,.76],[1.05,.98,.46,.73,.76],[1.39,1.00,.59,.75,.78],[1.73,.96,.35,.69,.70],[2.08,.87,.25,.56,.57],[2.35,.72,.27,.43,.48]],paint);
 shell.name='hood';
 // Raked windshield, black roof and tapered rear glass.
 const cabin=loft('panoramic cabin',[[-1.25,.63,.78,.84,.86],[-.77,.72,.80,1.02,1.15],[-.34,.74,.83,1.19,1.25],[.14,.72,.81,1.17,1.24],[.48,.67,.77,1.02,1.08],[.93,.64,.72,.77,.79]],glass);
 loft('floating roof',[[-.73,.53,1.13,1.16,1.175],[-.36,.56,1.22,1.25,1.27],[.09,.54,1.21,1.24,1.26],[.23,.51,1.16,1.19,1.20]],paint);
 box('front splitter',1.84,.07,.54,0,.24,2.11,carbon);box('rear diffuser',1.91,.16,.44,0,.31,-2.13,carbon);box('rear grille',1.52,.20,.10,0,.44,-2.33,carbon);
 // Subtle lip spoiler and angular side intakes.
 box('rear spoiler blade',1.85,.075,.30,0,.86,-2.02,carbon);for(let s of [-1,1]){
   box('spoiler support',.10,.19,.13,s*.62,.79,-1.98,carbon);
   quad('side intake',[[s*.932,.40,.35],[s*.95,.65,.08],[s*.99,.73,-.87],[s*.99,.38,-.82]],carbon);
   box('side rocker',.13,.09,1.43,s*.95,.26,-.16,carbon);
   let mirror=box('mirror',.25,.12,.28,s*.94,.98,.52,paint);mirror.rotation.y=s*.22;
   quad('front swept LED',[[s*.41,.58,2.12],[s*.82,.59,2.05],[s*.94,.71,1.69],[s*.64,.72,1.73]],led);
   quad('tail lamp black housing',[[s*.12,.705,-2.368],[s*.78,.715,-2.368],[s*.80,.57,-2.368],[s*.16,.56,-2.368]],carbon);
   quad('arrow tail lamp',[[s*.18,.676,-2.382],[s*.73,.69,-2.382],[s*.77,.635,-2.382],[s*.23,.612,-2.382]],tail);
   box('rear exhaust',.20,.10,.17,s*.72,.32,-2.37,rim);
   box('door handle',.025,.036,.19,s*.96,.65,-.04,carbon);
   box('front lower intake',.56,.18,.04,s*.55,.40,2.22,carbon);
 }
 // Each wheel: yaw pivot -> axle roll transform -> all wheel geometry. Caliper stays on yaw pivot.
 for(let side of [-1,1])for(let front of [false,true]){
   const z=front?1.37:-1.37,r=front?.35:.37,width=front?.27:.32;
   const pivot=new B.TransformNode('steer '+side+' '+front,scene);pivot.parent=root;pivot.position.set(side*.92,r+.015,z);
   const rolling=new B.TransformNode('axle roll '+side+' '+front,scene);rolling.parent=pivot;
   function cyl(n,d,h,x,mat,parent=rolling){let m=B.MeshBuilder.CreateCylinder(n,{diameter:d,height:h,tessellation:40},scene);m.rotation.z=Math.PI/2;m.position.x=x;m.parent=parent;m.material=mat;return m}
   cyl('tire',r*2,width,0,black);cyl('sidewall rim',r*1.55,width+.006,0,carbon);cyl('brake disc',r*1.30,width+.012,0,brake);
   const outer=side*(width/2+.009);
   // Raised alloy ring, 10 spokes, machined center, and lug nuts visibly spin with the tire.
   let ring=B.MeshBuilder.CreateTorus('alloy outer rim',{diameter:r*1.47,thickness:.033,tessellation:40},scene);ring.rotation.z=Math.PI/2;ring.position.x=outer;ring.parent=rolling;ring.material=rim;
   for(let k=0;k<10;k++){let a=k*Math.PI/5;let sp=box('alloy spoke',.027,.045,r*.52,outer,Math.sin(a)*r*.41,Math.cos(a)*r*.41,rim,rolling);sp.rotation.x=-a}
   cyl('center hub',r*.48,.04,outer+side*.015,rim);
   for(let k=0;k<5;k++){let a=k*Math.PI*2/5;let nut=box('lug',.035,.025,.025,outer+side*.04,Math.sin(a)*r*.16,Math.cos(a)*r*.16,carbon,rolling);nut.rotation.x=-a}
   box('brake caliper',.055,.12,.12,outer-side*.045,.02,r*.53,red,pivot);
   // Small raised tread ribs; visual rotation remains visible even on dark tires.
   for(let k=0;k<24;k++){let a=k*Math.PI/12;let tread=box('tread',width*.86,.015,.028,0,Math.cos(a)*(r-.005),Math.sin(a)*(r-.005),black,rolling);tread.rotation.x=a}
   for(const mtl of [black,carbon,rim,brake]){const group=rolling.getChildMeshes(true).filter(mesh=>mesh.material===mtl);if(group.length>1){for(const mesh of group)mesh.computeWorldMatrix(true);const merged=B.Mesh.MergeMeshes(group,true,true,undefined,false,false);if(merged){merged.material=mtl;merged.setParent(rolling)}}}
   wheels.push({pivot,rolling,r,front,side,angle:0})
 }
 // Soft vehicle contact shadow, held slightly above the road surface.
 const c=document.createElement('canvas');c.width=128;c.height=256;let ctx=c.getContext('2d'),gr=ctx.createRadialGradient(64,128,8,64,128,62);gr.addColorStop(0,'rgba(0,0,0,.63)');gr.addColorStop(.7,'rgba(0,0,0,.36)');gr.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.scale(1,2);ctx.fillStyle=gr;ctx.restore();let g=ctx.createRadialGradient(64,128,10,64,128,125);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,256);
 let sm=new B.StandardMaterial('soft shadow',scene);let tex=new B.DynamicTexture('contact shadow',c,scene,false);tex.hasAlpha=true;sm.diffuseTexture=tex;sm.useAlphaFromDiffuseTexture=true;sm.disableLighting=true;sm.emissiveColor=B.Color3.Black();sm.diffuseColor=B.Color3.Black();sm.backFaceCulling=false;let shadow=B.MeshBuilder.CreateGround('shadow',{width:2.32,height:4.9},scene);shadow.parent=root;shadow.position.y=.015;shadow.material=sm;
 function animate(distance,steering){for(const w of wheels){let yaw=w.front?Math.atan2(Math.sin(steering),Math.cos(steering)-w.side*.36*Math.sin(steering)):0;w.pivot.rotation.y=yaw;w.angle=(w.angle+distance/w.r)%(Math.PI*2);w.rolling.rotation.x=w.angle}}
 return {root,wheels,animate,shell};
}
