import {useState} from 'react';
const u=id=>`https://unsplash.com/photos/${id}/download?force=true&w=1600`;
const c=f=>`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=1600`;
const stock={quote:c('India Trip 2009.jpg'),contact:c('Truck carrying a large load in Indore (front view).JPG'),hero:u('kGoPcmpPT7c'),parcel:u('jpQs15STZZ4'),ftl:u('1yYQ9zbfLHc'),ptl:u('UTT39aMPxwg'),
 warehouse:'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&w=1600',team:u('1gveplodu04')};
export default function Photo({name,alt,className=''}){
 const sources=[`/images/${name}.jpg`,name==='ftl'&&c('Refrigerated transporters in India.jpg'),stock[name]].filter(Boolean),[i,setI]=useState(0);
 return <div className={`photo ${className}`}>{!sources[i]&&<span className="missing">Photo not loaded: add {name}.jpg</span>}{sources[i]&&<img key={i} src={sources[i]} alt={alt} onError={()=>setI(i+1)}/>}</div>}
