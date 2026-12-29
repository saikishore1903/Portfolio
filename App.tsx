import {useEffect,useState} from "react";
import {Link,NavLink,Route,Routes,useLocation} from "react-router-dom";
import {AnimatePresence,motion,useScroll} from "framer-motion";
import {ArrowUp,Menu,Moon,Sun,Github,Linkedin,Mail} from "lucide-react";
import {me,nav} from "./data";
import * as P from "./pages";

export const Social=()=> <div className="flex gap-4">{([[Github,me.github,"GitHub"],[Linkedin,me.linkedin,"LinkedIn"],[Mail,me.email&&"mailto:"+me.email,"Email"]] as const).map(([I,url,l])=>
 url?<a key={l} href={url} target="_blank" rel="noreferrer" aria-label={l}><I/></a>:<span key={l} title={l+" to be added"} className="opacity-40"><I/></span>)}</div>;

export default function App(){
 const loc=useLocation(),[open,setOpen]=useState(false),[light,setLight]=useState(false);const {scrollYProgress}=useScroll();
 useEffect(()=>{document.documentElement.classList.toggle("light",light)},[light]);
 useEffect(()=>{setOpen(false);scrollTo(0,0);const n=nav.find(x=>x[1]===loc.pathname);document.title=(n?n[0]:"Project")+" | "+me.name},[loc.pathname]);
 return <>
  <motion.div style={{scaleX:scrollYProgress,background:"var(--a)"}} className="fixed top-0 inset-x-0 h-1 origin-left z-50"/>
  <header className="sticky top-0 z-40 backdrop-blur border-b" style={{borderColor:"var(--line)"}}>
   <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
    <Link to="/" className="font-extrabold text-xl">{me.name}</Link>
    <nav className={(open?"flex":"hidden")+" lg:flex flex-col lg:flex-row gap-5 absolute lg:static top-full inset-x-0 p-5 lg:p-0 bg-[var(--bg)] lg:bg-transparent text-sm"}>
     {nav.map(([l,to])=><NavLink key={to} to={to} className="relative py-1">{({isActive})=><>{l}{isActive&&<motion.span layoutId="ind" className="absolute -bottom-1 left-0 w-full h-0.5" style={{background:"var(--a)"}}/>}</>}</NavLink>)}
    </nav>
    <div className="flex gap-3"><button onClick={()=>setLight(!light)} aria-label="Toggle theme">{light?<Moon/>:<Sun/>}</button><button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu"><Menu/></button></div>
   </div>
  </header>
  <AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.3}} className="max-w-6xl mx-auto px-5 py-12 min-h-[70vh]">
   <Routes location={loc}>
    <Route path="/" element={<P.Home/>}/><Route path="/about" element={<P.About/>}/><Route path="/experience" element={<P.Experience/>}/>
    <Route path="/projects" element={<P.Projects/>}/><Route path="/projects/:id" element={<P.Detail/>}/><Route path="/skills" element={<P.Skills/>}/>
    <Route path="/education" element={<P.Education/>}/><Route path="/certifications" element={<P.Certifications/>}/><Route path="/contact" element={<P.Contact/>}/>
    <Route path="*" element={<P.Home/>}/>
   </Routes>
  </motion.main></AnimatePresence>
  <footer className="max-w-6xl mx-auto px-5 py-8 border-t flex justify-between flex-wrap gap-4" style={{borderColor:"var(--line)"}}><p>© {new Date().getFullYear()} {me.name}</p><Social/></footer>
  <button onClick={()=>scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top" className="fixed bottom-5 right-5 btn fill !p-3"><ArrowUp size={18}/></button>
 </>;
}
