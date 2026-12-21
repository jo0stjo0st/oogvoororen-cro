import {PageSchema,pageInfo} from "@/app/page-info";

const name="Een afspraak maken met een audicien";
const description="Vraag een vrijblijvende afspraak aan bij Oogvoororen Nederland. Geef uw voorkeuren door voor persoonlijk hooradvies.";
export const metadata=pageInfo(name,description,"nl_NL");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="nl-NL"/>{children}</>;
}
