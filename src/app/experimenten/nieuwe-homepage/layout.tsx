import {PageSchema,pageInfo} from "@/app/page-info";

const name="Hoorapparaten en persoonlijke hoorzorg in België";
const description="Bekijk hoorapparaten, prijzen en mogelijkheden voor advies bij u thuis of in een hoorcentrum van Oogvoororen.";
export const metadata=pageInfo(name,description,"nl_BE");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="nl-BE"/>{children}</>;
}
