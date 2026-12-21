import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import { productTechnologyHref } from "@/features/products/hearing-technology";
import { ProductAccessories } from "@/features/products/product-accessories";
import { ProductReviews } from "@/features/reviews/product-reviews";

import Image from "next/image";
import Link from "next/link";
import {cdn,datasheet,euros,featureSheet,manual,maxRoute,models,videos} from "@/features/products/signia-max";
import {specifications} from "@/features/products/signia-max-specifications";
import {Gallery,PriceChoice,StickyAppointment,Visual} from "./interactive";
import {AppDownloads,Appointment} from "./shared";
import styles from "../bernafon-smart-directionality/page.module.css";

import {models as catalog, link, net} from "../signia-overzicht-v3/catalog";

const highlights = [
 {slug:"realtime-conversation-enhancement-ai",label:"Aan tafel met familie",text:"Volg het gesprek als meerdere mensen om de beurt aan het woord zijn.",mode:"voices"},
 {slug:"dynamic-noise-control-ai",label:"In een druk restaurant",text:"Versta uw gesprekspartner beter bij afleiding door achtergrondgeluid.",mode:"noise"},
 {slug:"auto-echoshield",label:"In een galmende ruimte",text:"Beperk de invloed van galm in ruimtes met harde vloeren en wanden.",mode:"echo"},
] as const;

const levels = [
 ["MaX 7",2245,"Meeste ondersteuning in groepsgesprekken · automatische galmreductie · richtinggevoelige ondersteuning tijdens wandelen en autoritten"],
 ["MaX 5",2045,"Extra ondersteuning bij wisselende gesprekspartners · afzonderlijk luisterprogramma voor galmende ruimtes"],
 ["MaX 3",1700,"Ondersteuning bij groepsgesprekken · demping van plots contactgeluid · automatische omgevingsaanpassing"],
] as const;

const accessories = [
 ["TV Sound","Stream tv-geluid rechtstreeks naar uw hoortoestellen op het volume dat u prettig vindt.",184,"tv-hulpmiddelen/signia/tv-sound","GOJBoKHuTSHDQWmTmE0pvWfsO3kq7lUNyEYy67hN-400.webp"],
 ["Signia Remote Control","Regel het volume of wissel van programma met een fysieke afstandsbediening.",110,"afstandbedieningen/signia/signia-remote-control","8hjctYnDZdhPn43qFENrB2msuDkmp87i09Vwt506-400.webp"],
 ["Desktop Charger Pure 2.0","Vaste oplader voor thuis. Bij dit toestel inbegrepen.",180,"opladers/signia/desktop-charger-20","Uxm1nPysKjd0JS8e497LribzwS58UNYZpkJbrHdE-400.webp"],
 ["Portable Charger Pure 2.0","Draagbare oplader met eigen accu, handig voor onderweg.",200,"opladers/signia/desktop-charger-20-1","vXjEAxvYH1wpD423ynOIfYHVnSgW8n6VgUqUSIDO-400.webp"],
] as const;

const maintenance = [
 ["LIHO-onderhoudspakket","liho-onderhoudspakket"],["Signia QuickGuard-filters","https://oogvoororen.nl/webshop/filters/signia/siemens-signia-quickguard-filter"],["Signia miniReceiver 3.0","signia-minireceiver-30"],["Signia Eartips 3.0","signia-eartips-30"],
 ["Signia Sleeves 3.0","signia-sleeves-30"],["Signia Filter 3.0","signia-filter-30"],["Signia Concha Locks 3.0","signia-concha-locks-30"],["Signia RIC Moulds","signia-ric-moulds"],
];

const labels:Record<string,string>={"3":"Degelijk","5":"Goed","7":"Beste"};
const advice:Record<string,string>={
 "3":"De MaX 3 helpt u gesprekken in groep te volgen en dempt korte geluiden zoals rinkelend bestek.",
 "5":"De MaX 5 biedt extra hulp bij wisselende sprekers. Voor ruimtes met galm kiest u een apart programma.",
 "7":"De MaX 7 biedt de meeste hulp bij groepsgesprekken en vermindert galm automatisch."
};
function Stars({rating}:{rating:string}){
 const score=Number(rating.replace(",","."))/2;
 return <span role="img" aria-label={score.toLocaleString("nl-NL")+" van 5 sterren"} style={{display:"inline-flex",verticalAlign:"middle"}}>
  {[0,1,2,3,4].map(n=><svg key={n} width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
   <path d="M12 1 15.4 8.1 23.3 9.2 17.6 14.8 19 22.6 12 18.9 5 22.6 6.4 14.8 .7 9.2 8.6 8.1Z" fill="#d9e1df"/>
   <svg width={24*Math.max(0,Math.min(1,score-n))} height="24" overflow="hidden"><path d="M12 1 15.4 8.1 23.3 9.2 17.6 14.8 19 22.6 12 18.9 5 22.6 6.4 14.8 .7 9.2 8.6 8.1Z" fill="#cf8200"/></svg>
  </svg>)}
 </span>;
}

