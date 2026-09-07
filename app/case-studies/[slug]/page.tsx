import { notFound } from "next/navigation";
import { caseStudies } from "@/src/data/case-studies";
import { CaseStudyTemplate } from "@/src/sections/CaseStudyTemplate";
export function generateStaticParams(){return caseStudies.map(x=>({slug:x.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const study=caseStudies.find(x=>x.slug===slug);if(!study)return notFound();return <CaseStudyTemplate study={study}/>}
