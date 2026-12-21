import {PageSchema,pageInfo} from "@/app/page-info";
import Home from "./home";

type Props={searchParams:Promise<{klant?:string}>};
async function content({searchParams}:Props){
 const existing=(await searchParams).klant==="bestaand";
 return existing
 ? {existing,name:"Service voor bestaande klanten",description:"Bestel onderhoudsartikelen, bekijk instructievideo’s en krijg hulp bij uw hoorapparaat, reparatie of afspraak."}
 : {existing,name:"Hoorapparaten en persoonlijke hoorzorg in België",description:"Bekijk hoortoestellen en prijzen, vind een hoorcentrum of maak een afspraak met een audicien aan huis in Vlaanderen."};
}
export async function generateMetadata(props:Props){
 const {name,description}=await content(props);
 return pageInfo(name,description,"nl_BE");
}
export default async function Page(props:Props){
 const {name,description,existing}=await content(props);
 return <><PageSchema name={name} description={description} lang="nl-BE"/><Home existing={existing}/></>;
}
