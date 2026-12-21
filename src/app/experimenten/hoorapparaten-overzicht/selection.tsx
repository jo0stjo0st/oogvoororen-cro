"use client";
import Music from "./music";
import Allround from "./allround";
import {Fragment,useRef,useState} from "react";
import Link from "next/link";
import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import {CompactAppointmentForm} from "@/features/appointments/compact-form";
import Image from "next/image";
import {stories,picks} from "./stories";

import {eur,types,descriptions,net,conditions} from "../signia-overzicht-v3/catalog";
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
.sg .browse{display:grid;grid-template-columns:252px minmax(0,1fr);gap:32px;align-items:start;margin:18px 0}
.sg .rail{position:sticky;top:82px;max-height:calc(100dvh - 106px);overflow:auto;overscroll-behavior:contain;padding:2px 16px 16px 0;scrollbar-width:thin}
.sg .rail fieldset,.sg .rail details{border:0;border-top:1px solid #d5e5dd;padding:12px 0;margin-top:12px;min-width:0}
.sg .rail legend{float:left;width:100%;font-weight:750;margin:0 0 6px}
.sg .rail label,.sg .rail a{clear:both;display:flex;align-items:center;gap:10px;font-size:17px;min-height:39px}
.sg .rail label:has(input:checked){color:#00634c;font-weight:700}
.sg .rail input:not([type=search]){width:20px;height:20px;accent-color:#00634c}
.sg .rail input[type=search],.sg .rail select{border:1px solid #aac2b8;border-radius:10px;padding:10px;width:100%;min-width:0;color:#163e34;background:white;font-size:17px}
.sg .rail summary{font-weight:700}
.sg .rail a:hover{text-decoration:underline}
.sg .rail .sg-count{margin:0 0 8px}
.sg .rail .sg-count button{font-size:16px}
.sg .rail .sg-count strong{font-size:21px}
.sg .rail .sg-count button:disabled{opacity:.5}
.sg .results{min-width:0}
.sg .results .sg-grid{grid-template-columns:repeat(2,minmax(0,1fr));margin:18px 0;gap:22px}
.sg .results .sg-photo img{height:clamp(195px,17vw,260px)}
.sg .results .sg-link{font-size:18px}
.sg .results h1,.sg .editorial h1{font-size:clamp(28px,3vw,42px)}
.sg .results header p{margin:5px 0;color:#426056}
.sg .editorial{max-width:1080px;margin:22px auto 42px}
.sg .editorial>header{max-width:810px;margin:0 0 24px}
.sg .editorial p{margin:10px 0;line-height:1.55}
.sg .editorial .kicker{color:#00684f;font-size:16px;font-weight:700;letter-spacing:.04em}
.sg .editorial article{display:grid;grid-template-columns:28% minmax(0,1fr) 230px;align-items:center;gap:26px;margin:0 0 22px;padding:22px;border:1px solid #d9e8e1;border-radius:22px}
.sg .editorial .sg-photo{position:relative;grid-area:auto;align-self:stretch;border-radius:16px;min-height:230px}
.sg .editorial .sg-photo img{height:220px;object-fit:contain}
.sg .editorial .sg-photo b{position:absolute;top:8px;left:8px;border-radius:50%;background:#006b53;color:white;font-size:22px;width:42px;height:42px;display:grid;place-items:center;z-index:1}
.sg .editorial h2{font-size:clamp(23px,2vw,29px)}
.sg .editorial .buy{display:grid;gap:10px}
.sg .editorial .buy label{justify-content:center}
.sg .editorial .buy .sg-cost{margin:0;grid-area:auto}
.sg .editorial .buy .sg-link{grid-area:auto;width:100%;font-size:17px;padding:12px}
.sg .editorial summary{font-weight:650;color:#00634c;padding:6px 0}
.sg .reading{max-width:820px;margin:38px auto}
.sg .reading h2{margin-top:30px}
.sg .reading details{border-bottom:1px solid #d9e8e1;padding:8px 0}
.sg .reading a{text-decoration:underline;color:#00634c}
.sg .topics{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0}
.sg .topics a{padding:10px 16px;background:#e8f4ee;color:#00634c;border-radius:12px;font-weight:600}
@media(max-width:980px){
.sg .browse{grid-template-columns:210px minmax(0,1fr);gap:18px}
.sg .editorial article{grid-template-columns:29% 1fr;gap:14px}
.sg .editorial .buy{grid-column:2}
.sg .results .sg-grid{gap:12px}
}
@media(max-width:850px){
.sg .browse{display:block;margin:10px 0}
.sg .rail{position:static;max-height:none;overflow:visible;padding:0}
.sg .rail[data-open=false]{display:none}
.sg .browse .sg-toggle{display:block;font-weight:650;background:#eaf5ef;padding:10px 16px;border-radius:10px;margin-bottom:12px;width:100%}
}
@media(max-width:700px){
.sg .results .sg-grid{grid-template-columns:1fr;gap:0;margin:6px 0}
.sg .results .sg-photo img{height:auto}
.sg .editorial article{grid-template-columns:30% minmax(0,1fr);padding:14px;gap:12px}
.sg .editorial .sg-photo{min-height:0;align-self:start}
.sg .editorial .sg-photo img{height:125px}
.sg .editorial .sg-photo b{width:30px;height:30px;font-size:17px;left:0;top:0}
.sg .editorial .copy{display:contents}
.sg .editorial .copy>div{grid-area:1/2}
.sg .editorial .copy>p,.sg .editorial .copy>details,.sg .editorial .buy{grid-column:1/-1;margin:0}
.sg .editorial h2{font-size:21px;overflow-wrap:anywhere}
.sg .editorial .buy label{grid-area:auto}
.sg .editorial .buy .sg-link{display:flex}
.sg .editorial .kicker{font-size:15px}
}
.sg .advice-link{color:#00634c;text-decoration:underline;text-underline-offset:4px;text-align:center;padding:8px;font-size:17px}
.sg .editorial .rank-note{border-left:3px solid #229775;padding:3px 0 3px 16px;margin:18px 0 0;color:#214c40}
.sg .editorial .rank-note strong{display:block;color:#00664d;margin-bottom:3px}
@media(min-width:701px){
.sg .editorial article.full-review{grid-template-columns:minmax(210px,30%) minmax(0,1fr);align-items:start;gap:14px clamp(22px,3vw,44px);padding:clamp(20px,2.4vw,36px)}
.sg .full-review .copy{grid-column:2;grid-row:1/3;max-width:65ch}
.sg .full-review .sg-photo{grid-area:1/1;align-self:start;min-height:0}
.sg .full-review .buy{grid-area:2/1;align-self:start}
.sg .editorial article.full-review{grid-template-rows:auto 1fr}
.sg .full-review .kicker{margin-top:0}
.sg .full-review .copy>p{margin-top:16px}
}
`;
const compact=(s:string)=>s.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g,"");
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
 const story=topic?stories[topic[0]]:undefined;
 const title=story?.title??(brand?brand+" hoorapparaten":"Alle hoorapparaten");
 const matched=devices.filter(d=>(!brand||d.brand===brand)&&(!power||rechargeable(d))&&search.trim().toLowerCase().split(/\s+/).every(w=>compact((d.brand==="Signia"?"Signia ":"")+d.label).includes(compact(w))));
 function groups(k:number){
  return families.map(f=>matched.filter(d=>d.family===f&&(!k||typeOf(d)===k)).sort((a,b)=>a.price-b.price)).filter(g=>g.length);
 }
 const rows=groups(kind);
 if(sort!=="default")rows.sort((a,b)=>sort==="az"?a[0].family.localeCompare(b[0].family):(sort==="low"?1:-1)*(a[0].price-b[0].price));
 const toggle=(d:Model)=>setCompare(old=>old.some(x=>x.slug===d.slug)?old.filter(x=>x.slug!==d.slug):old.length<3?[...old,d]:old);
 const chosen=compare.map(d=>d.label).join(", ");
 const help=<aside className="sg-help"><Image src="/images/audicien-aan-huis/advies-aan-huis.webp" alt="Persoonlijk advies bij u thuis" width={760} height={510}/><div><h2>Twijfelt u tussen twee modellen?</h2><p>Onze audioloog helpt u vergelijken. In Berchem, in één van onze 16 andere hoorcentra of gewoon bij u thuis.</p><a className="sg-action" href="#afspraak">Maak een afspraak →</a></div></aside>;
 if(topic?.[0]==="muziek")return <Music sheet={sheet}/>;
 if(topic?.[0]==="allround")return <Allround sheet={sheet}/>;
 return <><ProductSiteHeader hideBreadcrumb productName={title}/><main id="main-content" className="sg">
 <style>{sheet}</style>
 <div className="wide">
 <nav aria-label="Kruimelpad"><Link href="/experimenten/hoorapparaten-overzicht">Hoorapparaten</Link>　›　{topic?"Toplijst: "+topic[1]:brand||"Alle modellen"}</nav>
{story?<section className="editorial">
 <header><p className="kicker">Top 5 · {topic?.[1]}</p><h1>{story.title}</h1><p>{story.intro}</p></header>
 {picks(story).map(({device:d,reason,description,technology,rankReason},i)=>{
 const checked=compare.some(x=>x.slug===d.slug);
 return <article className={technology?"full-review":undefined} key={d.slug}>
 <a className="sg-photo" href={link(d)}><b aria-label={"Nummer "+(i+1)}>{i+1}</b><Image src={d.img} alt={d.label} unoptimized priority={i===0} width={400} height={400}/></a>
 <div className="copy"><div><p className="kicker">{reason}</p><h2><a href={link(d)}>{d.brand==="Signia"?"Signia ":""}{d.label}</a></h2></div><p>{description}</p>{technology&&<p>{technology}</p>}{rankReason&&<p className="rank-note"><strong>Waarom op {i+1}?</strong> {rankReason}</p>}</div>
 <div className="buy"><div className="sg-cost"><strong>{eur(d.price)}</strong> per toestel<a className="sg-net" href="#prijsuitleg">{net(d)} na tegemoetkoming (65+)*</a></div>
 <a className="sg-link" href={link(d)}>Bekijk toestel →</a>
 {rankReason?<a className="advice-link" href="#afspraak">Vraag advies</a>:<label><input type="checkbox" checked={checked} disabled={!checked&&compare.length>=3} onChange={()=>toggle(d)}/> Vergelijken</label>}</div>
 </article>})}
 <div className="reading">
 <h2>Hoe beoordelen we hoorapparaten?</h2>
 <p>Onze audiologen letten op de klank, hoe goed u spraak verstaat bij achtergrondgeluid, het draagcomfort, de batterijduur en wat u voor de prijs krijgt. Een gesprek thuis stelt andere eisen dan een diner in een vol restaurant.</p>
 <h2>{topic?.[0]==="allround"?"Wanneer mist u een deel van het gesprek?":"Probeer het zelf"}</h2><p>{story.test}</p>
 <a href="#afspraak">Vraag advies over uw luistersituatie →</a>
 <h2>Wat past bij uw situatie?</h2>
 <details><summary>Televisie en gesprekken thuis</summary><p>Probeer of u de televisie op het gebruikelijke volume kunt volgen en tegelijk iemand naast u verstaat. Vraag bij twijfel naar een tv-accessoire.</p></details>
 <details><summary>Een zo onopvallend mogelijk toestel</summary><p>De vorm van uw gehoorgang bepaalt hoe diep een toestel past. Uw audioloog kan beoordelen welke pasvorm bij uw oor past.</p><Link href={base+"?toplijst=discreet"}>Bekijk de vijf in-het-oor-modellen →</Link></details>
 <details><summary>Opladen of batterijen verwisselen?</summary><p>Wie elke avond een vaste laadplek heeft, kan opladen handig vinden. Wie vaak onderweg is, kan liever een reservebatterij meenemen.</p><Link href={base+"?toplijst=charge"}>Bekijk oplaadbare modellen →</Link></details>
 <details><summary>Wat zeggen de Consumentenbond en Radar?</summary><p>Deze Nederlandse onderzoeken helpen u letten op de kosten, de keuze uit verschillende merken en de begeleiding. Of u thuis of op restaurant iemand goed verstaat, ontdekt u tijdens de proef. In België vraagt u uw mutualiteit naar de tegemoetkoming.</p></details>
 <details><summary>Wat kost een goed hoorapparaat?</summary><p>De prijzen hierboven gelden per oor. Vraag uw audioloog welke functies u in uw dagelijkse situaties gebruikt en welke uitvoering daarbij past. De duurste uitvoering hoeft voor u geen verschil te maken.</p><Link href={base+"?aanbod=alle"}>Vergelijk alle modellen en prijzen →</Link></details>
 </div>
 <h2>Andere toplijsten</h2><div className="topics">{lists.filter(([id])=>id!==topic?.[0]).map(([id,name])=><Link key={id} href={base+"?toplijst="+id}>{name} →</Link>)}</div>
 <Link className="sg-action" href={base+"?aanbod=alle"}>Alle hoorapparaten bekijken →</Link>
 </section>:<div className="browse">
 <button className="sg-toggle" aria-expanded={filters} aria-controls="rail" onClick={()=>setFilters(!filters)}>{filters?"Toon resultaten":"Filteren en sorteren"} · {rows.length}</button>
 <aside className="rail" id="rail" data-open={filters} aria-label="Filters">
 <div className="sg-count"><strong>Filters</strong><button onClick={reset}>Alles wissen</button></div>
 <input type="search" aria-label="Zoek merk of model" placeholder="Zoek merk of model" value={search} onChange={e=>change("zoek",e.target.value)}/>
 <label htmlFor="sorting">Sorteer op</label>
 <select id="sorting" aria-label="Sorteer op" value={sort} onChange={e=>change("sortering",e.target.value==="default"?"":e.target.value)}>
 <option value="default">Standaardvolgorde</option><option value="low">Vanafprijs: laag naar hoog</option><option value="high">Vanafprijs: hoog naar laag</option><option value="az">Naam: A tot Z</option></select>
 <fieldset><legend>Draagwijze</legend>{types.map((t,i)=><label key={t}><input type="radio" name="vorm" checked={kind===i} onChange={()=>change("type",i?String(i):"")}/>{t}</label>)}</fieldset>
 <label><input type="checkbox" checked={power} onChange={e=>change("accu",e.target.checked?"1":"")}/>Alleen oplaadbaar</label>
 <fieldset><legend>Merk</legend>{["",...Object.keys(logos).sort()].map(b=><label key={b}><input name="merk" type="radio" checked={brand===b} onChange={()=>change("merk",b)}/>{b||"Alle merken"}</label>)}</fieldset>
 <details><summary>Bekijk de toplijsten</summary>{lists.map(([id,n])=><Link key={id} href={base+"?toplijst="+id}>{n} →</Link>)}</details>
 {filters&&<button className="sg-action" onClick={()=>setFilters(false)}>Toon resultaten</button>}
 </aside>
 <section className="results" id="modellen"><header><h1>{title}</h1>
 <p role="status">{rows.length} {rows.length===1?"serie":"series"} · {rows.flat().length} {rows.flat().length===1?"uitvoering":"uitvoeringen"}</p></header>
 <div className="sg-grid">
 {rows.length===0&&<p>{compact(search).includes("cros")?<>{crosText} <a className="underline" href="#afspraak">Vraag advies →</a></>:"Geen resultaten. Kies een ander type of wis uw filters."}</p>}
 {rows.slice(0,more?undefined:6).map((group,i)=>{
 const cheapest=group[0],multi=group.length>1;
 const d=cheapest.family==="Pure Charge&Go MaX" ? (group.find(model=>model.level==="7") ?? cheapest) : cheapest;
 const checked=compare.some(x=>x.slug===d.slug);
 return <Fragment key={d.family}><article>
 <a href={link(d)} className="sg-photo"><Image priority={i===0} src={d.img} unoptimized alt={d.label} width={400} height={400}/></a>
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
 </div></article>{i===Math.min(rows.length,4)-1&&help}</Fragment>
 })}
 </div>
 {rows.length>6&&!more&&<button className="sg-more" onClick={()=>setMore(true)}>Bekijk alle {rows.length} series ↓</button>}

 </section></div>}
 <p id="prijsuitleg">* Voor één oor. {conditions}</p>
 {!story&&<section className="sg-faq"><h2>Veelgestelde vragen</h2><details id="cros"><summary>Wanneer komt een CROS-zender in beeld?</summary><p>{crosText}</p><a className="underline" href="#afspraak">Vraag advies aan een audioloog →</a></details><details id="prix"><summary>Hoe lees ik de prijs per hoorapparaat?</summary><p>* De eigen opleg is berekend voor één oor. {conditions}</p></details>{brand==="Signia"&&faqItems.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
 </div>
 <section className="cro-signia-appointment" id="afspraak"><div className="wide cro-signia-appointment-grid"><div id="rendezvous"><h2>Persoonlijk advies</h2><p>Een audioloog helpt u kiezen op basis van uw gehoor, dagelijkse situaties en budget. Wij bellen u om de afspraak te plannen.</p>{chosen&&<p>Uw selectie: {chosen}</p>}</div><div className="cro-signia-form"><CompactAppointmentForm interest={chosen||title}/></div></div></section>
 {compare.length>0&&<div className="sg-bar"><div className="wide"><span>{compare.length} van 3</span><button onClick={()=>setCompare([])}>Wissen</button><button className="sg-action" onClick={()=>dialog.current?.showModal()}>{compare.length===1?"Bekijk selectie":"Vergelijk nu"} →</button></div></div>}
 <dialog ref={dialog} aria-label="Vergelijk hoorapparaten"><div className="sg-count"><h2>Uw selectie</h2><button onClick={()=>dialog.current?.close()}>Sluiten ×</button></div>
 {compare.map(d=><div className="sg-row" key={d.slug}><Image unoptimized src={d.img} alt="" width={84} height={84}/><div><a href={link(d)}>{d.label}</a><p>{types[typeOf(d)]} · {rechargeable(d)?"Oplaadbaar":"Batterij"} · <strong>{eur(d.price)}</strong></p><p>{explain(d)}</p><small>{net(d)} na tegemoetkoming (65+, één oor)*</small></div><button aria-label={"Verwijder "+d.label} onClick={()=>{toggle(d);if(compare.length===1)dialog.current?.close()}}>×</button></div>)}
 <a className="sg-action" href="#afspraak" onClick={()=>dialog.current?.close()}>Bespreek uw keuze →</a></dialog>
 </main><ProductSiteFooter/></>;
}
