import type {Metadata} from "next";
import {MaxProduct} from "./product";

type Props={searchParams:Promise<{niveau?:string}>};
const pick=(v?:string)=>v==="3"||v==="5"?v:"7";
export async function generateMetadata({searchParams}:Props):Promise<Metadata>{
 const level=pick((await searchParams).niveau);
 return {title:"Signia Pure Charge&Go MaX "+level+" | Oogvoororen",description:"Vergelijk de Signia MaX 3, 5 en 7 en ontdek de prijs en mogelijkheden per uitvoering.",robots:{index:false,follow:true}};
}
export default async function SigniaMaxProduct({searchParams}:Props){
 return <MaxProduct country="NL" level={pick((await searchParams).niveau)}/>;
}
