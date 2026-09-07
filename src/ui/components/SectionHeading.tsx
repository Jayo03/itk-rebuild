import styles from "./SectionHeading.module.css";
export function SectionHeading({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){return <div className={styles.wrap}><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
