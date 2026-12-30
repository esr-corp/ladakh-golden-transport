import {useRef,useLayoutEffect} from 'react';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function RoadTruck(){
 const ref=useRef();
 useLayoutEffect(()=>{const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion:no-preference)',()=>{
   const lane=ref.current,rig=lane.querySelector('.rig');let idle;
   const move=gsap.quickTo(rig,'y',{duration:.5,ease:'power2.out'});
   const place=s=>{move(s.progress*(lane.clientHeight-rig.offsetHeight-16)+8);lane.style.setProperty('--roll',`${s.scroll()}px`)};
   ScrollTrigger.create({start:0,end:'max',onRefresh:place,onUpdate:s=>{place(s);
    lane.classList.toggle('up',s.direction<0);lane.classList.add('moving');
    clearTimeout(idle);idle=setTimeout(()=>lane.classList.remove('moving'),220)}});
   return()=>clearTimeout(idle)});
  return()=>mm.revert()},[]);
 return <div ref={ref} className="lane" aria-hidden="true"><div className="rig"><div className="turn">
  <span className="dust"/><span className="dust"/><span className="dust"/>
  <svg viewBox="0 0 44 128">
   <defs><linearGradient id="box"><stop stopColor="#b9c6d0"/><stop offset=".35" stopColor="#fff"/><stop offset=".7" stopColor="#eef3f6"/><stop offset="1" stopColor="#a9b7c2"/></linearGradient>
   <linearGradient id="cab"><stop stopColor="#0B1F33"/><stop offset=".45" stopColor="#24608a"/><stop offset="1" stopColor="#0B1F33"/></linearGradient></defs>
   {[10,24,70,100].map(y=><path key={y} className="tyre" d={`M4 ${y}v12M40 ${y}v12`}/>)}
   <g className="body"><rect x="6" y="3" width="32" height="84" rx="3" fill="url(#box)" stroke="#6d8292"/>
    <path stroke="#c3cfd8" d="M7 17h30M7 31h30M7 45h30M7 59h30M7 73h30"/><rect x="17" y="4" width="10" height="82" fill="#102A43"/><path stroke="#F39A32" strokeWidth="1.5" d="M15 4v82M29 4v82"/>
    <text transform="translate(24.5 45) rotate(90)" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#fff" letterSpacing="1">LADAKH GOLDEN</text>
    <path fill="#071522" d="M18 87h8v6h-8z"/><path d="M7 92h30v22q0 11-9 11H16q-9 0-9-11z" fill="url(#cab)"/>
    <path d="M10 110q12 5 24 0l-2 9q-10 4-20 0z" fill="#9fc8de"/><path stroke="#0B1F33" strokeWidth="3" d="M7 108H2m35 0h5"/>
    <path stroke="#ffe3a3" strokeWidth="2.5" d="M12 124h5m10 0h5"/></g>
  </svg></div></div></div>}
