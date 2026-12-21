import {PageSchema,pageInfo} from "@/app/page-info";

const name="Centre auditif à Berchem, Anvers";
const description="Découvrez les services du centre auditif de Berchem à Anvers et préparez votre visite sur rendez-vous.";
export const metadata=pageInfo(name,description,"fr_BE");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="fr-BE"/><div lang="fr-BE">{children}</div></>;
}
