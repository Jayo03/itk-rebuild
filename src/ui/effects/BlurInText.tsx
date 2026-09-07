"use client";
import { motion } from "motion/react";
export function BlurInText({children,delay=0}:{children:string;delay?:number}){return <>{children.split(" ").map((word,i)=><motion.span key={`${word}-${i}`} initial={{opacity:0,filter:"blur(10px)",y:12}} whileInView={{opacity:1,filter:"blur(0px)",y:0}} viewport={{once:true}} transition={{duration:.65,delay:delay+i*.045,ease:[.22,1,.36,1]}} style={{display:"inline-block",marginRight:".24em"}}>{word}</motion.span>)}</>}
