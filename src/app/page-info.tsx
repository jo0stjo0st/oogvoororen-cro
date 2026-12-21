import type {Metadata} from "next";

export function pageInfo(name:string,description:string,locale="nl_BE"):Metadata{
 const title=name+" | Oogvoororen";
 return {title,description,robots:{index:false,follow:false},openGraph:{type:"website",siteName:"Oogvoororen",title,description,locale},twitter:{card:"summary",title,description}};
}

export function PageSchema({name,description,lang,collection=false}:{name:string;description:string;lang:string;collection?:boolean}){
 const data={"@context":"https://schema.org","@type":collection?"CollectionPage":"WebPage",name,description,inLanguage:lang,publisher:{"@type":"Organization",name:"Oogvoororen"}};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/>;
}
