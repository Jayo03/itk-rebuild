import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";
export function Button({href,children,secondary=false}:{href:string;children:ReactNode;secondary?:boolean}){return <Link className={`${styles.button} ${secondary?styles.secondary:""}`} href={href}>{children}<span>↗</span></Link>}
