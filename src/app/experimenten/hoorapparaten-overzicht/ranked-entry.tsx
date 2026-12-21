import Image from "next/image";
type Device={name:string;url:string;img:string;price:string;copy:string[];review:null|{name:string;date:string;quote:string;count:number;href:string}};
const appointment="https://oogvoororen.nl/afspraak";
export function Entry({device,rank}:{device:Device;rank?:number}){
 const {name,url,img,price,copy,review}=device;
 return <article className="full-review">
 <a className="sg-photo" href={url}>{rank!==undefined&&<b aria-label={"Nummer "+rank}>{rank}</b>}<Image src={img} alt={name} unoptimized priority={rank===1} width={400} height={400}/></a>
 <div className="copy">
 <div><p className="kicker">{copy[0]}</p><h2><a href={url}>{name}</a></h2></div>
 <p>{copy[1]}</p><p>{copy[2]}</p>
 {review?<figure className="rank-note">
 <strong>Ervaring van een klant</strong><blockquote>“{review.quote}”</blockquote>
 <figcaption>{review.name} · {review.date} · <a className="underline" href={review.href}>{review.count===1?"Lees de review":"Lees alle "+review.count+" reviews"}</a></figcaption>
 </figure>:<p className="rank-note">Voor dit toestel is nog geen klantreview geplaatst.</p>}
 </div>
 <div className="buy"><div className="sg-cost">{rank===undefined&&<span>Categorie 5 · Na vergoeding vanaf<br/></span>}<strong>{price}</strong> per stuk</div>
 <a className="sg-link" href={url}>Bekijk toestel →</a><a className="advice-link" href={appointment}>Vraag advies</a></div>
 </article>
}
