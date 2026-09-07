import { caseStudies } from "./case-studies";
export function getCaseStudy(slug:string){return caseStudies.find(x=>x.slug===slug)}
export { caseStudies };
