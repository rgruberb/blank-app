import {NodeIO} from '@gltf-transform/core';
const io=new NodeIO(); const doc=await io.read(process.argv[2]);
const prim=doc.getRoot().listMeshes()[0].listPrimitives()[0];
const P=prim.getAttribute('POSITION').getArray(), I=prim.getIndices().getArray(), n=P.length/3;
// disc circle from back face (z<-0.12)
let pts=[];for(let i=0;i<n;i++) if(P[i*3+2]<-0.12) pts.push([P[i*3],P[i*3+1]]);
let cx=0,cy=0;pts.forEach(p=>{cx+=p[0];cy+=p[1]});cx/=pts.length;cy/=pts.length;
let R=0;pts.forEach(p=>R=Math.max(R,Math.hypot(p[0]-cx,p[1]-cy)));
console.log('disc',cx.toFixed(3),cy.toFixed(3),'R',R.toFixed(3),'backpts',pts.length);
const ZF=0.075; // acima da face do disco = faixa
const isRib=new Uint8Array(n);
for(let i=0;i<n;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2],r=Math.hypot(x-cx,y-cy);
  isRib[i]= (r>R*1.01) || (z>ZF) ? 1:0;}
// componentes só entre vértices de faixa (com solda por posição)
const key=i=>[0,1,2].map(k=>Math.round(P[i*3+k]*1e4)).join(','); const m=new Map(), w=new Int32Array(n);
for(let i=0;i<n;i++){const k=key(i); if(!m.has(k)) m.set(k,i); w[i]=m.get(k);}
const par=new Int32Array(n).map((_,i)=>i); const f=x=>{while(par[x]!=x){par[x]=par[par[x]];x=par[x];}return x;};
for(let t=0;t<I.length;t+=3){const v=[I[t],I[t+1],I[t+2]];for(let a=0;a<3;a++){const p=v[a],q=v[(a+1)%3];if(isRib[p]&&isRib[q]){par[f(w[q])]=f(w[p]);}}}
const comp={};for(let i=0;i<n;i++) if(isRib[i]){const r=f(w[i]);(comp[r]=comp[r]||[]).push(i);}
const big=Object.values(comp).sort((a,b)=>b.length-a.length);
console.log('rib comps',big.slice(0,6).map(c=>c.length), 'rest',big.slice(3).reduce((s,c)=>s+c.length,0));
// as 3 maiores = faixas; ordenar de cima para baixo pela média de y
const top3=big.slice(0,3).map(c=>({c,y:c.reduce((s,i)=>s+P[i*3+1],0)/c.length})).sort((a,b)=>b.y-a.y);
const part=new Float32Array(n), u=new Float32Array(n);
top3.forEach((o,k)=>{let mn=9,mx=-9;o.c.forEach(i=>{mn=Math.min(mn,P[i*3]);mx=Math.max(mx,P[i*3])});
  o.c.forEach(i=>{part[i]=k+1;u[i]=1-(P[i*3]-mn)/(mx-mn);});});  // u=1 na ponta solta (esquerda), 0 presa na esfera
// fragmentos pequenos: herdam a faixa mais próxima em y
const small=big.slice(3).flat();
small.forEach(i=>{let best=0,bd=9;top3.forEach((o,k)=>{const d=Math.abs(P[i*3+1]-o.y);if(d<bd){bd=d;best=k}});part[i]=best+1;u[i]=0;});
// domo: frente do disco vira calota de esfera
const DOME=0.22;
for(let i=0;i<n;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2],r=Math.hypot(x-cx,y-cy);
  if(r<R && z>-0.02){const t=1-(r*r)/(R*R); P[i*3+2]=z+DOME*Math.sqrt(t)*Math.min(1,(z+0.02)/0.06);}}
// centraliza
let b=[9,9,9,-9,-9,-9];for(let i=0;i<n;i++)for(let k=0;k<3;k++){b[k]=Math.min(b[k],P[i*3+k]);b[k+3]=Math.max(b[k+3],P[i*3+k]);}
const c=[0,1,2].map(k=>(b[k]+b[k+3])/2);for(let i=0;i<n;i++)for(let k=0;k<3;k++)P[i*3+k]-=c[k];
prim.getAttribute('POSITION').setArray(P);
const mk=(name,arr)=>prim.setAttribute(name,doc.createAccessor(name).setType('SCALAR').setArray(arr).setBuffer(doc.getRoot().listBuffers()[0]));
mk('_PART',part); mk('_U',u);
doc.getRoot().getAsset().generator='hub-previa bake';
await io.write(process.argv[3],doc);
console.log('disc center after',(cx-c[0]).toFixed(3),(cy-c[1]).toFixed(3),'R',R.toFixed(3));
