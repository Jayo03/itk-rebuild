"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";
export function Reveal({children,delay=0}:{children:ReactNode;delay?:number}){return <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.7,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>}
