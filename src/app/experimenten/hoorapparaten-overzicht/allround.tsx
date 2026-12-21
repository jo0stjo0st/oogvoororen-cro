import Image from "next/image";
import Link from "next/link";
import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import {base} from "./selection-data";

const source="https://oogvoororen.nl/hoortoestellen/de-beste-allround-hoortoestellen";
const appointment="https://oogvoororen.nl/afspraak";
const models=[
  {
    "name": "Signia Pure Charge&Go MaX 7",
    "url": "https://oogvoororen.nl/hoortoestel/signia-pure-chargego-max-7",
    "img": "https://cdn.oogvoororen.nl/1t766DWUJ36OX5tuRmgai2Axie0nn8aEQNVke1zX-400.webp",
    "price": "€ 2.245,00",
    "copy": [
      "Gesprekken met meerdere mensen",
      "Aan een drukke tafel neemt de ene persoon het woord van de andere over. Ondertussen praten mensen aan de tafel naast u door. De MaX 7 past de geluidsverwerking aan zodra het gesprek verandert. Zo helpt hij u de draad te houden als iemand anders begint te praten.",
      "Vier gespecialiseerde neurale netwerken werken tegelijk. Ze analyseren gesprekken, uw eigen stem, geluiden om u heen en storend lawaai. Het toestel stemt de verwerking daarvan voortdurend op elkaar af. De MaX 7 is oplaadbaar en heeft Bluetooth. De Pure Charge&Go MaX won in 2026 de Hearing Technology Innovator Award voor RIC-hoortoestellen."
    ],
    "review": {
      "name": "Jan",
      "date": "16 november 2026",
      "quote": "Helder en gedifferentieerd geluid",
      "count": 32,
      "href": "https://oogvoororen.nl/hoortoestel/signia-pure-chargego-max-7#reviews"
    }
  },
  {
    "name": "Widex Allure AI RIC R D 440",
    "url": "https://oogvoororen.nl/hoortoestel/widex-allure-ai-ric-r-d-440-oplaadbaar",
    "img": "https://cdn.oogvoororen.nl/9783-Ah9Sml3AmoDBfXBbzchFpWToRzKPeAJhKarRbB9Y-400.webp",
    "price": "€ 2.245,00",
    "copy": [
      "Natuurlijke klank en muziek",
      "De Allure AI 440 staat op twee omdat hij de kenmerkende klank van Widex combineert met extra ondersteuning voor spraak in rumoer. Bij muziek blijven zang en afzonderlijke instrumenten goed van elkaar te onderscheiden.",
      "De W1-chip verwerkt geluid snel. In een drukke omgeving kan AI Clarity Boost stemmen meer nadruk geven. Het toestel herkent verschillende luisteromgevingen, onderdrukt windruis en biedt de mogelijkheid om handsfree te bellen."
    ],
    "review": {
      "name": "Willem",
      "date": "19 oktober 2026",
      "quote": "Net alsof je geen gehoorapparaat in hebt",
      "count": 9,
      "href": "https://oogvoororen.nl/hoortoestel/widex-allure-ai-ric-r-d-440-oplaadbaar#reviews"
    }
  },
  {
    "name": "Oticon Reveal 1 miniRITE R",
    "url": "https://oogvoororen.nl/hoortoestel/oticon-reveal-1-minirite-r-oplaadbaar",
    "img": "https://cdn.oogvoororen.nl/v0kjjESR9sI2ec0QKz0INimNpcUqXxgTMeEVIMRx-400.webp",
    "price": "€ 2.495,00",
    "copy": [
      "Spraak én geluiden uit de natuur",
      "De Reveal 1 krijgt de derde plaats voor de manier waarop hij gesprekken en omgevingsgeluid combineert. Tijdens een wandeling gaat het bijvoorbeeld om de stem naast u, maar ook om het ritselen van bladeren en het gezang van vogels.",
      "Speech AI ondersteunt het verstaan van spraak. Context AI helpt andere relevante geluiden hoorbaar te houden. De 4D-sensoren helpen inschatten waar uw aandacht naartoe gaat. De Reveal is ook de eerste keuze van Oogvoororen voor natuurliefhebbers."
    ],
    "review": {
      "name": "Martin",
      "date": "2 december 2026",
      "quote": "Maar het blijft het vertrouwde Oticon-geluid. Horen zoals je voorheen deed.",
      "count": 4,
      "href": "https://oogvoororen.nl/hoortoestel/oticon-reveal-1-minirite-r-oplaadbaar#reviews"
    }
  },
  {
    "name": "Phonak Audéo EON Sphere E90",
    "url": "https://oogvoororen.nl/hoortoestel/phonak-audeo-eon-sphere-e90-oplaadbaar",
    "img": "https://cdn.oogvoororen.nl/z135fBTSUReVg0LcVAuuFCViUrDKvjXwfSpEOY2y-400.webp",
    "price": "€ 2.695,00",
    "copy": [
      "Spraak in een lawaaierige omgeving",
      "De EON Sphere E90 staat op vier vanwege zijn prestaties in rumoer. De HYPERSONIC AI-chip helpt spraak van achtergrondgeluid te scheiden, ook als verschillende mensen vanuit andere richtingen praten.",
      "AutoSense OS AI 8.0 past de instellingen aan de luisteromgeving aan. Ten opzichte van de Infinio Ultra Sphere is dit model 25% kleiner en 20% lichter. Het ondersteunt ook Auracast. De vernieuwing zit dus vooral in het kleinere formaat, het lagere gewicht en de extra verbindingsmogelijkheden."
    ],
    "review": {
      "name": "Luc",
      "date": "16 november 2026",
      "quote": "Gemakkelijk te plaatsen in de oren",
      "count": 1,
      "href": "https://oogvoororen.nl/hoortoestel/phonak-audeo-eon-sphere-e90-oplaadbaar#reviews"
    }
  },
  {
    "name": "ReSound Sensia 960",
    "url": "https://oogvoororen.nl/hoortoestel/resound-sensia-960-oplaadbaar",
    "img": "https://cdn.oogvoororen.nl/0Zw21ZQjXUnQrTHee4AFys0TXMtVlyzHxpDEIffq-400.webp",
    "price": "€ 2.445,00",
    "copy": [
      "Aandacht voor de juiste spreker",
      "De Sensia 960 maakt ten opzichte van de Vivia een stap vooruit in het herkennen van de spreker die u wilt volgen. Dat hoeft niet degene te zijn die het hardst praat.",
      "AcoustIQ analyseert de omgeving. Vier microfoons helpen bepalen waar uw aandacht ligt en een neuraal netwerk vermindert achtergrondruis. De Sensia ondersteunt ook Bluetooth LE Audio en Auracast. Hij sluit de top vijf af omdat de andere modellen eveneens geavanceerde spraakverwerking bieden."
    ],
    "review": null
  },
  {
    "name": "Audio Service R LI 7.8",
    "url": "https://oogvoororen.nl/hoortoestel/audio-service-r-li-8-g7",
    "img": "https://cdn.oogvoororen.nl/9xusbIZg9v1h4ZFhYnvBcHSMmoNKL4rFTrOrxgSN-400.webp",
    "price": "€ 159,33",
    "copy": [
      "De eerste keuze met vergoeding",
      "De Audio Service R LI 7.8 verwerkt spraak en omgevingsgeluid apart. Daardoor kan het toestel stemmen extra nadruk geven terwijl u de omgeving blijft horen. Het herkent ook uw eigen stem om die natuurlijker te laten klinken.",
      "De oplaadbare accu gaat ongeveer 28 uur mee. Met een geschikte iPhone of Android-telefoon kunt u rechtstreeks geluid streamen. Binnen de vergoedingscategorie combineert dit model zo ondersteuning voor gesprekken met het gemak van opladen en streamen."
    ],
    "review": {
      "name": "jan",
      "date": "26 oktober 2026",
      "quote": "geen batterijen meer nodig",
      "count": 9,
      "href": "https://oogvoororen.nl/hoortoestel/audio-service-r-li-8-g7#reviews"
    }
  },
  {
    "name": "Widex Magnify 330 mRIC R D",
    "url": "https://oogvoororen.nl/hoortoestel/widex-magnify-330-mric-r-d-oplaadbaar",
    "img": "https://cdn.oogvoororen.nl/bNJ6Ajbj5aemhiovfWAvlOV6RJgBb1iIDHJbIgut-400.webp",
    "price": "€ 159,33",
    "copy": [
      "Extra aandacht voor zachte stemmen",
      "De Magnify 330 is de tweede keuze binnen de zorgvergoeding. Het compacte toestel past zich automatisch aan verschillende luisteromgevingen aan en versterkt zachte spraak. Dat is vooral prettig als iemand in een rustige kamer zacht tegen u praat.",
      "Widex combineert hier een natuurlijke klank met een oplaadbare accu, bediening via een app en de mogelijkheid om geluid rechtstreeks via Bluetooth te streamen."
    ],
    "review": {
      "name": "Bram",
      "date": "2 oktober 2026",
      "quote": "Makkelijk te bedienen met de app",
      "count": 6,
      "href": "https://oogvoororen.nl/hoortoestel/widex-magnify-330-mric-r-d-oplaadbaar#reviews"
    }
  }
];

