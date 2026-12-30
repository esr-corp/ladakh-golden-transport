import {useState} from 'react';
import {wa,services} from '../data';
const fields=[['name','Full name'],['mobile','Mobile number'],['pickup','Pickup location'],['drop','Delivery location'],['service','Service required'],['weight','Approximate shipment weight'],['message','Additional message']];
export default function Quote(){
 const [v,setV]=useState({}),[err,setErr]=useState({}),[link,setLink]=useState('');
 const send=e=>{e.preventDefault();const x={};
  fields.slice(0,6).forEach(([k,l])=>{if(!v[k]?.trim())x[k]=`Enter ${l.toLowerCase()}`});
  if(v.mobile&&!/^(\+?91|0)?[6-9]\d{9}$/.test(v.mobile.replace(/[\s-]/g,'')))x.mobile='Enter a valid 10-digit mobile number';
  setErr(x);if(Object.keys(x).length){setLink('');return}
  const url=wa('Quotation enquiry\n'+fields.map(([k,l])=>`${l}: ${v[k]||'-'}`).join('\n'));setLink(url);window.open(url,'_blank','noopener')};
 return <form onSubmit={send} noValidate className="form">{fields.map(([k,l])=>{
  const p={id:k,value:v[k]||'',onChange:e=>{setV({...v,[k]:e.target.value});setLink('')},'aria-invalid':!!err[k]};
  return <label key={k} htmlFor={k} className={k==='message'?'full':''}>{l}
   {k==='service'?<select {...p}><option value="">Select a service</option>{services.map(s=><option key={s[0]}>{s[0]}</option>)}</select>:k==='message'?<textarea rows="3" {...p}/>:<input type={k==='mobile'?'tel':'text'} {...p}/>}
   {err[k]&&<small>{err[k]}</small>}</label>})}
  <button className="btn full">Request a quote</button>
  <p className="full" aria-live="polite">{link?<>Your message is ready. Press send in WhatsApp. <a href={link} target="_blank" rel="noreferrer"><u>Open WhatsApp</u></a></>:'This opens WhatsApp with your details filled in. Nothing is sent until you press send.'}</p>
 </form>}
