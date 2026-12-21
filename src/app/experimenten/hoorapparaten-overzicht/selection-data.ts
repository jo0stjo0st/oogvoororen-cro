import {models,link as signiaLink,rechargeable as charged,typeOf as position,explain as signiaText,type Model as Signia} from "../signia-overzicht-v3/catalog";
import {products} from "./products";
export const base="/experimenten/hoorapparaten-overzicht";
export const lists=[
 ["allround","Allround","Voor wie thuis, onderweg en in gezelschap hetzelfde toestel wil gebruiken."],
 ["sociaal","Sociale situaties","Voor gesprekken aan tafel of in een druk gezelschap."],
 ["muziek","Muziekliefhebbers","Voor wie graag thuis of bij een concert naar muziek luistert."],
 ["natuur","Natuurliefhebbers","Voor wie veel buiten is en omgevingsgeluiden wil horen."],
 ["sport","Sportieveling","Compacte modellen voor wie graag beweegt."],
 ["gadget","Gadgetliefhebber","Voor wie graag een telefoon of andere apparaten koppelt."],
 ["discreet","Discretie","Kleine modellen die u in het oor draagt."],
 ["charge","Oplaadbaar","Met een oplader in plaats van losse batterijtjes."]
];
export type Model=Signia & {brand:string;url:string;placement:number;power:boolean;topics:string[]};
const signia=models.map(d=>{
 const inEar=position(d)===2;
 const topics=new Set(products.filter(p=>p.name.startsWith("Signia "+d.family+" ")).flatMap(p=>p.categories));
 if(inEar)topics.add("discreet");else topics.add("allround");
 return {...d,brand:"Signia",url:signiaLink(d),placement:position(d),power:charged(d),topics:[...topics]};
});
const others=products.filter(p=>p.brand!=="Signia").map(p=>({
 label:p.name,family:p.name,slug:p.href.split("/").pop()!,level:"",rating:p.rating??"",brand:p.brand,
 url:p.href,price:p.price,img:p.img,placement:p.type==="In het oor"?2:1,power:p.recharge,topics:p.categories
}));
export const devices:Model[]=[...signia,...others];
export const count=devices.length;
export const typeOf=(d:Model)=>d.placement;
export const rechargeable=(d:Model)=>d.power;
export const link=(d:Model)=>d.url;
export const explain=(d:Model)=>d.brand==="Signia"?signiaText(d):d.placement===2?"U draagt dit model in uw oor.":"De behuizing zit achter uw oor.";
// Redactionele volgorde van de Belgische demo, onafhankelijk van prijs en reviewscore.
const priority=["Pure Charge&Go MaX","Oticon Intent 1 miniRITE","Phonak Audéo EON Sphere E90","ReSound Vivia 960","Bernafon Encanta 100 Connect miniRITE","Silk Charge&Go IX","Active Mini IX","Pure Charge&Go IX"];
export const families=[...new Set([...priority,...devices.map(d=>d.family)])];
