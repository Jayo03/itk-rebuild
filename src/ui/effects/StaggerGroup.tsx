"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";
export function StaggerGroup({children}:{children:ReactNode}){return <motion.div initial="hidden" whileInView="show" viewport={{once:true,amount:.1}} variants={{hidden:{},show:{transition:{staggerChildren:.08}}}}>{children}</motion.div>}
export const staggerItem={hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:.6,ease:[.22,1,.36,1]}}};
