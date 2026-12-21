import {PageSchema,pageInfo} from "@/app/page-info";

const name="Online hoortest met tonen en luistervragen";
const description="Breng uw dagelijkse luistersituaties in kaart en doe de indicatieve toontest. De uitslag is geen medische diagnose.";
export const metadata=pageInfo(name,description,"nl_NL");

export default function Layout({children}:{children:React.ReactNode}){
 return <><PageSchema name={name} description={description} lang="nl-NL"/>{children}</>;
}
