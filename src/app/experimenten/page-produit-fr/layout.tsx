import {PageSchema,pageInfo} from "@/app/page-info";

const name="Bernafon Encanta 400 Pro miniRITE : prix et fonctions";
const description="Découvrez le prix et les caractéristiques du Bernafon Encanta 400 Pro miniRITE et demandez conseil à un audiologue.";
export const metadata=pageInfo(name,description,"fr_BE");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="fr-BE"/><div lang="fr-BE">{children}</div></>;
}
