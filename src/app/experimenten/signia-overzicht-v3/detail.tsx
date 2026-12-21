"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import {CompactAppointmentForm} from "@/features/appointments/compact-form";
import {models, type Model,eur,money,allowance,link,net,conditions,explain,rechargeable,typeOf,types} from "./catalog";
import {onEar} from "@/features/products/signia-max";

const maxInfo:Record<string,[string,string]>={
 "3":["Samen aan tafel","Ondersteuning in groep en demping van korte geluiden zoals rinkelend bestek."],
 "5":["Wisselende sprekers","Extra hulp als het gesprek van de ene naar de andere kant gaat. Voor galm kiest u een apart programma."],
 "7":["Drukte en galm","De meeste ondersteuning voor gesprekken in groep. De MaX 7 vermindert galm automatisch, zonder dat u van programma hoeft te wisselen."]
};
const tier:Record<string,string>={"1":"Stille omgeving","2":"Dagelijkse gesprekken","3":"Kleine groepen","5":"Wisselende sprekers","7":"Drukke gezelschappen"};
const nlPrices:Record<string,number>={"3":1700,"5":2045,"7":2245};
const nlLink=(d:Model)=>"/experimenten/signia-max-7?niveau="+d.level;
const root="/experimenten/signia-overzicht-v3";
const sheet=`
.sc{color:#193d34;font-size:18px;line-height:1.55;padding-block:18px 56px}
.sc h1,.sc h2{color:#163d34;font-weight:750;line-height:1.15;letter-spacing:-.035em;margin:12px 0}
.sc h1{font-size:clamp(29px,3vw,42px)}.sc h2{font-size:25px}
.sc p{margin:8px 0 16px;font-size:18px}.sc a:not(.sc-pick,.sc-go){color:#00634c;text-decoration:underline;text-underline-offset:3px}
.sc-grid{display:grid;grid-template-columns: minmax(0, .9fr) minmax(0,1.1fr);grid-template-areas:"photo title" "photo choice";gap:0 44px;margin:12px 0 34px;align-items:start;grid-template-rows:auto 1fr}
.sc-photo{grid-area:photo;position:sticky;top:24px;text-align:center;background:radial-gradient(white,#edf6f1);border-radius:24px;padding:22px}
.sc-photo img{width:100%;height:clamp(260px,28vw,390px);object-fit:contain;mix-blend-mode:multiply;border-radius:16px}
.sc button{cursor:pointer;min-height:44px;background:white;border-radius:12px;padding:8px 16px;color:#075f49;border:1px solid #b9d1c6;font-weight:650;font-size:16px}
.sc button[aria-pressed=true]{background:#075f49;color:white}
.sc-title{grid-area:title}.sc-choice{grid-area:choice}
.sc-pick{display:grid;grid-template-columns:auto 1fr auto;align-items:start;gap:12px;color:#193d34;border:1px solid #c6d9d0;border-radius:16px;padding:14px;margin:10px 0;text-decoration:none}
.sc-pick:hover,.sc-pick[aria-current=page]{border-color:#007459;background:#eff9f4}
.sc-pick[aria-current=page]{box-shadow:inset 0 0 0 1px #007459}
.sc-pick:before{content:"";width:20px;height:20px;margin-top:4px;border-radius:100%;border:2px solid #8da49b;background:white}
.sc-pick[aria-current=page]:before{border:6px solid #007459}
.sc small,.sc-pick small{display:block;color:#465e56;font-size:16px;line-height:1.45;margin-top:4px}
.sc-amount{text-align:right;white-space:nowrap}.sc-amount small{color:#00694e}
.sc-price{border-top:1px solid #d5e5dd;margin:20px 0;padding-top:15px}
.sc-price strong{font-size:27px}.sc-price>div,.sc-bill{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.sc-price .sc-net{color:#00634c;font-weight:700}
.sc-go{display:block;background:#ffab46;color:#153429;font-weight:750;text-align:center;padding:15px;border-radius:14px;text-decoration:none}
.sc summary{cursor:pointer;font-weight:650;color:#00634c;margin:12px 0}.sc details{padding:3px 0 12px}
.sc-bill{padding:14px 0;border-bottom:1px solid #dde7e2}
.sc-advice{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:32px;background:#eff7f3;border-radius:24px;padding:32px}
.sc :focus-visible{outline:3px solid #2877b8;outline-offset:3px}
@media(max-width:800px){.sc-grid{grid-template-columns:100%;grid-template-areas:"title" "photo" "choice";grid-template-rows:auto;gap:8px}.sc-photo{position:static;padding:10px}.sc-photo img{height:168px}.sc-choice h2{font-size:22px}.sc-pick{grid-template-columns:20px 1fr;gap:4px 10px;padding:12px}.sc-amount{grid-column:2;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;text-align:left}.sc-advice{grid-template-columns:100%;padding:18px;gap:12px}.sc-price strong{font-size:23px}.sc{width:calc(100% - 32px)}}
`;
export function Detail({device,nl=false}:{device:Model;nl?:boolean}){
 const [pair,setPair]=useState(false),[worn,setWorn]=useState(false);
 const max=device.family==="Pure Charge&Go MaX";
 const options=models.filter(x=>x.family===device.family).sort((a,b)=>a.price-b.price);
 const price=(d:Model)=>nl?nlPrices[d.level]:d.price;
 const name="Signia "+device.label;
 const country=nl?"NL":"BE";
 const count=pair?2:1;
 return <><ProductSiteHeader country={country} productName={name} hideBreadcrumb/>
 <main className="wide sc" id="main-content"><style>{sheet}</style>
 <Link href={nl?nlLink(options[options.length-1]):root}>← {nl?"Signia MaX 7":"Alle Signia hoorapparaten"}</Link>
 <section className="sc-grid">
 <div className="sc-title"><h1>{name}</h1>
 {!nl&&<div><strong>{eur(device.price)}</strong> per toestel · <strong style={{color:"#00694c"}}>{net(device)}</strong> na tegemoetkoming*<small>* Indicatie 65+, één oor</small></div>}
 <small>{types[typeOf(device)]} · {rechargeable(device)?"Oplaadbaar":"Verwisselbare batterij"}{device.rating&&" · ★ "+device.rating.replace(" / "," uit ")}</small></div>
 <div className="sc-photo"><Image src={worn?onEar:device.img} width={600} height={600} priority unoptimized alt={name+(worn?" achter het oor":"")}/>
 {max&&<div><button aria-pressed={!worn} onClick={()=>setWorn(false)}>Toestel</button> <button aria-pressed={worn} onClick={()=>setWorn(true)}>Gedragen</button></div>}</div>
 <div className="sc-choice">
 {options.length>1?<><h2>Welke uitvoering past bij u?</h2>
 {options.map((d,i)=><Link className="sc-pick" key={d.slug} href={nl?nlLink(d):link(d)} scroll={false} aria-current={device.slug===d.slug?"page":undefined}>
 <span><strong>{max?"MaX ":"Niveau "}{d.level} · {max?maxInfo[d.level][0]:tier[d.level]}</strong>
 <small>{max?maxInfo[d.level][1]:d.level==="7"?"Voor wie vaak gesprekken volgt met veel achtergrondgeluid.":d.level==="5"?"Voor wie regelmatig praat met meerdere mensen tegelijk.":d.level==="3"?"Voor alledaagse gesprekken in een kleinere groep.":"Voor wie vooral één op één praat in rustige ruimtes."}</small></span>
 <span className="sc-amount"><strong>{eur(price(d))}</strong><small>{i===0?"Basisprijs":"+"+eur(price(d)-price(options[0]))+" t.o.v. "+(max?"MaX ":"niveau ")+options[0].level}</small></span>
 </Link>)}</>:null}
 <div className="sc-price" aria-live="polite">
 {nl&&<div>Per toestel <strong>{eur(price(device))}</strong></div>}
 {!nl&&<a href="#berekening">Bereken uw eigen opleg voor één of twee toestellen ↓</a>}
 </div>
 <a href="#afspraak" className="sc-go">Maak een vrijblijvende afspraak →</a>
 <p>{explain(device)}</p>
 {!nl&&<small>60 dagen vrijblijvend proberen · 5 jaar garantie</small>}
 </div></section>
 <section id="berekening"><h2>Wat betaalt u voor {name}?</h2>
 <button aria-pressed={!pair} onClick={()=>setPair(false)}>Eén toestel</button> <button aria-pressed={pair} onClick={()=>setPair(true)}>Twee toestellen</button>
 <div aria-live="polite"><div className="sc-bill">{count} × {eur(price(device))}<strong>{eur(count*price(device))}</strong></div>
 {!nl&&<><div className="sc-bill">Tegemoetkoming 65+<strong>− {money(allowance(count))}</strong></div>
 <div className="sc-bill">Indicatieve eigen opleg voor {pair?"twee toestellen":"één toestel"}<strong>{net(device,count)}</strong></div><p>{conditions}</p></>}</div>
 <a href={(nl?"https://oogvoororen.nl/hoortoestel/":"https://oogvoororen.be/hoorapparaat/")+device.slug}>Alle specificaties en productinformatie →</a>
 </section>
 <section id="afspraak" className="sc-advice"><div><h2>Probeer de {name}</h2><p>Bespreek met uw {nl?"audicien":"audioloog"} waar u beter wilt verstaan. Aan huis of in een hoorcentrum.</p></div><div className="cro-signia-form"><CompactAppointmentForm country={country} interest={name}/></div></section>
 </main><ProductSiteFooter country={country}/></>
}
