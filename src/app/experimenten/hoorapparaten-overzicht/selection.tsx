"use client";
import {Fragment,useRef,useState} from "react";
import Link from "next/link";
import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import {CompactAppointmentForm} from "@/features/appointments/compact-form";
import Image from "next/image";
import {onEar} from "@/features/products/signia-max";

import {models,eur,types,descriptions,net,conditions} from "../signia-overzicht-v3/catalog";
import {useSearchParams} from "next/navigation";
import {logos} from "./products";
import {base,devices,lists,families,type Model,link,typeOf,rechargeable,explain} from "./selection-data";
const sheet=`
.sg .sg-net{display:block;color:#00674f;font-size:16px;line-height:1.45;text-decoration:underline;text-underline-offset:3px;margin-top:3px}
.sg .sg-cost{margin-bottom:10px}
.sg .sg-data .sg-link{padding-inline:8px;font-size:16px}
.sg .sg-grid .sg-data .sg-link{overflow-wrap:anywhere}

.sg{color:#193d34;font-size:18px;line-height:1.55;padding-bottom:80px}
.sg nav{font-size:16px;margin:8px 0;color:#536861}.sg nav a,.sg-row a{color:#00634c;text-decoration:underline;text-underline-offset:4px}
.sg h1,.sg h2,.sg h3{line-height:1.16;letter-spacing:-.035em;font-weight:750;margin:0;text-wrap:balance}
.sg h1{font-size:clamp(34px,4vw,52px)}.sg h2{font-size:clamp(26px,2.4vw,34px)}.sg h3{font-size:25px;margin-top:6px}
.sg p{margin:12px 0;font-size:18px;line-height:1.55}
.sg-top,.sg-help{display:grid;grid-template-columns:1fr 240px;border-radius:26px;overflow:hidden;background:#e8f4ee;align-items:stretch}
.sg-help>div{padding:clamp(24px,3vw,44px);align-self:center}
.sg-help>img{width:100%;height:100%;min-height:0;max-height:345px;object-fit:cover}
.sg-promises,.sg-tools,.sg-count,.sg-options,.sg-bar>div{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.sg-promises{margin:14px 0 22px;font-size:17px;gap:6px 22px}
.sg-promises span:before{content:"✓";color:#00684f;font-weight:800;margin-right:8px}
.sg button,.sg summary,.sg label,.sg select{cursor:pointer}
.sg .sg-action,.sg .sg-link,.sg-more{display:inline-flex;justify-content:center;align-items:center;min-height:52px;padding:12px 22px;background:#ffa844;color:#182f25;border-radius:13px;font-weight:750;text-decoration:none}
.sg .sg-action:hover{background:#ffbc69}.sg-faq{margin:40px 0}
.sg-types,.sg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:20px 0}
.sg-types button{display:flex;align-items:center;gap:12px;background:white;border-radius:16px;border:1px solid #cadbd4;padding:12px;font-weight:700;text-align:left;line-height:1.3}
.sg-types img,.sg-types svg{width:clamp(42px,4vw,62px);height:60px;object-fit:contain;mix-blend-mode:multiply;flex:none}
.sg small{display:block;color:#506960;font-size:16px;font-weight:500;line-height:1.45}
.sg-types button[aria-pressed=true]{background:#e8f6f0;box-shadow:inset 0 0 0 1px #007458;border-color:#007458}
.sg-tools{justify-content:space-between;padding:15px 0;border-bottom:1px solid #dae7e0}
.sg-tools input[type=search],.sg-tools select{background:white;border:1px solid #aebfb7;border-radius:12px;padding:11px 14px;max-width:100%;font-size:17px;color:#183a31}
.sg-tools input[type=search]{width:34%}.sg label{display:flex;align-items:center;gap:10px;min-height:44px;font-size:17px}
.sg input[type=checkbox]{width:21px;height:21px;accent-color:#006c52}
.sg-count{justify-content:space-between;margin:16px 0;font-size:16px}
.sg-count button,.sg-bar button:first-of-type{text-decoration:underline;text-underline-offset:4px;min-height:44px}
.sg-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.sg article{border:1px solid #dce7e1;border-radius:22px;display:flex;flex-direction:column;overflow:hidden;background:white}
.sg-photo{background:radial-gradient(white,#f2f7f4);display:grid;place-items:center}
.sg-photo img{width:100%;height:194px;object-fit:contain;mix-blend-mode:multiply}
.sg-data{display:flex;flex-direction:column;align-items:stretch;flex:1;padding:16px 20px 10px}
.sg-data p{color:#40554e;flex:1}
.sg-options{gap:6px;margin:6px 0;font-size:16px}
.sg-options button{height:44px;min-width:40px;border:1px solid #bed3c9;border-radius:11px;font-weight:bold}
.sg-options button[aria-pressed=true],.sg .sg-link{background:#00684f;color:white}
.sg .sg-link:hover{background:#004d3b}.sg-data label{justify-content:center;margin-top:5px}
.sg-cost{margin:12px 0 16px}.sg-cost strong{font-size:28px}.sg-cost small:last-child{color:#066249}
.sg-help{grid-column:1/-1;grid-template-columns:1fr 1.65fr;margin:10px 0}.sg-more{display:flex;margin:24px auto;background:#e6f4ee}
.sg-faq details{border-bottom:1px solid #dce7e1;padding:18px 0}.sg-faq summary{font-weight:650}
.sg-bar{position:fixed;inset:auto 0 0;background:#103e34;color:white;padding:10px 0 calc(10px + env(safe-area-inset-bottom));z-index:90}
.sg-bar>div{justify-content:center;gap:22px}.sg dialog{margin:auto;border-radius:20px;width:min(680px,95vw);padding:22px;max-height:88dvh;color:#173c32;background:white}
.sg dialog::backdrop{background:#082c2380}.sg-row{display:flex;align-items:center;gap:12px;border-top:1px solid #dce7e1;padding:16px 0}.sg-row img{width:74px}.sg-row div{flex:1}.sg-row p{font-size:16px;margin:5px 0}.sg-row button{font-size:26px;width:44px}
.sg :focus-visible{outline:3px solid #1977ba;outline-offset:3px}
@media(max-width:1020px){.sg-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sg-tools input[type=search]{width:100%}}
.sg-top>div{padding:18px 28px;align-self:center}
.sg-top h1{font-size:clamp(30px,3vw,40px)}
.sg-top p{margin:5px 0}
.sg-top>img{width:100%;height:100%;max-height:174px;object-fit:cover;object-position:50% 46%}
.sg-promises{margin:6px 0 0}
.sg-types{margin:16px 0 0}
.sg-types button{padding:5px 18px;justify-content:center}
.sg-types small{display:inline;margin-left:10px}
.sg-types img,.sg-types svg{height:46px;width:46px}
.sg-tools{padding:12px 0}
.sg-tools select{width:auto;min-width:0;padding-right:28px}
.sg-tools input,.sg label input,.sg-tools select,.sg label{margin:0}
.sg .sg-data label input{min-height:0;padding:0}
.sg-grid>p{grid-column:1/-1}
.sg .sg-tools input[type=checkbox]{min-height:0;padding:0}
.sg article .sg-link{align-self:stretch}
.sg .sg-data label{font-weight:500}
@media(min-width:931px){.sg-tools input[type=search]{width:32%}}
.sg>.wide #modellen>.sg-count{margin:8px 0}
.sg-grid{margin:8px 0 20px}
.sg-toggle{display:none}
.sg h3 a{color:inherit;text-decoration:none}
.sg h3 a:hover{text-decoration:underline}
@media(max-width:930px){
 .sg-types small{display:block;margin:0}
 .sg-types button{padding:6px;font-size:16px}
 .sg-top{grid-template-columns:1fr 180px}
 .sg-top>img{max-height:none;min-height:0}
 .sg-top>div{padding:14px 18px}
}
@media(max-width:700px){
.sg>.wide{width:calc(100% - 32px)}
.sg-top,.sg-help,.sg-grid{grid-template-columns:1fr}
.sg-top{background:none;display:block;border-radius:0}
.sg-top>img,.sg-top .sg-promises{display:none}
.sg-top>div{padding:0}
.sg-top p{font-size:16px;line-height:1.35;margin:5px 0 12px}
.sg-top h1{font-size:clamp(25px,6.8vw,32px)}
.sg nav{font-size:14px;margin:6px 0 12px}
.sg-help>img{height:180px}.sg-help>div{padding:22px}.sg-help .sg-action{width:100%}
.sg-types{gap:6px;margin:8px 0}
.sg-types button{flex-direction:column;justify-content:flex-start;gap:2px;text-align:center;padding:6px 2px;font-size:15px;line-height:1.25;border-radius:12px}
.sg-types small{display:none}.sg-types img,.sg-types svg{height:34px;width:40px}
.sg-toggle{display:block;width:100%;background:#eef6f2;color:#095a47;min-height:44px;border-radius:10px;font-weight:650;font-size:16px}
.sg-tools[data-expanded=false]{display:none}
.sg-tools{gap:4px;padding-top:8px}.sg-tools select{width:100%}
.sg-grid{gap:0}
.sg article{display:grid;grid-template-columns:minmax(0,30%) minmax(0,1fr);align-content:start;column-gap:14px;row-gap:7px;border:0;border-top:1px solid #d6e2dc;border-radius:0;padding:16px 0;overflow:visible}
.sg-data{display:contents}
.sg-photo{grid-area:1/1/5/2;align-self:start;border-radius:14px;overflow:hidden}
.sg-photo img{width:100%;height:auto;aspect-ratio:4/5}
.sg-data>small{grid-area:1/2;font-size:14px}
.sg-data h3{grid-area:2/2;margin:0;font-size:21px;overflow-wrap:anywhere}
.sg-data p{grid-area:3/2;margin:0;font-size:16px;line-height:1.4}
.sg-cost{grid-area:4/2;margin:0;font-size:15px}
.sg-cost strong{font-size:24px}
.sg-cost .sg-selected{display:none}
.sg-cost small{font-size:15px}
.sg-options{grid-column:1/-1;justify-content:flex-start;margin:3px 0;gap:7px}
.sg-options button{min-width:0;width:44px;flex-shrink:1}
.sg-options span{width:30%;flex-shrink:1;text-align:center}
.sg .sg-data label{grid-area:6/1;margin:0;gap:4px;font-size:14px;flex-direction:column;line-height:1.15}
.sg .sg-data .sg-link{grid-area:6/2;min-height:48px;font-size:17px;padding:8px}
.sg-help{margin:10px 0 22px}
.sg-bar>div{gap:10px;width:96%;font-size:15px}.sg-bar .sg-action{padding:9px;min-height:46px}.sg-row img{display:none}

.sg-filter-wrap{position:sticky;top:0;z-index:6;background:white;padding:5px 0}
.sg-filter-wrap:has(input:focus){position:relative}
.sg article,.sg button,.sg a,.sg input{scroll-margin-block:72px}
.sg-types button{font-size:clamp(13px,3.8vw,16px)}

.sg .sg-data .sg-link{min-height:48px}
.sg .sg-data label{min-height:48px}
}
.sg-pickers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0 0}
.sg .sg-pickers label{font-weight:650;min-width:0;gap:12px}
.sg-pickers select{width:100%;min-width:0;min-height:50px;border:1px solid #96b8ad;background:white;color:#124c40;border-radius:12px;padding:8px 12px;font-size:18px;font-weight:550}
.sg-pickers select:focus-visible{outline:3px solid #008463;outline-offset:2px}
.sg-photo{position:relative}
.sg-rank{position:absolute;top:10px;left:10px;display:grid;place-items:center;min-width:36px;height:36px;border-radius:50%;background:#00684f;color:white;font-size:19px;font-weight:750;z-index:1}
@media(max-width:700px){.sg-pickers{gap:10px;margin-top:8px}.sg .sg-pickers label{display:grid;gap:3px;font-size:16px;grid-template-columns:minmax(0,1fr)}.sg-pickers select{font-size:16px;padding:6px;min-height:46px}.sg-rank{top:2px;left:2px;height:28px;min-width:28px;font-size:16px}}
`;
const compact=(s:string)=>s.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g,"");
const categoryPhotos=[2,2,0];
const crosText="Een CROS-zender stuurt geluid van de ene kant naar een hoorapparaat aan uw andere oor. Uw audioloog kan dit met u bespreken als u aan één kant nauwelijks of niets hoort. Welk type zender past, hangt af van het hoorapparaat aan uw andere oor.";
const faqItems=[["Wat is het verschil tussen Signia Silk en Pure?","Signia Silk is een compact in-het-oor-model. Pure is een toestel met een behuizing achter het oor en een luidspreker in het oor. Welk type geschikt is, hangt af van uw gehoor en voorkeuren."],["Zijn Signia hoorapparaten oplaadbaar?","Veel Signia-modellen zijn oplaadbaar, maar er zijn ook uitvoeringen met vervangbare batterijen. Gebruik het filter om oplaadbare toestellen te bekijken."],["Kan ik een Signia-hoorapparaat eerst proberen?","U kunt uw hoorapparaat 60 dagen vrijblijvend proberen. Een audioloog kan uitleggen hoe het proberen en aanpassen verloopt."],["Hoe kies ik tussen verschillende Signia-techniekniveaus?","Een hoger techniekniveau biedt doorgaans meer mogelijkheden voor complexe luisteromgevingen. Het is verstandig dit af te stemmen op uw gehoor en dagelijkse gebruik."],["Kan ik hulp krijgen bij het kiezen?","Ja. U kunt online een afspraak aanvragen. De afsprakenmedewerker neemt contact met u op om de afspraak te bespreken."]];

