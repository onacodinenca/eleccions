/* Codines vota: agrupacions editorials, dades originals intactes. */
globalThis.CodinesEquiv=(()=>{
let entries=new Map(),ready=false;
const key=(r,n)=>JSON.stringify([r.date,r.type,n]);
async function load(){const r=await fetch('equivalencies.json',{cache:'no-cache'});if(!r.ok)throw Error(r.status);const m=await r.json();entries=new Map(m.entries.map(e=>[key(e,e.name),e]));ready=true;return m}
function group(r,mode='original'){if(!ready||mode==='original')return r.parties.map(p=>({...p,originals:[p.name]}));const out=new Map();for(const p of r.parties){const e=entries.get(key(r,p.name)),n=(mode==='family'?e?.family:e?.party)||p.name;let a=out.get(n);if(!a){a={name:n,votes:0,seats:0,originals:[]};out.set(n,a)}for(const k of ['votes','seats'])a[k]=Number.isFinite(a[k])&&Number.isFinite(p[k])?a[k]+p[k]:null;a.originals.push(p.name)}return [...out.values()]}
return {load,group,get ready(){return ready}}
})();