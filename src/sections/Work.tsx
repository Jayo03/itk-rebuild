import { CaseStudyCard, Reveal, SectionHeading } from "@/src/ui";
import { caseStudies } from "@/src/data/case-studies";
export function Work(){return <section id="work" className="section"><div className="container"><Reveal><SectionHeading eyebrow="Selected work" title="Trusted by innovators, built for the future."/></Reveal><div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:'70px 24px',marginTop:70}}>{caseStudies.map((study,i)=><Reveal key={study.slug} delay={(i%2)*.08}><CaseStudyCard study={study}/></Reveal>)}</div></div></section>}