function Entry({index}:{index:number}){
 const {name,url,img,price,copy,review}=models[index];
 return <article className="full-review">
 <a className="sg-photo" href={url}>{index<5&&<b aria-label={"Nummer "+(index+1)}>{index+1}</b>}<Image src={img} alt={name} unoptimized priority={!index} width={400} height={400}/></a>
 <div className="copy">
 <div><p className="kicker">{copy[0]}</p><h2><a href={url}>{name}</a></h2></div>
 <p>{copy[1]}</p><p>{copy[2]}</p>
 {review?<figure className="rank-note">
 <strong>Ervaring van een klant</strong><blockquote>“{review.quote}”</blockquote>
 <figcaption>{review.name} · {review.date} · <a className="underline" href={review.href}>{review.count===1?"Lees de review":"Lees alle "+review.count+" reviews"}</a></figcaption>
 </figure>:<p className="rank-note">Voor dit toestel is nog geen klantreview geplaatst.</p>}
 </div>
 <div className="buy"><div className="sg-cost">{index>=5&&<span>Categorie 5 · Na vergoeding vanaf<br/></span>}<strong>{price}</strong> per stuk</div>
 <a className="sg-link" href={url}>Bekijk toestel →</a><a className="advice-link" href={appointment}>Vraag advies</a></div>
 </article>
}
export default function Allround({sheet}:{sheet:string}){
 return <><ProductSiteHeader country="NL" hideBreadcrumb productName="Allround"/><main id="main-content" className="sg">
 <style>{sheet}</style><style>{`
 .editorial figure.rank-note{grid-column:1/-1;margin-inline:0}
 .editorial figcaption{font-size:16px;margin-top:6px;color:#326054}
 .editorial blockquote{font-size:19px;font-weight:600;margin:0}
 .editorial .reading .sg-action{color:white;text-decoration:none}
 `}</style>
 <div className="wide"><nav aria-label="Kruimelpad"><Link href={base}>Hoorapparaten</Link>　›　Allround</nav>
 <section className="editorial">
 <header><p className="kicker">Top 5 · Nederland</p><h1>De 5 beste allround hoortoestellen van 2026</h1>
 <p>Hoe goed verstaat u iemand aan een volle tafel? Hoe natuurlijk klinkt muziek? En zit het toestel aan het einde van de dag nog prettig? In deze top 5 leest u hoe de modellen van elkaar verschillen en wat klanten er in het dagelijks gebruik van merken.</p>
 <p>De <strong>Signia Pure Charge&amp;Go MaX 7</strong> staat op één vanwege de manier waarop hij gesprekken met wisselende sprekers in rumoer ondersteunt. Bij de Widex Allure AI 440 valt vooral de muziekweergave op en bij de Oticon Reveal 1 de balans tussen stemmen en omgevingsgeluid.</p>
 <p>U ziet hier de Nederlandse prijzen. <a className="underline" href="#vergoeding">Bekijk ook onze twee keuzes met zorgvergoeding ↓</a></p></header>
 {[0,1,2,3,4].map(i=><Entry index={i} key={i}/>)}
 <header id="vergoeding"><h2>Onze keuzes met zorgvergoeding</h2><p>Deze twee hoortoestellen vallen in categorie 5. De bedragen zijn vanafprijzen per toestel na vergoeding in Nederland.</p></header>
 {[5,6].map(i=><Entry index={i} key={i}/>)}
 <div className="reading"><h2>Hoe komt de top 5 tot stand?</h2>
 <p>De ranglijst van Oogvoororen draait om vijf punten: geluidskwaliteit, spraak verstaan in rumoer, draagcomfort, batterijduur en prijs-kwaliteitverhouding. Bij het samenstellen van de lijst kijken onze audiciens naar de techniek én naar alledaagse situaties, van een gesprek thuis tot een etentje in een druk restaurant.</p>
 <p>De klantreviews laten zien hoe individuele dragers hun toestel ervaren. Bij elk citaat vindt u de datum en een link naar de beoordelingen van dat model.</p>
 <h2>Welke situatie is voor u belangrijk?</h2>
 <div className="topics">{[["Tv en gesprekken thuis","bluetooth"],["Onzichtbare toestellen","onzichtbaar"],["Oplaadbare toestellen","oplaadbaar"],["Met vergoeding","met-vergoeding"],["In het oor","de-beste-in-het-oor-hoortoestellen"]].map(([label,path])=><a key={path} href={"https://oogvoororen.nl/hoortoestellen/"+path}>{label} →</a>)}</div>
 <h2>Wat zeggen de Consumentenbond en Radar?</h2><p>Hun onderzoeken naar de aanschaf van hoortoestellen gaan onder meer over kosten, vergoedingen, keuzevrijheid en de kwaliteit van het advies. Sommige testresultaten van de Consumentenbond zijn alleen voor leden beschikbaar.</p>
 <p>Zo’n onderzoek geeft houvast bij de aankoop. Voor een persoonlijk advies kijkt een audicien ook naar uw audiogram en naar de momenten waarop u moeite hebt met horen.</p>
 <a className="sg-action" href={appointment}>Plan een afspraak met een audicien →</a>
 <h2>Wat kost een goed hoortoestel?</h2><p>Dat hangt af van het merk, de techniek en uw verzekering. De Nederlandse zorgverzekering kan een groot deel van de kosten vergoeden. Een toestel uit het topsegment op de vrije markt kan enkele duizenden euro’s per oor kosten. Het duurste model hoeft voor uw situatie niet de beste keuze te zijn.</p>
 <p><a href="https://oogvoororen.nl/hoortoestellen">Bekijk alle prijzen</a> of <a href="https://oogvoororen.nl/hoortoestellen/met-vergoeding">bekijk toestellen met vergoeding</a>.</p>
 <p><a href={source}>Bron: de Allround-toplijst van Oogvoororen Nederland</a></p></div>
 </section></div></main><ProductSiteFooter country="NL"/></>;
}