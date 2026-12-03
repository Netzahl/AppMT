import {useState,useMemo,useEffect} from 'react';
import {parseTM,simulate} from './tm.js';
import ex1 from './examples/testMT.txt?raw';
import ex2 from './examples/igualdad_wsw.txt?raw';
const EX={'Complemento a 2':{t:ex1,i:'0110'},'w$w (igualdad)':{t:ex2,i:'101$101'}};
export default function App(){
  const [txt,setTxt]=useState(ex1),[inp,setInp]=useState('0110'),[i,setI]=useState(0),[play,setPlay]=useState(false),[ms,setMs]=useState(600);
  const {M,err}=useMemo(()=>parseTM(txt),[txt]);
  const sim=useMemo(()=>err.length?null:simulate(M,inp.trim()),[M,err,inp]);
  const steps=sim?.steps||[],last=steps.length-1;
  useEffect(()=>{setI(0);setPlay(false)},[sim]);
  useEffect(()=>{if(!play)return;if(i>=last){setPlay(false);return}
    const t=setTimeout(()=>setI(x=>x+1),ms);return()=>clearTimeout(t)},[play,i,last,ms]);
  const s=steps[i],len=inp.trim().length;
  const view=st=>{const k=Object.keys(st.tape).map(Number);const lo=Math.min(0,st.h,...k)-2,hi=Math.max(len-1,st.h,...k)+2;
    const r=[];for(let j=lo;j<=hi;j++)r.push({j,c:st.tape[j]??M.B});return r};
  const d=c=>c===M.B?'□':c;
  const msg=()=>{if(i<last)return null;
    if(sim.result==='accept')return {ok:1,t:`Aceptada: la máquina llegó al estado final ${s.q}.`};
    if(sim.result==='undef')return {t:`Sin transición definida para δ(${s.q},${d(s.tape[s.h]??M.B)}): la máquina se detiene y rechaza.`};
    return {t:'Límite de 5000 pasos alcanzado: posible ciclo infinito.'}};
  const m=s&&msg(),next=s&&M.delta.get(s.q+'\u0000'+(s.tape[s.h]??M.B));
  return(<div className="app"><h1>Máquina de Turing determinista de una cinta</h1>
  <section><h2>1. Descripción formal (TXT)</h2>
    <div className="row"><input type="file" accept=".txt" onChange={e=>e.target.files[0]?.text().then(setTxt)}/>
    {Object.keys(EX).map(k=><button key={k} onClick={()=>{setTxt(EX[k].t);setInp(EX[k].i)}}>Ejemplo: {k}</button>)}</div>
    <textarea value={txt} onChange={e=>setTxt(e.target.value)} rows={10} spellCheck={false}/>
    {err.map((e,x)=><p key={x} className="err">⚠ {e}</p>)}
    {!err.length&&<p className="def">M = (Q, Σ, T, δ, q0, B, F) — Q={'{'+M.Q.join(', ')+'}'} · Σ={'{'+M.S.join(', ')+'}'} · T={'{'+M.T.join(', ')+'}'} · q0={M.q0} · B={M.B} (□) · F={'{'+M.F.join(', ')+'}'}</p>}
  </section>
  <section><h2>2. Entrada y control</h2>
    <div className="row"><label>Cadena: <input value={inp} onChange={e=>setInp(e.target.value)} placeholder="(vacía)"/></label>
    <button onClick={()=>{setI(0);setPlay(false)}}>⏮ Reiniciar</button><button onClick={()=>setI(x=>Math.max(0,x-1))}>◀ Atrás</button>
    <button onClick={()=>setI(x=>Math.min(last,x+1))}>Paso ▶</button><button onClick={()=>setPlay(p=>!p)}>{play?'⏸ Pausar':'▶ Auto'}</button>
    <label>Velocidad: <input type="range" min="100" max="1500" step="100" value={1600-ms} onChange={e=>setMs(1600-+e.target.value)}/></label></div>
    {sim?.error&&<p className="err">⚠ {sim.error}</p>}</section>
  {s&&<><section><h2>3. Cinta</h2>
    <p className="st">Paso <b>{s.n}</b> de {last} · Estado actual: <b>{s.q}</b> · Cabezal: posición <b>{s.h}</b> · Leyendo: <b>{d(s.tape[s.h]??M.B)}</b></p>
    <div className="tape">{view(s).map(({j,c})=><div key={j} className={'cell'+(j===s.h?' head':'')}>
      <span className="ptr">{j===s.h?'▼ '+s.q:''}</span><b>{d(c)}</b><small>{j}</small></div>)}</div>
    {next&&i===steps.indexOf(s)&&i<last&&<p className="def">Siguiente: δ({s.q},{d(s.tape[s.h]??M.B)}) = ({next.p},{d(next.b)},{next.d})</p>}
    {m&&<p className={m.ok?'ok':'err'}>{m.t}</p>}</section>
  <section><h2>4. Procesamiento estado por estado</h2><div className="scroll"><table><thead><tr><th>Paso</th><th>Estado</th><th>Cab.</th><th>Transición aplicada</th><th>Cinta</th></tr></thead><tbody>
    {steps.slice(Math.max(0,i-199),i+1).map(st=><tr key={st.n} className={st.n===s.n?'cur':''} onClick={()=>setI(st.n)}>
      <td>{st.n}</td><td>{st.q}</td><td>{st.h}</td><td>{st.via?`δ(${st.via.q},${d(st.via.a)})=(${st.via.p},${d(st.via.b)},${st.via.d})`:'estado inicial'}</td>
      <td className="mono">{view(st).map(({j,c})=>j===st.h?`[${d(c)}]`:d(c)).join(' ')}</td></tr>)}</tbody></table></div></section></>}
  <section><h2>Tabla de transiciones δ</h2><div className="scroll"><table><thead><tr><th>Estado</th><th>Lee</th><th>Nuevo estado</th><th>Escribe</th><th>Mueve</th></tr></thead><tbody>
    {M.rules.map((r,x)=><tr key={x} className={s?.via&&s.via.q===r.q&&s.via.a===r.a?'cur':''}><td>{r.q}</td><td>{d(r.a)}</td><td>{r.p}</td><td>{d(r.b)}</td><td>{r.d}</td></tr>)}</tbody></table></div></section></div>)}