function Documents({items}:{items:[string,string][]}){
 return <ul className="mx-docs">{items.map(([name,url])=><li key={url}>
  <a href={url}><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h6"/></svg>
   <span>{name}</span><small>PDF</small>
   <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 19 19 5M6 5h13v13"/></svg>
  </a>
 </li>)}</ul>;
}

export function MaxProduct({country,level}:{country:"BE"|"NL";level:string}){
 const be=country==="BE";
 const comparison=levels.map(([name,price,description])=>{
  const device=catalog.find(d=>d.family==="Pure Charge&Go MaX"&&d.level===name.slice(-1))!;
  return {name,price:be?device.price:price,description,device,href:be?link(device):maxRoute+"?niveau="+device.level};
 });
 const current=comparison.find(x=>x.device.level===level)??comparison[0];
 const {device,price}=current;
 const maxName="Signia "+device.label;
 const liveProduct=(be?"https://oogvoororen.be/hoorapparaat/":"https://oogvoororen.nl/hoortoestel/")+device.slug;
 const [rating,reviews]=device.rating.split(" / ");
 const stars=<Stars rating={rating}/>;
 const profession=be?"audioloog":"audicien";
 const product=be?"hoorapparaat":"hoortoestel";
 return <><ProductSiteHeader country={country} productName={maxName} brand={{name:"Signia",href:be?"/experimenten/signia-overzicht-v3":"https://oogvoororen.nl/hoortoestellen/signia"}}/><main className="wide cro-complete-page" id="main-content">
  <style>{`
   #max-hero{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);grid-template-areas:"gallery heading" "gallery offer";grid-template-rows:auto 1fr;gap:0 clamp(32px,4vw,68px);align-items:start;margin:12px 0 42px;color:#153a32}
   #max-hero .cro-complete-image{grid-area:gallery;min-height:0;align-self:stretch;gap:10px;padding:24px 16px 20px;border-radius:26px;background:radial-gradient(ellipse at 58% 30%,#fafcfb 0%,#e8f3ee 85%)}
   #max-hero .cro-complete-packshot{min-height:0;height:clamp(270px,24vw,330px)}
   #max-hero .cro-complete-packshot>img{height:100%;mix-blend-mode:multiply}
   #max-hero [aria-label="Productweergave"]{display:flex;justify-content:center;flex-wrap:wrap;gap:3px;border-radius:16px;background:#ffffffc9;padding:4px}
   #max-hero [aria-label="Productweergave"] button{min-height:44px;font-size:16px;padding:8px 13px;border:0;border-radius:12px;color:#204e42;background:transparent}
   #max-hero [aria-label="Productweergave"] button[aria-pressed=true]{color:white;background:#09684f}
   #max-hero [aria-label="Kies een kleur"]{gap:0;width:100%}
   #max-hero [aria-label="Kies een kleur"] button{width:min(12.5%,44px);height:44px}
   #max-hero button[aria-pressed=true]:has(span){outline:2px solid #09684f;outline-offset:-6px}
   #max-hero small{font-size:15px;color:#405f56}
   #max-hero .max-heading{grid-area:heading;padding-top:10px}
   #max-hero h1{font-size:clamp(34px,3.2vw,46px);line-height:1.12;letter-spacing:-.043em;margin:0 0 14px;text-wrap:balance;color:inherit}
   #max-hero .max-rating{display:inline-flex;align-items:center;gap:8px;color:#09684f;font-size:17px;text-underline-offset:4px}
   #max-hero .max-versions{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
   #max-hero .max-versions a{flex:1;min-width:88px;padding:8px;border-radius:12px;border:1px solid #bfd4cb;display:grid;font-size:16px;text-decoration:none;color:#19443a;text-align:center}
   #max-hero .max-versions a[aria-current],#max-hero .max-versions a:hover{background:#e8f6ee;border-color:#007556}
   #max-hero .max-versions a{min-width:0;gap:2px;line-height:1.28;padding:9px 3px}
   #max-hero .max-versions a[aria-current]{box-shadow:inset 0 0 0 1px #007556}
   #max-hero .max-versions small{font-size:14px;font-weight:600}
   #max-hero .max-net{flex-basis:100%;color:#00634c;margin-top:3px;font-size:17px}
   #max-hero .max-net small{display:inline-block}
   @media(max-width:420px){#max-hero .max-versions a span{font-size:clamp(13px,3.8vw,16px)}}
   #max-hero .max-offer{grid-area:offer;font-size:18px;line-height:1.55}
   #max-hero .max-offer p{font-size:inherit;margin:15px 0 18px;color:#344d46}
   #max-hero .max-price{display:flex;align-items:baseline;gap:0 12px;flex-wrap:wrap;border-top:1px solid #d5e6df;padding-top:16px}
   #max-hero .max-price strong{font-size:36px;line-height:1.25;letter-spacing:-.04em}
   #max-hero .max-price a{flex-basis:100%;font-size:17px;color:#00634c;text-decoration:underline;text-underline-offset:4px;margin-top:6px}
   #max-hero ul{margin:20px 0;gap:8px}
   #max-hero li{font-size:18px;font-weight:500;line-height:1.45}
   #max-hero .cro-complete-cta{display:flex;justify-content:center;align-items:center;gap:14px;width:100%;min-height:58px;font-size:19px;border-radius:14px;background:#ffa640;color:#192f26!important;text-decoration:none}
   #max-hero .cro-complete-cta:hover{background:#ffb85f}
   #max-hero :focus-visible{outline:3px solid #075541;outline-offset:3px}
   #main-content:has(#max-hero) .cro-complete-levels li{margin:10px 0;line-height:1.5}
   @media(max-width:850px){
    #max-hero{grid-template-columns:100%;grid-template-areas:"heading" "gallery" "offer";grid-template-rows:auto;max-width:620px;margin:0 auto 28px}
    #max-hero h1{font-size:clamp(28px,7vw,36px);margin-bottom:8px}
    #max-hero .cro-complete-image{margin:16px 0 0;gap:5px;padding:10px;border-radius:18px}
    #max-hero .cro-complete-packshot{height:clamp(162px,47vw,245px)}
    #max-hero .cro-complete-packshot>div{max-width:min(100%,78vw,405px)}
    #max-hero [aria-label="Productweergave"] button{padding:7px clamp(4px,1.6vw,12px);font-size:15px}
    #max-hero .max-offer{display:flex;flex-direction:column}
    #max-hero .max-price{order:-1;border:0}
    #max-hero .max-offer p{margin-bottom:0}
    #max-hero ul{margin:14px 0}
    #max-hero li{font-size:17px}
   }
 
   #prijs .mx-bill{max-width:760px;background:white;border:1px solid #cbded7;border-radius:20px;overflow:hidden;font-size:18px;line-height:1.45;--pad:clamp(16px,4vw,32px)}
   .mx-bill fieldset,.mx-bill footer{padding:22px var(--pad);border:0;margin:0}
   .mx-bill legend{float:left;width:100%;margin-bottom:12px;font-weight:700}
   .mx-bill fieldset div{clear:both;display:flex;gap:10px}
   .mx-bill button{flex:1;min-height:50px;border-radius:12px;border:1px solid #94b9ac;cursor:pointer;font-weight:650;color:#075e49}
   .mx-bill button[aria-pressed=true]{background:#07644f;color:white;border-color:#07644f}
   .mx-bill dl{margin:0;font-variant-numeric:tabular-nums}
   .mx-bill dl>div{display:flex;align-items:center;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;margin:0 var(--pad);padding:14px 0;border-top:1px solid #dce8e4}
   .mx-bill dd{margin:0 0 0 auto;white-space:nowrap;font-weight:650}
   .mx-bill dl>div:last-child{background:#e2f5ee;color:#005542;font-weight:700;font-size:20px;margin:6px 0 0;padding:20px var(--pad)}
   .mx-bill dl>div:last-child dd{font-size:clamp(24px,4vw,32px);font-weight:750}
   .mx-bill small,.mx-bill footer a{display:block;font-weight:400;font-size:16px}
   .mx-bill footer small,.mx-bill footer a{margin-top:8px;color:#425f56}
   .mx-bill footer a{text-decoration:underline;color:#00634c}
   #main-content .mx-docs{list-style:none;padding:0;margin:18px 0;border:1px solid #d3e3dd;border-radius:14px;overflow:hidden}
   #main-content .mx-docs li{margin:0;padding:0}
   .mx-docs li+li{border-top:1px solid #d3e3dd}
   #main-content .mx-docs a{display:grid;grid-template-columns:24px 1fr auto 20px;align-items:center;gap:10px;padding:17px 12px;color:#00634c;font-size:18px;line-height:1.4;text-decoration:none;background:white}
   #main-content .mx-docs a:is(:hover,:focus-visible){background:#e7f6f0;outline-offset:-3px}
   .mx-docs small{font-size:14px;font-weight:700}
   @media(max-width:480px){#main-content .mx-docs a{grid-template-columns:24px 1fr 20px;row-gap:2px}.mx-docs small{grid-column:2}.mx-docs svg:last-child{grid-area:1/3/3/4}.mx-bill dl>div:not(:last-child) dt{flex:1;min-width:120px;overflow-wrap:anywhere}}
  `}</style>
  <section id="max-hero" aria-labelledby="max-title">
   <div className="max-heading">
    <h1 id="max-title">{maxName}</h1>
    <a className="max-rating" href="#reviews">{stars}<u>{reviews.replace("reviews","beoordelingen")}</u></a>
   </div>
   <Gallery name={maxName}/>
   <div className="max-offer">
    <div className="max-versions" role="group" aria-label="Kies uw MaX-uitvoering">
     {comparison.map(x=><Link key={x.name} href={x.href} scroll={false} aria-current={x.name===current.name?"page":undefined}>
      <strong>{x.name}</strong><small>{labels[x.device.level]}</small><span>{euros(x.price)}</span>
     </Link>)}
    </div>
    <p>{advice[device.level]} <a className="underline" href="#specificaties">Vergelijk de verschillen</a></p>
    <div className="max-price">
     <strong>{euros(price)}</strong><span>per {product}</span>
      {be&&<div className="max-net"><b>{net(device)}</b> na tegemoetkoming <small>(indicatie 65+, één oor)</small></div>}
     <a href="#prijs">{be?"Bereken uw eigen opleg voor één of twee oren":"Prijs voor twee toestellen en vergoeding"}</a>
    </div>
    <ul className="cro-complete-benefits">
     <li><span aria-hidden="true">✓</span>Inclusief oplader en 5 jaar service en garantie</li>
     <li><span aria-hidden="true">✓</span>Vrijblijvend thuis uitproberen</li>
     <li><span aria-hidden="true">✓</span>Advies aan huis of in een hoorcentrum</li>
    </ul>
    <a className="cro-complete-cta" href="#afspraak">Maak een afspraak <span aria-hidden="true">→</span></a>
   </div>
  </section>
  <nav className={styles.contents} aria-label="Op deze pagina"><a href="#technologie">Technologie</a><a href="#reviews">Reviews</a><a href="#prijs">Prijs</a><a href="#specificaties">Vergelijken</a><a href="#accessoires">Accessoires</a><a href="#afspraak">Afspraak</a></nav>
  <section className="cro-complete-section" id="technologie">
   <p className="eyebrow">Over dit toestel</p><h2>Hoe helpt de {current.name} in gezelschap?</h2>
   <p className="cro-complete-lead">Kies een situatie en bekijk hoe het toestel het geluid aanpast.</p>
   <div className="cro-complete-cards">{highlights.filter(h=>h.mode!=="echo"||level==="7").map(({slug,label,text,mode})=><article key={slug}><Visual mode={mode} stage={1}/><h3><Link className="underline" href={mode==="noise" ? productTechnologyHref("pure-max-7","rumoeronderdrukking")! : maxRoute+"/"+slug}>{label}</Link></h3><p>{text}</p></article>)}</div>
   <div className="mt-6">
    <p><a className="cro-complete-textlink" href="#specificaties">Vergelijk alle specificaties →</a></p>
    <details><summary>Omschrijving</summary><p>{advice[device.level]} Vier gespecialiseerde netwerken werken samen aan het verwerken van spraak, achtergrondgeluid, de luistersituatie en uw eigen stem. Zo kan het toestel de verwerking aanpassen als sprekers wisselen of als het drukker wordt om u heen.</p><p>Het toestel is oplaadbaar en wordt geleverd met een oplader. Via OneConnect kunt u met geschikte apparaten telefoneren en audio streamen. Er is ook een luisterspoel voor ringleidingen.</p></details>
    <details><summary>Plus- en minpunten</summary><ul className="cro-complete-benefits"><li><span aria-hidden="true">✓</span>Vier AI-netwerken werken samen</li><li><span aria-hidden="true">✓</span>Gericht op verstaan in drukke groepsgesprekken</li><li><span aria-hidden="true">✓</span>Winnaar Hearing Technology Innovator Award 2026</li><li><span aria-hidden="true">✓</span>Bluetooth Classic en LE Audio</li><li><span aria-hidden="true">−</span>Auracast vereist volgens de productinformatie een software-update</li></ul></details>
   </div>
  </section>
  <section className="cro-complete-reviews-section" id="reviews">
   {level==="7"?<ProductReviews summaryStars={stars} source={{
    productName:maxName, average:9.7, scale:10, count:32, url:liveProduct+"#reviews",
    summary:"In de uitgelichte review noemt Jan het heldere geluid, de prettige bediening en de begeleiding bij het aanmeten. Hij noemt ook dat hij de klankkleur niet in de app kon regelen.",
    samples:[{id:1,name:"Jan",rating:10,date:"16 november 2026",topic:"Geluidskwaliteit en bediening",text:"Op een prettige manier fantastische hoortoestellen aanschaffen"}],
   }}/>:<><h2>Ervaringen met de {current.name}</h2><a className="cro-complete-textlink" href={liveProduct+"#reviews"}>{stars} Lees {reviews.replace("reviews","beoordelingen")} →</a></>}
  </section>
  <section className="cro-complete-section cro-complete-service"><div><p className="eyebrow">Waarom Oogvoororen?</p><h2>Probeer het toestel in uw eigen omgeving</h2><ol className="cro-complete-steps"><li><span>1</span><p>Plan een hoortest en adviesgesprek, aan huis of in een hoorcentrum.</p></li><li><span>2</span><p>Vergelijk samen {be?"hoorapparaten":"hoortoestellen"} en technologieniveaus.</p></li><li><span>3</span><p>Probeer uw keuze vrijblijvend uit in gesprekken die voor u tellen.</p></li></ol><a href="#afspraak" className="cro-complete-textlink">Vraag persoonlijk hooradvies aan →</a></div><Image src="/images/audicien-aan-huis/advies-aan-huis.webp" alt={"Een "+profession+" bespreekt een "+product+" tijdens een adviesgesprek"} width={760} height={510}/></section>
  <section className="cro-complete-section" id="prijs"><p className="eyebrow">Prijs en {be?"tegemoetkoming":"vergoeding"}</p><h2>Wat kost de Signia {current.name}?</h2><PriceChoice price={price} be={be}/></section>
  <section className="cro-complete-section" id="specificaties">
   <p className="eyebrow">Vergelijk de MaX-serie</p><h2>Welke Signia MaX past bij u?</h2><p>De prijzen zijn per toestel. Kies een uitvoering om deze bovenaan te bekijken.</p>
   <div className="cro-complete-levels">
    {comparison.map(({name,price,description,href})=><article key={name}>
     <h3><Link className="underline" href={href+"#max-hero"}>{name}</Link></h3>
     <strong>{euros(price)} per toestel</strong>
     <ul className="list-disc pl-5">{description.split(" · ").map(feature=><li key={feature}>{feature.charAt(0).toUpperCase()+feature.slice(1)}</li>)}</ul>
    </article>)}
   </div>
   <details><summary>Bekijk alle technische specificaties</summary>
    <p>Basis, Geavanceerd en Ultiem geven per functie het verschil tussen deze drie uitvoeringen aan. Klik op een specificatie met een link voor uitleg over de uitvoering van Signia.</p>
    <div className="cro-complete-table"><table aria-label="Vergelijk de specificaties van Signia MaX 7, 5 en 3">
     <thead><tr><th scope="col">Specificatie</th>{models.map(model=><th scope="col" key={model}>{model}</th>)}</tr></thead>
     {specifications.map(group=><tbody key={group.label}>
      <tr><th className="encanta-spec-group" scope="rowgroup" colSpan={4}>{group.label}</th></tr>
      {group.rows.map(({label,values,detail})=><tr key={label}>
       <th scope="row">{detail?<Link className="underline" href={label==="Rumoeronderdrukking" ? productTechnologyHref("pure-max-7","rumoeronderdrukking")! : maxRoute+"/"+detail}>{label}</Link>:label}</th>
       {values.map((value,i)=><td key={models[i]}>{label==="Reviews"?<><Stars rating={comparison[i].device.rating.split(" / ")[0]}/><div>{comparison[i].device.rating.split(" / ")[1].replace("reviews","beoordelingen")}</div></>:value}</td>)}
      </tr>)}
     </tbody>)}
    </table></div>
   </details>
   <details><summary>Handleidingen en productdocumenten</summary><Documents items={[["Handleiding Pure Charge&Go MaX",manual],["Consumentenbrochure MaX 7","/documents/signia-max-7-productbrochure.pdf"]]}/></details>
   <div className="mt-3 border-t border-[#dfe8e1] pt-5"><div className="flex items-center gap-3"><Image unoptimized src={cdn+"sZTcZFko7xpct61F1IvJ1zKgrXe7n2jgZqUtdhWd.png"} width={48} height={48} alt=""/><h3>Signia One-app</h3></div><p>Pas het volume aan, wissel van luisterprogramma en controleer de batterijstatus op uw telefoon.</p><AppDownloads/><p className="mt-4"><Link className="underline" href={maxRoute+"/signia-one"}>Lees hoe Signia One werkt →</Link></p></div>
  </section>
  <ProductAccessories
   title="Accessoires bij uw Signia MaX"
   items={accessories.map(([name,note,price,path,photo])=>({name,note,href:be?liveProduct+"#bijproducten":"https://oogvoororen.nl/webshop/"+path,photo:cdn+photo,priceLabel:name.startsWith("Desktop")?"Inbegrepen bij het toestel":euros(price)}))}
   maintenance={maintenance.map(([name,id])=>({name,href:!be&&id.startsWith("https://")?id:liveProduct+"#bijproducten"}))}
   guidance={"Controleer welk type filter, dome of receiver op uw toestel zit. Uw "+profession+" kan u helpen bij de keuze."}
   videoLink={videos}
   videoLabel="Bekijk de instructievideo’s voor de Signia MaX"
  />
  <section className="cro-complete-section"><h2>Veelgestelde vragen</h2>
   <details><summary>Wat is het verschil tussen Signia MaX en Signia IX?</summary><p>MaX is het platform waarop vier netwerken de verwerking van onder meer stemmen, achtergrondgeluid en uw eigen stem op elkaar afstemmen. Deze serie gebruikt de Signia One-app.</p></details>
   <details><summary>Kan ik de {current.name} aan huis uitproberen?</summary><p>Bij Oogvoororen kunt u een hoortest en adviesgesprek aan huis of in een hoorcentrum aanvragen. Samen bespreekt u of dit toestel bij uw gehoor en wensen past.</p></details>
   <details><summary>Kan ik handsfree bellen?</summary><p>Dat kan met een compatibele Bluetooth-verbinding. Neem uw smartphone mee naar de afspraak om de koppeling uit te proberen.</p></details>
  </section>
  <Appointment interest={maxName} country={country} url={liveProduct}/>
  <section className="cro-complete-section" id="voor-audiciens"><details className="!border-0 !p-0">
   <summary className="flex cursor-pointer items-center justify-between gap-4"><h2 className="!m-0">Voor {be?"audiologen":"audiciens"}</h2><span aria-hidden="true">⌄</span></summary>
   <Documents items={[["Technisch datablad",datasheet],["Aanpasbereik per receiver",datasheet+"#page=4"],["Functieoverzicht MaX 7, 5 en 3",featureSheet]]}/>
   <h3 className="mt-7">Tips &amp; tricks</h3>
   <details><summary>Wanneer zijn Dynamic AI Focus Streams beschikbaar?</summary><p>Het functieoverzicht specificeert deze voor bilaterale aanpassingen met actieve e2e-koppeling. MaX 7 heeft drie streams, MaX 5 één.</p></details>
   <details><summary>Hoe vergelijk ik het aanpasbereik van de receivers?</summary><p>Gebruik de grafieken voor S, M, P en HP in het datablad. Neem de gekozen akoestische koppeling mee bij de verificatie.</p></details>
   <details><summary>Moet Own Voice Processing AI apart worden gekalibreerd?</summary><p>Signia vermeldt voor MaX dat aparte kalibratie van de eigen stem niet nodig is bij een bilaterale aanpassing. Vraag wel hoe de eigen stem klinkt en controleer zo nodig de pasvorm.</p></details>
   <p className="mt-6"><strong>Nieuwsgierig of er vacatures bij ons beschikbaar zijn?</strong></p><a className="cro-complete-cta" href="https://oogvoororen.nl/vacatures">Bekijk onze vacatures →</a>
  </details></section>
  <StickyAppointment name={maxName}/>
 </main><ProductSiteFooter country={country}/></>;
}
