import Selection from "./selection";
import Landing from "./landing";
import {PageSchema,pageInfo} from "@/app/page-info";
import {lists} from "./selection-data";
import {logos} from "./products";

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
function describe(params:Awaited<Props["searchParams"]>){
 const topic=lists.find(([id])=>id===params.toplijst);
 const brand=Object.keys(logos).find(b=>params.merk===b);
 if(topic?.[0]==="allround")return ["De 5 beste allround hoortoestellen van 2026","Bekijk de top 5 met Signia MaX 7, Widex Allure AI 440 en Oticon Reveal 1, klantreviews en twee keuzes met Nederlandse zorgvergoeding.","nl_NL"];
 if(topic?.[0]==="muziek")return ["De 4 beste hoortoestellen voor muziekliefhebbers","Lees hoe Widex, Bernafon en Oticon muziek weergeven. Bekijk muziekprogramma’s, Nederlandse prijzen, reviews en de keuze met zorgvergoeding.","nl_NL"];
 if(topic)return ["Top 5 hoorapparaten: "+topic[1],topic[2]+" Ontdek vijf modellen, hun kenmerken en prijzen per oor.","nl_BE"];
 if(brand)return [brand+" hoorapparaten: modellen en prijzen","Bekijk de modellen van "+brand+", filter op draagwijze en bekijk de prijs per toestel en een indicatie van uw eigen opleg.","nl_BE"];
 if(Object.keys(params).some(k=>["zoek","aanbod","type","accu","sortering"].includes(k)))return ["Alle hoorapparaten vergelijken","Filter hoorapparaten op merk, draagwijze en oplaadbaarheid. Bekijk prijzen en de indicatieve eigen opleg voor één oor.","nl_BE"];
 return ["Hoorapparaten in België: merken, prijzen en keuzehulp","Vind een hoorapparaat op basis van uw dagelijkse luistersituaties. Bekijk merken, toplijsten en prijzen of vraag persoonlijk advies.","nl_BE"];
}
export async function generateMetadata({searchParams}:Props){
 const [name,description,locale]=describe(await searchParams);
 return pageInfo(name,description,locale);
}
export default async function Overview({searchParams}:Props){
 const params=await searchParams;
 const [name,description,locale]=describe(params);
 const filtered=["merk","toplijst","aanbod","zoek","type","accu","sortering"].some(key=>key in params);
 return <><PageSchema name={name} description={description} lang={locale.replace("_","-")} collection/>{filtered?<Selection/>:<Landing/>}</>;
}
