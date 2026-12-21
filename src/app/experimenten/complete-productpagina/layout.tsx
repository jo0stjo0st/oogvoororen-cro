import {PageSchema,pageInfo} from "@/app/page-info";

const name="Bernafon Encanta 400 Pro miniRITE: prijs en functies";
const description="Ontdek de functies en prijs van de Bernafon Encanta 400 Pro miniRITE en bekijk uw indicatieve eigen opleg na tegemoetkoming.";
export const metadata=pageInfo(name,description,"nl_BE");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="nl-BE"/>{children}</>;
}
