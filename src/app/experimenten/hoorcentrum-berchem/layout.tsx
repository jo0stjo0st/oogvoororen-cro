import {PageSchema,pageInfo} from "@/app/page-info";

const name="Hoorcentrum Berchem in Antwerpen";
const description="Bekijk de bereikbaarheid en dienstverlening van het hoorcentrum in Berchem en maak een afspraak voor persoonlijk hooradvies.";
export const metadata=pageInfo(name,description,"nl_BE");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="nl-BE"/>{children}</>;
}