export default function Selection(){
 const params=useSearchParams();
 const brand=Object.keys(logos).find(b=>b===params.get("merk"))||"";
 const topic=lists.find(t=>t[0]===params.get("toplijst"));
 const kind=Number(params.get("type"))||0,power=params.get("accu")==="1",search=params.get("zoek")||"",sort=params.get("sortering")||"default";
 const [compare,setCompare]=useState<Model[]>([]),[more,setMore]=useState(false);
 const [filters,setFilters]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 function change(key:string,value:string){
  const next=new URLSearchParams(params.toString());
  next.delete("aanbod");
  if(value)next.set(key,value);else next.delete(key);
  next.sort();
  const url=base+"?"+(next.toString()||"aanbod=alle");
  if(key==="zoek")window.history.replaceState(null,"",url);else window.history.pushState(null,"",url);
  setMore(false);
 }
 const reset=()=>{window.history.pushState(null,"",base+"?aanbod=alle");setMore(false)};
 const selection=devices.filter(d=>!topic||(topic[0]==="charge"?d.power:d.topics.includes(topic[0])));
 const ranked=topic?families.filter(f=>selection.some(d=>d.family===f)).slice(0,5):[];
 const title=topic?"Toplijst: "+topic[1]:brand?brand+" hoorapparaten":"Alle hoorapparaten";
 const matched=selection.filter(d=>(!brand||d.brand===brand)&&(!power||rechargeable(d))&&search.trim().toLowerCase().split(/\s+/).every(w=>compact((d.brand==="Signia"?"Signia ":"")+d.label).includes(compact(w))));
 function groups(k:number){
  return families.map(f=>matched.filter(d=>d.family===f&&(!k||typeOf(d)===k)).sort((a,b)=>a.price-b.price)).filter(g=>g.length);
 }
 const rows=groups(kind);
 if(sort!=="default")rows.sort((a,b)=>sort==="az"?a[0].family.localeCompare(b[0].family):(sort==="low"?1:-1)*(a[0].price-b[0].price));
 const toggle=(d:Model)=>setCompare(old=>old.some(x=>x.slug===d.slug)?old.filter(x=>x.slug!==d.slug):old.length<3?[...old,d]:old);
 const chosen=compare.map(d=>d.label).join(", ");
 const help=<aside className="sg-help"><Image src="/images/audicien-aan-huis/advies-aan-huis.webp" alt="Persoonlijk advies bij u thuis" width={760} height={510}/><div><h2>Twijfelt u tussen twee modellen?</h2><p>Onze audioloog helpt u vergelijken. In Berchem, in één van onze 16 andere hoorcentra of gewoon bij u thuis.</p><a className="sg-action" href="#afspraak">Maak een afspraak →</a></div></aside>;
 return <><ProductSiteHeader hideBreadcrumb productName={title}/><main id="main-content" className="sg">
 <style>{sheet}</style>
 <div className="wide">
 <nav aria-label="Kruimelpad"><Link href="/experimenten/hoorapparaten-overzicht">Hoorapparaten</Link>　›　{topic?"Toplijst: "+topic[1]:brand||"Alle modellen"}</nav>
 <section className="sg-top">
 <div><h1>{title}</h1>
 {topic?<p>{topic[2]} De nummers tonen de oorspronkelijke top {ranked.length} van deze lijst.</p>:rows.length>0&&<p>Vanaf <strong>{eur(Math.min(...rows.flat().map(d=>d.price)))}</strong> per toestel, vóór tegemoetkoming.</p>}
 <div className="sg-promises"><span>60 dagen vrijblijvend proberen</span><span>5 jaar garantie</span></div>
 </div>
 <Image src={onEar} unoptimized priority alt="Zo zit de Signia Pure MaX achter het oor" width={800} height={800}/>
 </section>
 <section id="modellen" aria-label="Kies een hoorapparaat">

 <div className="sg-pickers">
 <label>Merk<select value={brand} onChange={e=>change("merk",e.target.value)}><option value="">Alle merken</option>{Object.keys(logos).sort().map(b=><option key={b}>{b}</option>)}</select></label>
 <label>Toplijst<select value={topic?.[0]||""} onChange={e=>change("toplijst",e.target.value)}><option value="">Alle toestellen</option>{lists.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
 </div>
 <div className="sg-types" role="group" aria-label="Draagwijze">{types.map((t,i)=><button key={t} aria-pressed={kind===i} onClick={()=>{change("type",i?String(i):"")}}>
 {i===0?<svg width="42" height="42" viewBox="0 0 42 42" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{[4,23].flatMap(x=>[4,23].map(y=><rect key={x+":"+y} x={x} y={y} width="14" height="14" rx="4"/>))}</svg>:<Image unoptimized src={models[categoryPhotos[i]].img} alt="" width={68} height={68}/>}
 <span>{t}<small>{groups(i).length} {groups(i).length===1?"serie":"series"}</small></span></button>)}</div>
 <div className="sg-filter-wrap"><button type="button" className="sg-toggle" aria-expanded={filters} aria-controls="sg-tools" onClick={()=>setFilters(!filters)}>Zoeken, filteren en sorteren {filters?"−":"+"}</button>
 <div id="sg-tools" className="sg-tools" data-expanded={filters}>
 <input aria-label="Zoek een model" placeholder="Zoek merk of model" type="search" value={search} onChange={e=>{change("zoek",e.target.value)}}/>
 <label><input type="checkbox" checked={power} onChange={e=>{change("accu",e.target.checked?"1":"")}}/> Alleen oplaadbaar</label>
 <select aria-label="Sorteer op" value={sort} onChange={e=>change("sortering",e.target.value==="default"?"":e.target.value)}>
 <option value="default">Standaardvolgorde</option><option value="low">Vanafprijs: laag naar hoog</option><option value="high">Vanafprijs: hoog naar laag</option><option value="az">Naam: A tot Z</option></select>
 </div></div>
 <div className="sg-count"><span role="status">{rows.length} {rows.length===1?"serie":"series"} · {rows.flat().length} {rows.flat().length===1?"uitvoering":"uitvoeringen"}</span>
 {(brand||topic||sort!=="default"||kind!==0||power||search)&&<button onClick={reset}>Wis filters ×</button>}</div>
 <div className="sg-grid">
 {rows.length===0&&<p>{compact(search).includes("cros")?<>{crosText} <a className="underline" href="#afspraak">Vraag advies →</a></>:"Geen resultaten. Kies een ander type of wis uw filters."}</p>}
 {rows.slice(0,more?undefined:6).map((group,i)=>{
 const cheapest=group[0],multi=group.length>1;
 const d=cheapest.family==="Pure Charge&Go MaX" ? (group.find(model=>model.level==="7") ?? cheapest) : cheapest;
 const rank=ranked.indexOf(d.family)+1;
 const checked=compare.some(x=>x.slug===d.slug);
 return <Fragment key={d.family}><article>
 <a href={link(d)} className="sg-photo">{rank>0&&<span className="sg-rank" aria-label={"Nummer "+rank}>{rank}</span>}<Image priority={i===0} src={d.img} unoptimized alt={d.label} width={400} height={400}/></a>
 <div className="sg-data">
 <small>{types[typeOf(d)]} · {rechargeable(d)?"Oplaadbaar":"Batterij"}</small>
 <h3><a href={link(d)}>{d.brand==="Signia"?"Signia ":""}{group.length===1?d.label:d.family}</a></h3>
 <p>{multi?descriptions[d.family]??explain(d):explain(d)}</p>
 <div className="sg-cost" aria-live="polite">
 {multi&&"Vanaf "}<strong>{eur(cheapest.price)}</strong> per toestel
 <a href="#prijsuitleg" className="sg-net">{multi?"Vanaf ":""}{net(cheapest)} na tegemoetkoming (65+)*</a>
 </div>
 <a className="sg-link" href={link(d)}>{multi?"Bekijk "+group.length+" uitvoeringen":"Bekijk toestel"} →</a>
 <label><input type="checkbox" checked={checked} disabled={!checked&&compare.length>=3} onChange={()=>toggle(d)}/> Vergelijken</label>
 </div></article>{i===Math.min(rows.length,3)-1&&help}</Fragment>
 })}
 </div>
 {rows.length>6&&!more&&<button className="sg-more" onClick={()=>setMore(true)}>Bekijk alle {rows.length} series ↓</button>}

 </section>
 <p id="prijsuitleg">* Voor één oor. {conditions}</p>
 <section className="sg-faq"><h2>Veelgestelde vragen</h2><details id="cros"><summary>Wanneer komt een CROS-zender in beeld?</summary><p>{crosText}</p><a className="underline" href="#afspraak">Vraag advies aan een audioloog →</a></details><details id="prix"><summary>Hoe lees ik de prijs per hoorapparaat?</summary><p>* De eigen opleg is berekend voor één oor. {conditions}</p></details>{brand==="Signia"&&faqItems.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 </div>
 <section className="cro-signia-appointment" id="afspraak"><div className="wide cro-signia-appointment-grid"><div id="rendezvous"><h2>Persoonlijk advies</h2><p>Een audioloog helpt u kiezen op basis van uw gehoor, dagelijkse situaties en budget. Wij bellen u om de afspraak te plannen.</p>{chosen&&<p>Uw selectie: {chosen}</p>}</div><div className="cro-signia-form"><CompactAppointmentForm interest={chosen||title}/></div></div></section>
 {compare.length>0&&<div className="sg-bar"><div className="wide"><span>{compare.length} van 3</span><button onClick={()=>setCompare([])}>Wissen</button><button className="sg-action" onClick={()=>dialog.current?.showModal()}>{compare.length===1?"Bekijk selectie":"Vergelijk nu"} →</button></div></div>}
 <dialog ref={dialog} aria-label="Vergelijk hoorapparaten"><div className="sg-count"><h2>Uw selectie</h2><button onClick={()=>dialog.current?.close()}>Sluiten ×</button></div>
 {compare.map(d=><div className="sg-row" key={d.slug}><Image unoptimized src={d.img} alt="" width={84} height={84}/><div><a href={link(d)}>{d.label}</a><p>{types[typeOf(d)]} · {rechargeable(d)?"Oplaadbaar":"Batterij"} · <strong>{eur(d.price)}</strong></p><p>{explain(d)}</p><small>{net(d)} na tegemoetkoming (65+, één oor)*</small></div><button aria-label={"Verwijder "+d.label} onClick={()=>{toggle(d);if(compare.length===1)dialog.current?.close()}}>×</button></div>)}
 <a className="sg-action" href="#afspraak" onClick={()=>dialog.current?.close()}>Bespreek uw keuze →</a></dialog>
 </main><ProductSiteFooter/></>;
}
