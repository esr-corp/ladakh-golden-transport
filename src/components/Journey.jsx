import {useRef,useLayoutEffect} from 'react';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {MotionPathPlugin} from 'gsap/MotionPathPlugin';
gsap.registerPlugin(ScrollTrigger,MotionPathPlugin);
const road='M20 260C180 260 200 90 380 100S560 280 740 250 880 90 980 110';
const stops=[['Parcel','Daily parcel requirements, booked from Delhi.',190,188],['FTL','A full truck for your consignment.',400,102],['PTL','Share truck space for smaller loads.',660,255],['Warehousing','Storage support for cargo movement.',900,125]];
export default function Journey(){
 const ref=useRef();
 useLayoutEffect(()=>{const mm=gsap.matchMedia(ref);
  mm.add('(min-width:900px) and (min-height:600px) and (prefers-reduced-motion:no-preference)',()=>{
   const t=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:ref.current,start:'top top',end:'+=2200',pin:true,scrub:.6}});
   t.fromTo('.draw',{strokeDashoffset:1},{strokeDashoffset:0,duration:4},0)
    .to('.truck',{motionPath:{path:'.route',align:'.route',alignOrigin:[.5,.8],autoRotate:true},duration:4},0)
    .to('.hills',{x:-80,duration:4},0);
   gsap.utils.toArray('.stop').forEach((e,i)=>t.from(e,{autoAlpha:0,y:24,duration:.4},.4+i));
   t.from('.end',{autoAlpha:0,y:20,duration:.4},4);
  });return()=>mm.revert()},[]);
 return <section ref={ref} className="journey"><div className="wrap">
  <h2>Every shipment has a journey.</h2>
  <svg viewBox="0 0 1000 340" aria-hidden="true">
   <path className="hills" fill="#143653" d="M0 340V210l150-70 170 90 190-130 210 120 160-80 200 90v110z"/>
   <path d={road} fill="none" stroke="#4a6274" strokeWidth="34" strokeLinecap="round"/>
   <path d={road} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="14 14" opacity=".6"/>
   <path className="route draw" d={road} fill="none" stroke="#F39A32" strokeWidth="6" pathLength="1" strokeDasharray="1"/>
   {stops.map(s=><circle key={s[0]} cx={s[2]} cy={s[3]} r="9" fill="#fff" stroke="#F39A32" strokeWidth="5"/>)}
   <g className="truck"><rect width="62" height="30" rx="4" fill="#fff"/><path fill="#F39A32" d="M65 6h15l11 13v11H65z"/>{[12,28,76].map(x=><circle key={x} cx={x} cy="32" r="7" fill="#071522" stroke="#ccd" strokeWidth="2"/>)}</g>
  </svg>
  <ol>{stops.map(s=><li className="stop" key={s[0]}><h3>{s[0]}</h3><p>{s[1]}</p></li>)}</ol>
  <a href="#quote" className="btn end">Get a quote</a>
 </div></section>}
