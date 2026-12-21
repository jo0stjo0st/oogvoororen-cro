import {PageSchema,pageInfo} from "@/app/page-info";

const name="Audioloog aan huis in België";
const description="Lees waarvoor een audioloog bij u thuis komt, hoe een huisbezoek verloopt en hoe u een afspraak aanvraagt.";
export const metadata=pageInfo(name,description,"nl_BE");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="nl-BE"/>{children}</>;
}
