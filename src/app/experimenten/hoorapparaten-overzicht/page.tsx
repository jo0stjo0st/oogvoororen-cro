import Selection from "./selection";
import Landing from "./landing";

export default async function Overview({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 return ["merk","toplijst","aanbod","zoek","type","accu","sortering"].some(key=>key in params)?<Selection/>:<Landing/>;
}
