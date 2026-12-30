import {useState,useRef,useLayoutEffect} from 'react';
import {Menu,X,Phone,MessageCircle,MapPin,Mail,ChevronDown,Package,Truck,Boxes,Warehouse} from 'lucide-react';
import gsap from 'gsap';
import logo from './assets/logo.png';
import {phones,email,wa,nav,offices,services} from './data';
import Photo from './components/Photo';import Journey from './components/Journey';import IndiaMap from './components/IndiaMap';
import Socials from './components/Socials';
import RoadTruck from './components/RoadTruck';
import Quote from './components/Quote';
const Brand=()=><a href="#home" className="brand"><img src={logo} alt="Ladakh Golden Transport logo"/><span>Ladakh Golden<br/>Transport</span></a>;
export default function App(){
 const [open,setOpen]=useState(false),root=useRef();
 useLayoutEffect(()=>{const mm=gsap.matchMedia(root);
  mm.add('(prefers-reduced-motion:no-preference)',()=>{
   gsap.from('.line>span',{yPercent:110,stagger:.12,duration:.9,ease:'power3.out'});
   const hero={trigger:'.hero',start:'top top',end:'bottom top',scrub:.5};
   gsap.fromTo('.hero .photo',{scale:1.14},{scale:1,yPercent:6,ease:'none',scrollTrigger:hero});
   gsap.to('.hero .wrap',{y:-48,opacity:.15,ease:'none',scrollTrigger:{...hero,start:'20% top'}});
   gsap.utils.toArray('.reveal').forEach(e=>gsap.fromTo(e,{clipPath:'inset(14% 6% 14% 6% round 16px)',opacity:.3},{clipPath:'inset(0% 0% 0% 0% round 16px)',opacity:1,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 85%'}}));
   gsap.utils.toArray('.service img,.visual img').forEach(e=>gsap.fromTo(e,{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'center center',scrub:true}}));
   gsap.fromTo('.edge,.routeline',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:2.2,stagger:.2,scrollTrigger:{trigger:'.map',start:'top 75%'}});
   gsap.utils.toArray('.rise').forEach(e=>gsap.from(e,{autoAlpha:0,y:30,scrollTrigger:{trigger:e,start:'top 88%'}}));
  });return()=>mm.revert()},[]);
 return <div ref={root}>
  <div className="top"><div className="wrap"><span>Daily parcel and freight transportation</span><span>{phones.map(p=><a key={p} href={`tel:+91${p}`}>{p}</a>)}<a href={`mailto:${email}`}>{email}</a></span></div></div>
  <header><div className="wrap"><Brand/>
   <nav className={open?'open':''}>{nav.map(([l,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{l}</a>)}<a href="#quote" className="btn" onClick={()=>setOpen(false)}>Get a quote</a><Socials/></nav>
   <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
  <main>
   <section id="home" className="hero"><Photo name="hero" alt="Freight trucks parked at a logistics warehouse"/><div className="shade"/><div className="wrap">
    <h1>{['Moving Your','Business Forward.'].map(t=><span className="line" key={t}><span>{t} </span></span>)}</h1>
    <p className="lead">Reliable parcel, FTL, PTL and freight transportation solutions designed to keep your business moving.</p>
    <div className="actions"><a href="#quote" className="btn">Get a Quote</a><a href="#services" className="btn ghost">Explore Our Services</a></div>
    <ul className="strip">{[[Package,'Daily Parcel'],[Truck,'FTL'],[Boxes,'PTL'],[Warehouse,'Warehousing']].map(([I,t])=><li key={t}><I size={20}/>{t}</li>)}</ul></div>
    <a href="#about" className="cue" aria-label="Scroll to introduction"><ChevronDown/></a></section>
   <section id="about" className="wrap sec intro"><Photo name="team" alt="Cargo operations" className="reveal"/><div className="rise"><h2>Cargo and freight transportation from Delhi.</h2><p>Ladakh Golden Transport handles daily parcels, full and part truck loads, cargo, freight and warehousing requirements.</p><p>With a head office at Sanjay Gandhi Transport Nagar and a branch at Tis Hazari, you can speak to our team about your shipment and arrange FTL or PTL booking.</p></div></section>
   <section id="services" className="grey"><div className="wrap sec"><h2>Our services</h2>{services.map(([t,d,img],i)=><article key={img} className={'service v'+i}><Photo name={img} alt={t} className="reveal"/><div className="copy rise"><h3>{t}</h3><p>{d}</p><a className="link" href={wa('I would like to ask about '+t)} target="_blank" rel="noreferrer">Ask about {t.toLowerCase()}</a></div></article>)}</div></section>
   <section id="fleet" className="wrap sec"><h2>Choose the right load option</h2><p>Vehicle availability is confirmed by our team for each shipment.</p><div className="table">{[['Parcels','Daily parcel service','Cartons and smaller consignments'],['Part load','PTL','Goods that do not fill a truck'],['Full load','FTL','Consignments needing a dedicated truck']].map(r=><div className="rise" key={r[0]}><h3>{r[0]}</h3><b>{r[1]}</b><span>{r[2]}</span></div>)}</div></section>
   <section className="dark"><div className="wrap sec network"><div><h2>Transportation built around your business.</h2><dl>{[['Flexible transport solutions','Parcel, part load or full load, to suit the consignment.'],['Parcel and freight services','Daily dispatch, cargo, freight and warehousing with one company.'],['Business-focused approach','We start with your goods, route and schedule.'],['Direct customer assistance','Call or message our team about your requirement.']].map(([a,b])=><div className="rise" key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div><IndiaMap/></div></section>
   <section className="wrap sec"><h2>How to book transportation</h2><ol className="steps">{['Share your requirement','Discuss your shipment','Confirm transportation','Connect with our team'].map((t,i)=><li className="rise" key={t}><b>0{i+1}</b>{t}</li>)}</ol></section>
   <Journey/>
   <section className="wrap sec"><h2>Our offices</h2><div className="split">{offices.map(([t,a])=><div className="office rise" key={t}><MapPin/><h3>{t}</h3><p>{a}</p><a className="link" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a)}>Open in Google Maps</a></div>)}</div></section>
   <section id="quote" className="grey"><div className="wrap sec split"><div className="aside"><h2>Get a quote</h2><p>Tell us what you are moving and where.</p><div className="visual"><Photo name="quote" alt="Goods lorry on an Indian road" className="reveal"/><svg viewBox="0 0 400 100" aria-hidden="true"><path d="M20 80C120 10 250 110 380 25"/><circle cx="20" cy="80" r="7"/><circle cx="380" cy="25" r="7"/></svg></div></div><Quote/></div></section>
   <section id="contact" className="wrap sec split"><div className="aside"><h2>Talk to our team</h2><p>Call, email or message us about your shipment.</p><div className="visual"><Photo name="contact" alt="Loaded truck on an Indian road" className="reveal"/></div></div>
    <div className="contacts">{phones.map(p=><a className="contact" key={p} href={`tel:+91${p}`}><Phone size={20}/><span><small>Call</small>+91 {p}</span></a>)}<a className="contact" href={`mailto:${email}`}><Mail size={20}/><span><small>Email</small>{email}</span></a><a className="btn whats" href={wa('Hello, I have a transport enquiry.')} target="_blank" rel="noreferrer"><MessageCircle size={20}/>Message us on WhatsApp</a></div></section>
  </main>
  <footer className="dark"><div className="wrap cols"><div><Brand/><p>Cargo and freight transportation company.</p><Socials/></div>
   <div><h3>Quick links</h3>{nav.map(([l,id])=><a key={id} href={'#'+id}>{l}</a>)}</div>
   <div><h3>Services</h3>{services.map(s=><a key={s[0]} href="#services">{s[0]}</a>)}</div>
   <div><h3>Contact</h3>{phones.map(p=><a key={p} href={`tel:+91${p}`}>{p}</a>)}<a href={`mailto:${email}`}>{email}</a></div>
   <div><h3>Offices</h3>{offices.map(o=><p key={o[0]}>{o[0]}: {o[1]}</p>)}</div></div><p className="wrap credits">Stock photo sources (Wikimedia Commons): <a href="https://commons.wikimedia.org/wiki/File:Refrigerated_transporters_in_India.jpg" target="_blank" rel="noreferrer">truck trailers</a>, <a href="https://commons.wikimedia.org/wiki/File:India_Trip_2009.jpg" target="_blank" rel="noreferrer">lorry</a>, <a href="https://commons.wikimedia.org/wiki/File:Truck_carrying_a_large_load_in_Indore_(front_view).JPG" target="_blank" rel="noreferrer">loaded truck</a></p></footer>
  <RoadTruck/>
  <div className="float"><a className="wa" href={wa('Hello, I have a transport enquiry.')} target="_blank" rel="noreferrer"><MessageCircle size={20}/>Chat on WhatsApp</a><a className="call" href="tel:+919990479077"><Phone size={20}/>Call Us: 9990479077</a></div>
 </div>}
