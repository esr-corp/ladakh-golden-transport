import india from '../indiaPath';
const D=[180,178],ends=[[83,290],[176,430],[343,300],[454,230],[148,80]];
export default function IndiaMap(){
 return <figure className="map"><svg viewBox="-5 -5 565 625" role="img" aria-label="Map of India with illustrative route lines from Delhi">
  <path d={india} fill="#123455"/><path className="edge" d={india} pathLength="1" fill="none" stroke="#8fb6cf" strokeWidth="1.2"/>
  {ends.map(([x,y],i)=>{const d=`M${D}Q${(D[0]+x)/2+40} ${(D[1]+y)/2-40} ${x} ${y}`;return <g key={i}>
   <path className="routeline" d={d} pathLength="1" fill="none" stroke="#F39A32" strokeWidth="2.5"/>
   <circle className="move" r="4" fill="#fff"><animateMotion dur={`${4+i*.6}s`} repeatCount="indefinite" path={d}/></circle>
   <circle className="pulse" cx={x} cy={y} r="6" fill="#F39A32"/><circle cx={x} cy={y} r="4" fill="#F39A32"/></g>})}
  <g className="pin"><path transform={`translate(${D})`} d="M0 0C-4-9-12-14-12-23a12 12 0 1 1 24 0C12-14 4-9 0 0Z" fill="#F39A32"/><circle cx={D[0]} cy={D[1]-23} r="4" fill="#0B1F33"/></g>
  <text x={D[0]+18} y={D[1]-22} fill="#fff" fontSize="17" fontWeight="700">Delhi offices</text>
 </svg><figcaption>Illustrative graphic, not a map of service routes or coverage. Boundary data: DataMeet, CC BY 2.5 IN.</figcaption></figure>}
