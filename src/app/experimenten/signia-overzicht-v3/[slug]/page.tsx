import {MaxProduct} from "../../signia-max-7/product";
import {notFound} from "next/navigation";
import {models} from "../catalog";
import {Detail} from "../detail";

export const metadata={robots:{index:false,follow:true}};
export default async function SigniaDevice({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const device=models.find(d=>d.slug===slug);
 if(!device)notFound();
 if(device.family==="Pure Charge&Go MaX")return <MaxProduct country="BE" level={device.level}/>;
 return <Detail device={device}/>;
}
