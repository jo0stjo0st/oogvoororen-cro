"use client";
import Link from "next/link";
import Image from "next/image";
import {useRef,useState} from "react";
import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import {CompactAppointmentForm} from "@/features/appointments/compact-form";

const routes=[
 {title:"Ik wil beter horen",body:"Maak een afspraak voor een hoortest en advies",href:"#afspraak",path:"M4 10h16M8 3v4m8-4v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 10 2 2 4-4"},
 {title:"Ik zoek een hoorapparaat",body:"Bekijk modellen, prijzen en tegemoetkoming",href:"/experimenten/hoorapparaten-overzicht",path:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6"},
 {title:"Ik zoek een hoorcentrum",body:"Vind uw hoorcentrum of kies hulp aan huis",href:"#service",path:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"}
];
export default function HomepageConcept(){
 const [reviewsOpen,setReviewsOpen]=useState(false); const featuredRef=useRef<HTMLDivElement>(null);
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
 <section className="cro-home-soft" id="service"><div className="wide cro-home-section"><div className="cro-home-section-heading"><p className="eyebrow">Hoorzorg op uw manier</p><h2>U kiest waar we u helpen</h2><p>In een hoorcentrum, bij u thuis of waar mogelijk op afstand. We bespreken samen wat in uw situatie mogelijk is.</p></div><div className="cro-home-service-grid"><article><div className="cro-home-service-icon">⌂</div><h3>In een hoorcentrum</h3><p>Voor een hoortest, persoonlijk advies en het aanpassen van uw hoorapparaat.</p><a href="/experimenten/hoorcentrum-berchem">Ontdek onze hoorcentra →</a></article><article><div className="cro-home-service-icon">♡</div><h3>Een audicien aan huis</h3><p>Persoonlijke service in uw vertrouwde omgeving. De eerste aanpassing vindt doorgaans in een hoorcentrum plaats, tenzij uw NKO-arts het volledige traject aan huis toestaat.</p><a href="/experimenten/audicien-aan-huis">Lees meer over service aan huis →</a></article><article><div className="cro-home-service-icon">◉</div><h3>Service op afstand</h3><p>Voor geschikte toestellen kan een audicien bepaalde aanpassingen ook online uitvoeren.</p><a href="https://oogvoororen.be/e-audicien">Zo werkt online bijregelen →</a></article></div></div></section>
 <section className="wide cro-home-section cro-local-featured" id="toestellen"><div className="cro-local-featured-heading"><div><p className="eyebrow">Hoorapparaten vergelijken</p><h2>Populaire hoorapparaten</h2><p>Van voordelig tot premium. Vergelijk vijf populaire hoorapparaten en hun prijzen.</p></div><div className="cro-local-carousel-controls"><button type="button" aria-label="Vorige hoorapparaten" onClick={()=>featuredRef.current?.scrollBy({left:-350,behavior:"smooth"})}>←</button><button type="button" aria-label="Volgende hoorapparaten" onClick={()=>featuredRef.current?.scrollBy({left:350,behavior:"smooth"})}>→</button></div></div><div className="cro-local-featured-track" ref={featuredRef}>{[
{name:"Signia Pure Charge&Go IX 3",tag:"Voordelige keuze",gross:"€ 1.725",contribution:"€ 1.015,41",discount:null,img:"https://www.signia.net/contentassets/5c59b5c53d224be59140d95e3cf33825/pure-chargego-ix-beige.png",url:"/experimenten/signia-overzicht"},
{name:"Bernafon Encanta 400 Pro miniRITE",tag:"Veelzijdig",gross:"€ 2.245",contribution:"€ 1.535,41",discount:null,img:"https://claso.net/image/catalog/productes-bernafon/bernafon-encanta-landing.png",url:"/experimenten/complete-productpagina"},
{name:"Signia Silk Charge&Go IX 7",tag:"Discreet",gross:"€ 2.045",contribution:"€ 1.335,41",discount:null,img:"https://www.signia.net/contentassets/07efbc431c31486d9b18185e5eb799ce/silk-chargego-ix.png",url:"/experimenten/signia-overzicht"},
{name:"Signia Pure Charge&Go IX 7",tag:"Premium",gross:"€ 2.245",contribution:"€ 1.435,41",discount:"€ 100",img:"https://www.signia.net/contentassets/5c59b5c53d224be59140d95e3cf33825/pure-chargego-ix-beige.png",url:"/experimenten/signia-overzicht"},
{name:"Signia Styletto IX 7",tag:"Design & premium",gross:"€ 2.245",contribution:"€ 1.535,41",discount:null,img:"https://www.signia.net/contentassets/ca58ef55d44e4f73bfa86d692c2db173/styletto-ix.png",url:"/experimenten/signia-overzicht"}
].map((d,i)=><article className="cro-local-featured-card" key={d.name}><div className="cro-local-featured-image"><span className="cro-local-featured-tag">{d.tag}</span><img src={d.img} alt={d.name} loading="lazy" onError={e=>{e.currentTarget.style.display="none";e.currentTarget.parentElement?.classList.add("cro-local-image-unavailable")}}/><span className="cro-local-image-fallback">Productafbeelding volgt</span></div><div className="cro-local-featured-card-body"><p className="cro-local-featured-brand">{d.name.split(" ")[0]}</p><h3>{d.name}</h3><div className="cro-local-price-breakdown"><div><span>Prijs</span><strong className={d.discount?"cro-local-original-price":""}>{d.gross}</strong></div>{d.discount&&<div className="cro-local-price-discount-slot cro-local-discount-active"><span>Actieprijs (− {d.discount})</span><strong>€ 2.145</strong></div>}<div className="cro-local-own-payment"><span>{"Indicatieve eigen opleg"}</span><strong>{d.contribution}</strong></div></div><p className="cro-local-price-note">Prijs per toestel</p><Link href={d.url} className="cro-local-featured-link">Bekijk hoorapparaat →</Link></div></article>)}</div><div className="cro-local-featured-bottom"><span>← Veeg of scroll om alle 5 modellen te bekijken →</span><Link href="/experimenten/hoorapparaten-overzicht">Bekijk alle hoorapparaten →</Link></div><p className="cro-local-featured-disclaimer"></p></section>
 <section className="wide cro-home-section"><div className="cro-local-two"><div><p className="eyebrow">Persoonlijk advies</p><h2>Wij helpen u beter horen</h2><p>Bij Oogvoororen vergelijkt u verschillende hoorapparaten met transparante prijzen en begeleiding door een gediplomeerde audicien. Samen kiezen we een oplossing die bij uw gehoor past.</p><a href="#afspraak" className="cro-local-mid-cta">Maak een afspraak</a></div><div className="cro-local-benefit-list"><div><strong>Alle bekende A-merken</strong><p>Vergelijk verschillende merken en modellen.</p></div><div><strong>Vrijblijvend proberen</strong><p>Ervaar zelf welk hoorapparaat bij u past.</p></div><div><strong>Hoorzorg dichtbij</strong><p>In een hoorcentrum of bij u thuis.</p></div></div></div></section>
 <section className="cro-home-soft"><div className="wide cro-home-section cro-home-how"><div><p className="eyebrow">Zo werkt het</p><h2>Van eerste gesprek tot beter horen</h2><p>U beslist pas over een hoorapparaat nadat u persoonlijk advies hebt gekregen en een passende oplossing hebt kunnen proberen.</p></div><ol><li><span>1</span><div><strong>Hoortest en advies</strong><p>We brengen uw gehoor en uw wensen in kaart.</p></div></li><li><span>2</span><div><strong>Samen een toestel kiezen</strong><p>We vergelijken de oplossingen die voor u geschikt zijn.</p></div></li><li><span>3</span><div><strong>Vrijblijvend proberen</strong><p>Bij een volgende afspraak starten we de proefperiode.</p></div></li></ol></div></section>
 <section className="wide cro-home-section cro-local-reviews"><div className="cro-local-reviews-top"><div><p className="eyebrow">Ervaringen van klanten</p><h2>Wat vinden klanten van Oogvoororen?</h2><p>Lees hoe onze klanten de hoortest, het advies en de begeleiding ervaren.</p></div><div className="cro-home-review-score"><span>★★★★★</span><strong>9,4</strong><small>Beoordeling door onze klanten</small></div></div><div className="cro-local-review-teasers"><article><span>★★★★★</span><strong>Persoonlijke begeleiding</strong><p>Bekijk wat klanten vertellen over de begeleiding door onze audiciens.</p></article><article><span>★★★★★</span><strong>Rustig de tijd nemen</strong><p>Lees ervaringen over hoortesten, het uitproberen en aanpassen.</p></article><article><span>★★★★★</span><strong>Ook na de aanschaf</strong><p>Ontdek ervaringen met de nazorg voor bestaande klanten.</p></article></div><button className="cro-local-reviews-button" onClick={()=>setReviewsOpen(true)}>Bekijk alle beoordelingen →</button></section>
 <section className="cro-home-appointment-bg" id="afspraak"><div className="wide cro-home-appointment"><div><p className="eyebrow">Een eerste stap</p><h2>Laat ons met u meedenken</h2><p>U hoeft nog geen merk of model te kiezen. We bellen u om uw gehoorwensen en de mogelijkheden voor een afspraak te bespreken.</p><ul><li>Persoonlijk hooradvies en hoortest</li><li>Geen aankoopverplichting</li><li>U kiest samen met ons de passende vervolgstap</li></ul></div><div className="cro-home-form"><h3>Vraag een afspraak aan</h3><CompactAppointmentForm interest="homepage-advies"/></div></div></section>
 {reviewsOpen&&<div className="cro-local-review-overlay" role="presentation" onClick={()=>setReviewsOpen(false)}><div className="cro-local-review-dialog" role="dialog" aria-modal="true" aria-label="Klantbeoordelingen van alle Oogvoororen locaties" onClick={e=>e.stopPropagation()}><div className="cro-local-review-dialog-head"><div><p className="eyebrow">Alle locaties</p><h2>Ervaringen met Oogvoororen</h2><p>Ervaringen van onze klanten</p></div><button onClick={()=>setReviewsOpen(false)} aria-label="Sluit beoordelingen">✕</button></div><div className="cro-local-review-scroll"><p>Lees ervaringen van onze klanten.</p>{["Persoonlijk advies","Hoortest en begeleiding","Hoorapparaten uitproberen","Service voor bestaande klanten","Algemene ervaringen"].map(topic=><div className="cro-local-review-placeholder" key={topic}><strong>{topic}</strong><p></p></div>)}</div><div className="cro-local-review-dialog-foot"><a href="https://oogvoororen.be/hoorcentrum/berchem" target="_blank" rel="noopener noreferrer">Bekijk de huidige locatiepagina ↗</a><button onClick={()=>setReviewsOpen(false)}>Sluiten</button></div></div></div>}</main><ProductSiteFooter/></>;
}
