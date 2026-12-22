/* Arlington Drive geographic terrain — local NAIP image tiles and 3DEP DEM. */
'use strict';
class GeoTerrain {
  constructor(B,scene,bounds){this.B=B;this.scene=scene;this.bounds=bounds;this.materials=new Map();this.heights=null;this.roofs=null;this.ready=false;this.activeMaterials=new Set();}
  async load(){
    const [r,c,t]=await Promise.all([fetch('terrain.bin'),fetch('roof-colors.bin'),fetch('canopy.bin')]);
    if(!r.ok||!c.ok||!t.ok)throw Error('Terrain asset missing');
    const buf=await r.arrayBuffer(),v=new DataView(buf);this.w=v.getUint32(0,true);this.h=v.getUint32(4,true);this.datum=v.getFloat32(8,true);this.unit=v.getFloat32(12,true);
    if(this.w*this.h*2+16!==buf.byteLength)throw Error('Terrain asset corrupt');
    this.heights=new Int16Array(this.w*this.h);for(let i=0;i<this.heights.length;i++)this.heights[i]=v.getInt16(16+i*2,true);
    this.roofs=new Uint8Array(await c.arrayBuffer());this.canopy=new Float32Array(await t.arrayBuffer());this.ready=true;
  }
  height(x,z){
    if(!this.ready)return 0;const [lo,hi]=this.bounds;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    const u=clamp((x-lo[0])/(hi[0]-lo[0])*this.w-.5,0,this.w-1),v=clamp((hi[1]-z)/(hi[1]-lo[1])*this.h-.5,0,this.h-1);
    const x0=Math.floor(u),y0=Math.floor(v),x1=Math.min(x0+1,this.w-1),y1=Math.min(y0+1,this.h-1),a=u-x0,b=v-y0,H=this.heights,W=this.w;
    return ((H[y0*W+x0]*(1-a)+H[y0*W+x1]*a)*(1-b)+(H[y1*W+x0]*(1-a)+H[y1*W+x1]*a)*b)*this.unit;
  }
  roof(i,fallback){const k=i*3;if(!this.roofs||k+2>=this.roofs.length)return fallback;return [this.roofs[k]/255,this.roofs[k+1]/255,this.roofs[k+2]/255,1]}
  material(x,y){
    const B=this.B,k=x+','+y;if(this.materials.has(k))return this.materials.get(k);
    const m=new B.StandardMaterial('NAIP '+k,this.scene);
    m.diffuseColor=new B.Color3(.95,.95,.95);m.specularColor=B.Color3.Black();m.ambientColor=new B.Color3(.5,.5,.5);m.backFaceCulling=false;
    const tx=new B.Texture('aerial-'+x+'-'+y+'.jpg',this.scene,false,true,B.Texture.TRILINEAR_SAMPLINGMODE);
    tx.wrapU=tx.wrapV=B.Texture.CLAMP_ADDRESSMODE;tx.anisotropicFilteringLevel=4;m.diffuseTexture=tx;this.materials.set(k,m);return m;
  }
  /** Split local terrain geometry at the true geographic boundaries of the source images. */
  meshes(ix,iz,cell){
    const B=this.B, [lo,hi]=this.bounds, out=[],ww=(hi[0]-lo[0])/2,hh=(hi[1]-lo[1])/4;
    for(let sy=0;sy<4;sy++)for(let sx=0;sx<2;sx++){
      const l=lo[0]+sx*ww,r=l+ww,t=hi[1]-sy*hh,b=t-hh;
      const x0=Math.max(ix*cell,l),x1=Math.min((ix+1)*cell,r),z0=Math.max(iz*cell,b),z1=Math.min((iz+1)*cell,t);
      if(x1-x0<.001||z1-z0<.001)continue;
      // A fine local grid follows the downloaded 10 m DEM. UVs stay in global georeferenced space.
      const nx=Math.ceil((x1-x0)/8),nz=Math.ceil((z1-z0)/8),positions=[],normals=[],uvs=[],indices=[];
      for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz;positions.push(x,this.height(x,z)-.065,z);uvs.push((x-l)/ww,(z-b)/hh);const dx=(this.height(x+2,z)-this.height(x-2,z))/4,dz=(this.height(x,z+2)-this.height(x,z-2))/4,len=Math.hypot(dx,1,dz);normals.push(-dx/len,1/len,-dz/len)}
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){let a=j*(nx+1)+i,c=a+nx+1;indices.push(a,a+1,c,c,a+1,c+1)}
      const m=new B.Mesh('aerial terrain '+ix+','+iz+' '+sx+','+sy,this.scene),vd=new B.VertexData();vd.positions=positions;vd.normals=normals;vd.uvs=uvs;vd.indices=indices;vd.applyToMesh(m);m.material=this.material(sx,sy);m.isPickable=false;m.freezeWorldMatrix();out.push(m)
    }
    return out;
  }
}
