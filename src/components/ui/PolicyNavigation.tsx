"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
export function PolicyNavigation({ sections }: { sections: {id:string; title:string}[] }) {
  const [active,setActive]=useState( sections[0]?.id ?? "");
  const [showTop,setShowTop]=useState(false);
  useEffect(()=>{
    let frame=0;
    const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const nodes=sections.map(s=>document.getElementById(s.id)).filter(Boolean);let current=nodes[0];for(const node of nodes){if(node && node.getBoundingClientRect().top<=160)current=node;}if(current)setActive(current.id);setShowTop(window.scrollY>650);});};
    update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
  },[sections]);
  return <><details className="policy-index" open><summary>On this page <span>{sections.length} sections</span></summary><nav aria-label="On this page"><ol>{sections.map(s=><li key={s.id}><a href={`#${s.id}`} aria-current={active===s.id?"location":undefined}>{s.title}</a></li>)}</ol></nav></details>{showTop&&<button type="button" className="policy-back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}><ArrowUp size={19}/></button>}</>;
}
