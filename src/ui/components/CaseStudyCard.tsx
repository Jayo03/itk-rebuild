import Link from "next/link";
import type { CaseStudy } from "@/src/data/case-studies";
import styles from "./CaseStudyCard.module.css";
export function CaseStudyCard({study}:{study:CaseStudy}){return <Link href={`/case-studies/${study.slug}`} className={styles.card}><div className={styles.media}><img src={study.image} alt=""/></div><div className={styles.meta}><span>{study.client}</span><span>{study.category}</span></div><h3>{study.title}</h3><p>{study.description}</p></Link>}
