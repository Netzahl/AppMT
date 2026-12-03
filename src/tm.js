const set=s=>s.replace(/^\s*\{|\}\s*$/g,'').split(',').map(x=>x.trim()).filter(Boolean);
const SEP='\u0000';
export function parseTM(text){
  const M={Q:[],S:[],T:[],q0:null,B:null,F:[],delta:new Map(),rules:[]},err=[];
  text.split(/\r?\n/).forEach((raw,i)=>{
    const l=raw.trim();if(!l||l.startsWith('#'))return;
    let m=l.match(/^(?:δ|delta)\s*\(\s*([^,\s]+)\s*,\s*(\S)\s*\)\s*=\s*\(\s*([^,\s]+)\s*,\s*(\S)\s*,\s*([RLSrls])\s*\)$/i);
    if(m){const r={q:m[1],a:m[2],p:m[3],b:m[4],d:m[5].toUpperCase()},k=r.q+SEP+r.a;
      if(M.delta.has(k))err.push(`Línea ${i+1}: δ(${r.q},${r.a}) duplicada (no determinista)`);
      M.delta.set(k,r);M.rules.push(r);return;}
    m=l.match(/^(Q|Σ|Sigma|T|Γ|Gamma|q0|B|F)\s*=\s*(.+)$/i);
    if(!m){err.push(`Línea ${i+1}: no se reconoce "${l}"`);return;}
    const k=m[1],v=m[2].trim();
    if(/^q$/i.test(k))M.Q=set(v);else if(/^(Σ|σ|sigma)$/i.test(k))M.S=set(v);
    else if(/^(T|Γ|γ|gamma)$/i.test(k))M.T=set(v);else if(/^q0$/i.test(k))M.q0=v;
    else if(/^b$/i.test(k))M.B=v;else M.F=set(v);
  });
  if(!M.Q.length)err.push('Falta Q');if(!M.q0)err.push('Falta q0');if(!M.B)err.push('Falta B');if(!M.F.length)err.push('Falta F');
  if(M.q0&&!M.Q.includes(M.q0))err.push(`q0=${M.q0} no está en Q`);
  M.F.forEach(f=>M.Q.includes(f)||err.push(`Estado final ${f} no está en Q`));
  const all=new Set([...M.T,...M.S,M.B]);
  M.rules.forEach(r=>{
    [r.q,r.p].forEach(s=>M.Q.includes(s)||err.push(`Estado ${s} no está en Q (δ(${r.q},${r.a}))`));
    [r.a,r.b].forEach(s=>all.has(s)||err.push(`Símbolo ${s} no está en T/Σ/B (δ(${r.q},${r.a}))`));
  });
  return {M,err};
}
export function simulate(M,input,max=5000){
  const bad=[...input].find(c=>!M.S.includes(c));
  if(bad)return {error:`El símbolo "${bad}" no pertenece a Σ`};
  const tape={};[...input].forEach((c,i)=>{tape[i]=c});
  let h=0,q=M.q0,result;const steps=[{n:0,q,h,tape:{...tape}}];
  for(let n=1;;n++){
    if(M.F.includes(q)){result='accept';break}
    const a=tape[h]??M.B,t=M.delta.get(q+SEP+a);
    if(!t){result='undef';break}
    if(n>max){result='limit';break}
    tape[h]=t.b;h+=t.d==='R'?1:t.d==='L'?-1:0;
    steps.push({n,q:t.p,h,tape:{...tape},via:t});q=t.p;
  }
  return {steps,result};
}
