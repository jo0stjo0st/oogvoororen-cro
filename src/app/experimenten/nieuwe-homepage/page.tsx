"use client";
import Link from "next/link";
import Image from "next/image";
import {useRef,useState,useEffect} from "react";
import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import {CompactAppointmentForm} from "@/features/appointments/compact-form";

import {DeviceCard} from "../hoorapparaten-overzicht/device-card";
import {devices} from "../hoorapparaten-overzicht/selection-data";
import {conditions} from "../signia-overzicht-v3/catalog";

const featured=["Pure Charge&Go IX 3","Bernafon Encanta 400 Pro miniRITE","Silk Charge&Go IX 7","Pure Charge&Go IX 7","Styletto IX 7"].map(label=>devices.find(d=>d.label===label)!);
const services=[
 ["Hoorzorg aan huis","Onze audioloog komt bij u langs voor advies en nazorg in uw vertrouwde omgeving.","Zo werkt een huisbezoek","/experimenten/audicien-aan-huis","/images/audicien-aan-huis/advies-aan-huis.webp","Persoonlijk hooradvies tijdens een huisbezoek"],
 ["Klantenservice","Een vraag over uw hoorapparaat, een reparatie of uw afspraak? Wij helpen u graag.","Neem contact op","https://oogvoororen.be/contact","https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=85","Hulp via de computer"],
 ["Webshop","Bestel batterijen, filters, domes en onderhoudsartikelen voor uw hoorapparaat.","Naar de webshop","https://oogvoororen.be/webshop","https://cdn.oogvoororen.nl/x79vYnOhGDu6UM7gwJKdVMfWML3A3HT58f0q3DEo-400.webp","Onderhoudsartikelen voor hoorapparaten"]
];
const steps=[
 ["Hoortest en gesprek","U vertelt wanneer u moeite hebt met horen. De audioloog meet uw gehoor.","M2 12h3m2-5v10m4-14v18m4-15v12m4-9v6m2-3h1"],
 ["Een toestel dat bij u past","U krijgt een advies op basis van uw gehoor, uw dagelijkse leven en uw budget.","M5 10a7 7 0 1 1 12 5c-1.6 1.6-2 2-2.8 4a4 4 0 0 1-7.7-1m2-8a3.5 3.5 0 1 1 6 2.5L12 15m-4-5c0 3 3 1 3 4"],
 ["60 dagen vrijblijvend proberen","U ervaart thuis en onderweg hoe het toestel bevalt. Pas daarna beslist u.","M4 10h16M8 3v4m8-4v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 10 2 2 4-4"]
];
const routes=[
 {title:"Ik wil beter horen",body:"Maak een afspraak voor een hoortest en advies",href:"#afspraak",path:"M4 10h16M8 3v4m8-4v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 10 2 2 4-4"},
 {title:"Ik zoek een hoorapparaat",body:"Bekijk modellen, prijzen en tegemoetkoming",href:"/experimenten/hoorapparaten-overzicht",path:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6"},
 {title:"Ik zoek een hoorcentrum",body:"Vind een van onze 17 hoorcentra",href:"https://oogvoororen.be/onze-hoorcentra",path:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"}
];
export default function HomepageConcept(){
 const [reviewsOpen,setReviewsOpen]=useState(false); const featuredRef=useRef<HTMLDivElement>(null);
 const [edge,setEdge]=useState({start:true,end:false});
 useEffect(()=>{
  const t=featuredRef.current;
  if(!t)return;
  const sync=()=>{
   const start=t.scrollLeft<2,end=t.scrollLeft+t.clientWidth>=t.scrollWidth-2;
   setEdge(prev=>prev.start===start&&prev.end===end?prev:{start,end});
  };
  const observer=new ResizeObserver(sync);
  observer.observe(t);
  t.addEventListener("scroll",sync,{passive:true});
  sync();
  return ()=>{observer.disconnect();t.removeEventListener("scroll",sync)};
 },[]);
 function move(dir:number){
  const t=featuredRef.current;
  if(!t)return;
  const max=t.scrollWidth-t.clientWidth;
  const origin=t.children[0].getBoundingClientRect().left;
  const stops=Array.from(t.children,el=>Math.min(max,el.getBoundingClientRect().left-origin));
  const left=dir>0?stops.find(x=>x>t.scrollLeft+2):stops.reverse().find(x=>x<t.scrollLeft-2);
  if(left!==undefined)t.scrollTo({left,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 }
 return <><ProductSiteHeader hideBreadcrumb/><main className="cro-home" id="main-content">
 <style>{`
 .home-start{background:#f1f8f4;color:#123e34}
 .home-start .home-layout{display:grid;grid-template-columns:1.04fr 1fr;gap:clamp(28px,4vw,70px);padding-block:clamp(30px,3.2vw,52px)}
 .home-start h1{font-size:clamp(36px,3.45vw,54px);line-height:1.08;letter-spacing:-.043em;font-weight:750;margin:0 0 24px;color:#103d32}
 .home-start .home-tag{margin:0 0 10px;color:#006950;font-size:17px;font-weight:650}
 .home-start .home-photo{position:relative;overflow:hidden;border-radius:26px 26px 86px 26px}
 .home-start .home-photo img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;object-position:88% 40%}
 .home-start nav{display:grid;gap:12px}
 .home-start nav a{display:grid;grid-template-columns:32px 1fr 24px;align-items:center;gap:16px;padding:17px 20px;background:white;color:#0b4538;text-decoration:none;border:1px solid #c8ded4;border-radius:17px;box-shadow:0 3px 6px #11362b05;transition:box-shadow .16s,border-color .16s}
 .home-start nav a:first-child{background:#00684f;color:white;border-color:#00684f}
 .home-start nav a:hover{border-color:#008264;box-shadow:0 4px 12px #00523922}
 .home-start nav a:first-child:hover{background:#00543f}
 .home-start nav a:focus-visible{outline:3px solid #176a9d;outline-offset:3px}
 .home-start nav strong{display:block;color:inherit;font-size:clamp(21px,1.65vw,25px);line-height:1.22;letter-spacing:-.025em}
 .home-start nav small{display:block;font-size:17px;line-height:1.35;color:#43645a;margin-top:4px}
 .home-start nav a:first-child small{color:#e5fff6}
 .home-start svg{display:block;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 .home-start .home-perks{display:flex;justify-content:center;flex-wrap:wrap;gap:12px 42px;padding:20px 16px;background:white;font-size:17px;font-weight:600}
 .home-perks span{display:flex;align-items:center;gap:8px}
 .home-start .home-perks svg{color:#00825d;stroke-width:2.5}
 .cro-home #service,.cro-home #afspraak{scroll-margin-top:85px}
 @media(max-width:980px){.home-start .home-layout{grid-template-columns:1.4fr 1fr;gap:22px}.home-start nav a{padding:14px;gap:10px}.home-start .home-photo img{object-position:80% center}}
 @media(max-width:760px){
 .home-start .home-layout{display:flex;flex-direction:column;gap:20px;padding:24px 0 0;width:calc(100% - 32px)}
 .home-start h1{font-size:clamp(30px,7vw,36px);margin-bottom:18px;text-wrap:balance}
 .home-start .home-tag{font-size:16px;margin-bottom:7px}
 .home-start nav{gap:10px}
 .home-start nav a{grid-template-columns:24px 1fr 18px;gap:10px;padding:15px 12px}
 .home-start nav svg{max-width:100%}
 .home-start nav strong{font-size:20px}
 .home-start nav small{font-size:16px}
 .home-start .home-photo{height:clamp(160px,48vw,245px);border-radius:18px 18px 0 0}
 .home-start .home-photo img{object-position:75% 39%}
 .home-start .home-perks{display:grid;justify-content:start;padding:22px 20px;gap:10px}
 }
 `}</style>
 <section className="home-start" id="routes">
 <div className="wide home-layout">
 <div><p className="home-tag">Hoorzorg in Vlaanderen</p>
 <h1>Waarmee kunnen we u helpen?</h1>
 <nav aria-label="Kies uw volgende stap">{routes.map(x=><Link key={x.title} href={x.href}>
 <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d={x.path}/></svg>
 <span><strong>{x.title}</strong><small>{x.body}</small></span>
 <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
 </Link>)}</nav></div>
 <div className="home-photo"><Image unoptimized src="/images/homepage-hero.png" alt="" width={1648} height={928} priority/></div>
 </div>
 <div className="home-perks">{["60 dagen vrijblijvend proberen","5 jaar garantie","17 hoorcentra en hulp aan huis"].map(x=><span key={x}><svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>{x}</span>)}</div>
 </section>
 <style>{`.ovo-block{padding-block:clamp(46px,5vw,82px);font-size:18px;line-height:1.55;color:#183d33}
.ovo-block h2{color:inherit;letter-spacing:-.04em;font-size:clamp(31px,3vw,44px);line-height:1.13;font-weight:750;margin:6px 0 24px}
.ovo-block .ovo-label{color:#00684f;font-weight:700;font-size:17px;margin:0}
.ovo-service-wrap{background:#f1f8f4}
.ovo-services{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.ovo-services a{background:#fff;border-radius:22px;overflow:hidden;text-decoration:none;color:inherit;display:flex;flex-direction:column;border:1px solid #dce7e1}
.ovo-services a:hover{border-color:#008266;box-shadow:0 6px 18px #00372912}
.ovo-services img{width:100%;aspect-ratio:1.72;object-fit:cover;height:auto}
.ovo-services h3{margin:22px 22px 8px;font-size:25px;line-height:1.18;font-weight:750;letter-spacing:-.03em}
.ovo-services p{margin:0 22px 20px;flex:1;color:#40554e}
.ovo-services strong{display:flex;align-items:center;justify-content:space-between;margin:0 22px 20px;color:#00684f}
.ovo-services strong span{font-size:25px}
.ovo-products header{display:flex;align-items:center;justify-content:space-between;gap:14px}
.ovo-track{display:grid;grid-auto-flow:column;grid-auto-columns:calc((92% - 66px)/3);gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;padding-bottom:12px}
.ovo-track article{scroll-snap-align:start;scroll-snap-stop:always;min-width:0}
.ovo-track[data-more=true]{mask-image:linear-gradient(to right,#000 94%,transparent 100%)}
.ovo-track::-webkit-scrollbar{display:none}
.ovo-products header button:disabled{opacity:.35;cursor:default;background:transparent}
.ovo-services a:last-child img{object-fit:contain;background:#f7faf9;mix-blend-mode:multiply}
.ovo-track .sg-data h3{text-wrap:balance}
@media(min-width:981px) and (max-width:1120px){.ovo-track{grid-auto-columns:calc((90% - 44px)/2)}}
.ovo-products header button{border:1px solid #b7d2c8;border-radius:50%;width:48px;height:48px;font-size:24px;color:#00684f;margin-left:8px;cursor:pointer}
.ovo-products header button:hover{background:#e8f5ee}
.ovo-products footer{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-top:12px}
.ovo-products footer p{font-size:16px;max-width:640px;color:#40554e;margin:0}
.ovo-products footer a{color:#00684f;font-weight:700;text-decoration:underline;text-underline-offset:4px}
.ovo-path{background:#064d40;color:white;display:grid;grid-template-columns:42% 1fr;gap:7%;padding:clamp(28px,4vw,60px);border-radius:28px;position:relative;overflow:hidden;isolation:isolate;margin-bottom:50px}
.ovo-path:before{content:"";position:absolute;z-index:-1;width:550px;height:550px;border-radius:50%;bottom:-435px;left:-140px;box-shadow:0 0 0 32px #14735d55,0 0 0 66px #14735d44,0 0 0 100px #14735d33}
.ovo-path .ovo-label{color:#a6e6cd}
.ovo-path h2{color:white;margin:10px 0 16px}
.ovo-path p{color:#e1f4ed;margin:0}
.ovo-path a{background:#ffb653;color:#18352c;display:inline-flex;align-items:center;padding:14px 22px;min-height:54px;border-radius:13px;font-weight:750;text-decoration:none;gap:22px;justify-content:center;margin-top:26px}
.ovo-path ol{margin:0;padding:0;display:grid;gap:26px;list-style:none}
.ovo-path li{display:grid;grid-template-columns:58px 1fr;align-items:start;gap:18px;position:relative}
.ovo-path li:not(:last-child):before{content:"";width:1px;position:absolute;top:57px;bottom:-26px;left:29px;background:#77b7a3}
.ovo-path svg{background:#dff7ed;stroke:#00624c;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;fill:none;border-radius:50%;padding:13px;width:58px;height:58px}
.ovo-path h3{font-size:22px;letter-spacing:-.02em;color:white;line-height:1.3;margin:0 0 4px;font-weight:700}
@media(max-width:980px){.ovo-track{grid-auto-columns:calc((90% - 44px)/2)}.ovo-services{gap:12px}.ovo-services h3,.ovo-services p,.ovo-services strong{margin-inline:14px}}
@media(max-width:760px){.ovo-services,.ovo-path{grid-template-columns:1fr;gap:18px}.ovo-block{width:calc(100% - 32px)}.ovo-services h3,.ovo-services p,.ovo-services strong{margin-inline:20px}.ovo-path{padding:26px 20px;gap:26px}.ovo-path>div{display:contents}.ovo-path h2{margin:-16px 0 -12px}.ovo-path a{order:3;margin:0}.ovo-path li{gap:12px;grid-template-columns:46px 1fr}.ovo-path svg{width:46px;height:46px;padding:9px}.ovo-path li:not(:last-child):before{left:23px;top:46px}.ovo-path h3{font-size:20px}.ovo-path p{font-size:17px}.ovo-products footer{display:grid}.ovo-products header{display:block}.ovo-products header button{margin:0 8px 12px 0}}
@media(max-width:700px){.ovo-track{grid-auto-columns:86%;gap:12px;margin-right:-16px}
.ovo-track:after{content:""}
.ovo-track{grid-template-columns:repeat(${featured.length},86%) calc(14% - 12px)}
.ovo-track .ovo-device{border:1px solid #dce7e1;border-radius:18px;padding:12px 10px;column-gap:9px;grid-template-columns:28% minmax(0,1fr)}
.ovo-track .sg-data .sg-link{grid-column:1/-1}
.ovo-track .sg-data h3{font-size:20px}
.ovo-track .sg-data .sg-cost{font-size:15px}
.ovo-track .sg-net{font-size:15px}
.ovo-track .sg-photo img{aspect-ratio:3/5}
.ovo-track[data-more=true]{mask-image:linear-gradient(to right,#000 91%,transparent 100%)}.ovo-products header{display:flex;align-items:flex-end}.ovo-products header button{width:42px;height:42px;margin:0 0 14px 4px}.ovo-products header>div:last-child{display:flex}.ovo-products h2{font-size:28px;margin-bottom:12px}}`}</style>
 <section className="ovo-service-wrap" id="service"><div className="wide ovo-block"><p className="ovo-label">Service en onderhoud</p><h2>Direct naar</h2>
 <div className="ovo-services">{services.map(([title,body,cta,url,img,alt])=><a key={title} href={url}>
 <Image unoptimized src={img} width={760} height={440} alt={alt}/><h3>{title}</h3><p>{body}</p><strong>{cta}<span aria-hidden="true">→</span></strong></a>)}</div>

 </div></section>
 <section className="wide ovo-block ovo-products" id="toestellen"><header><div><p className="ovo-label">Modellen en prijzen</p><h2>Uitgelichte hoorapparaten</h2></div>
 <div><button type="button" disabled={edge.start} aria-controls="reeks" aria-label="Vorige hoorapparaten" onClick={()=>move(-1)}>←</button><button type="button" disabled={edge.end} aria-controls="reeks" aria-label="Volgende hoorapparaten" onClick={()=>move(1)}>→</button></div></header>
 <div className="ovo-track" id="reeks" data-more={!edge.end} role="region" aria-label="Uitgelichte hoorapparaten" tabIndex={0} ref={featuredRef}>{featured.map(d=><DeviceCard key={d.slug} device={d} group={[d]}/>)}</div>
 <footer><p id="prijsuitleg">* Voor één oor. {conditions}</p><Link href="/experimenten/hoorapparaten-overzicht">Bekijk alle hoorapparaten →</Link></footer></section>
 <section className="wide ovo-block ovo-path"><div><p className="ovo-label">Persoonlijk advies</p><h2>Wij helpen u beter horen</h2><p>Een gesprek aan tafel, een wandeling met vrienden of de televisie thuis. Waar wilt u graag weer meer van meekrijgen?</p><a href="#afspraak">Maak een afspraak <span aria-hidden="true">→</span></a></div>
 <ol>{steps.map(([title,body,path])=><li key={title}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path}/></svg><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
 </section>
 <section className="wide cro-home-section cro-local-reviews"><div className="cro-local-reviews-top"><div><p className="eyebrow">Ervaringen van klanten</p><h2>Wat vinden klanten van Oogvoororen?</h2><p>Lees hoe onze klanten de hoortest, het advies en de begeleiding ervaren.</p></div><div className="cro-home-review-score"><span>★★★★★</span><strong>9,4</strong><small>Beoordeling door onze klanten</small></div></div><div className="cro-local-review-teasers"><article><span>★★★★★</span><strong>Persoonlijke begeleiding</strong><p>Bekijk wat klanten vertellen over de begeleiding door onze audiciens.</p></article><article><span>★★★★★</span><strong>Rustig de tijd nemen</strong><p>Lees ervaringen over hoortesten, het uitproberen en aanpassen.</p></article><article><span>★★★★★</span><strong>Ook na de aanschaf</strong><p>Ontdek ervaringen met de nazorg voor bestaande klanten.</p></article></div><button className="cro-local-reviews-button" onClick={()=>setReviewsOpen(true)}>Bekijk alle beoordelingen →</button></section>
 <section className="cro-home-appointment-bg" id="afspraak"><div className="wide cro-home-appointment"><div><p className="eyebrow">Een eerste stap</p><h2>Laat ons met u meedenken</h2><p>U hoeft nog geen merk of model te kiezen. We bellen u om uw gehoorwensen en de mogelijkheden voor een afspraak te bespreken.</p><ul><li>Persoonlijk hooradvies en hoortest</li><li>Geen aankoopverplichting</li><li>U kiest samen met ons de passende vervolgstap</li></ul></div><div className="cro-home-form"><h3>Vraag een afspraak aan</h3><CompactAppointmentForm interest="homepage-advies"/></div></div></section>
 {reviewsOpen&&<div className="cro-local-review-overlay" role="presentation" onClick={()=>setReviewsOpen(false)}><div className="cro-local-review-dialog" role="dialog" aria-modal="true" aria-label="Klantbeoordelingen van alle Oogvoororen locaties" onClick={e=>e.stopPropagation()}><div className="cro-local-review-dialog-head"><div><p className="eyebrow">Alle locaties</p><h2>Ervaringen met Oogvoororen</h2><p>Ervaringen van onze klanten</p></div><button onClick={()=>setReviewsOpen(false)} aria-label="Sluit beoordelingen">✕</button></div><div className="cro-local-review-scroll"><p>Lees ervaringen van onze klanten.</p>{["Persoonlijk advies","Hoortest en begeleiding","Hoorapparaten uitproberen","Service voor bestaande klanten","Algemene ervaringen"].map(topic=><div className="cro-local-review-placeholder" key={topic}><strong>{topic}</strong><p></p></div>)}</div><div className="cro-local-review-dialog-foot"><a href="https://oogvoororen.be/hoorcentrum/berchem" target="_blank" rel="noopener noreferrer">Bekijk de huidige locatiepagina ↗</a><button onClick={()=>setReviewsOpen(false)}>Sluiten</button></div></div></div>}</main><ProductSiteFooter/></>;
}
