import Image from "next/image";
import {eur,types,descriptions,net} from "../signia-overzicht-v3/catalog";
import {type Model,typeOf,rechargeable,explain,link} from "./selection-data";
import "./device-card.css";

export function DeviceCard({device:d,group,children,priority=false}:{device:Model;group:Model[];children?:React.ReactNode;priority?:boolean}){
 const cheapest=group[0], multi=group.length>1;
 return <article className="ovo-device">
 <a href={link(d)} className="sg-photo"><Image priority={priority} src={d.img} unoptimized alt={d.label} width={400} height={400}/></a>
 <div className="sg-data">
 <small>{types[typeOf(d)]} · {rechargeable(d)?"Oplaadbaar":"Batterij"}</small>
 <h3><a href={link(d)}>{d.brand==="Signia"?"Signia ":""}{group.length===1?d.label:d.family}</a></h3>
 <p>{multi?descriptions[d.family]??explain(d):explain(d)}</p>
 <div className="sg-cost" aria-live="polite">
 {multi&&"Vanaf "}<strong>{eur(cheapest.price)}</strong> per toestel
 <a href="#prijsuitleg" className="sg-net">{multi?"Vanaf ":""}{net(cheapest)} na tegemoetkoming (65+)*</a>
 </div>
 <a className="sg-link" href={link(d)}>{multi?"Bekijk "+group.length+" uitvoeringen":"Bekijk toestel"} →</a>
 {children}
 </div></article>;
}
