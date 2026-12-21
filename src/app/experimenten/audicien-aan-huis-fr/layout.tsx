import {PageSchema,pageInfo} from "@/app/page-info";

const name="Audiologue à domicile en Belgique";
const description="Découvrez les services proposés à domicile, le déroulement de la visite et comment prendre rendez-vous avec un audiologue.";
export const metadata=pageInfo(name,description,"fr_BE");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="fr-BE"/><div lang="fr-BE">{children}</div></>;
}
