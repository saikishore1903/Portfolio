import {useEffect,useState,FormEvent} from "react";
import {Link,useParams} from "react-router-dom";
import {motion} from "framer-motion";
import {me,intro,timeline,projects,skills,links,certs,nav} from "./data";
import {Social} from "./App";

const Chips=({l}:{l:string[]})=><div className="mt-2">{l.map(x=><span className="chip" key={x}>{x}</span>)}</div>;
const List=({l}:{l:string[]})=><ul className="list-disc pl-5">{l.map(x=><li key={x}>{x}</li>)}</ul>;
const Cards=()=> <div className="grid3">{projects.map((p,i)=><motion.div key={p.id} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*.08}}>
 <Link to={"/projects/"+p.id} className="card h-full"><h3>{p.title}</h3><p className="text-sm">{p.when}</p><p>{p.desc}</p><Chips l={p.tech}/><List l={p.points.slice(0,2)}/><span className="btn mt-3">View details</span></Link></motion.div>)}</div>;

const roles=["Software Engineer","Full-Stack Developer","Cloud Technology Enthusiast","AI & Data Science Enthusiast"];
function Typing(){const [t,setT]=useState(0);useEffect(()=>{const i=setInterval(()=>setT(v=>v+1),80);return()=>clearInterval(i)},[]);
 let n=t%roles.reduce((s,r)=>s+r.length+20,0),k=0;while(n>=roles[k].length+20){n-=roles[k].length+20;k++}
 return <p className="text-xl h-8" style={{color:"var(--a)"}}>{roles[k].slice(0,n)}|</p>}

export const Home=()=> <>
 <section className="grid md:grid-cols-2 gap-10 items-center">
  <div className="space-y-5"><h1>Hello, I’m {me.name}.</h1><Typing/><p>Software Engineer at Capgemini. Building intelligent applications through software engineering, cloud technologies and data-driven solutions.</p>
   <div className="flex flex-wrap gap-3"><Link className="btn fill" to="/projects">Explore My Work</Link><a className="btn" href={me.resume} download="Sai_Kishore_Resume.pdf">Download Resume</a><Link className="btn" to="/contact">Let’s Connect</Link></div><Social/></div>
  <motion.div initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.7}} className="relative max-w-md w-full mx-auto">
   <div className="absolute -inset-3 rounded-[2rem] blur-xl opacity-60" style={{background:"linear-gradient(160deg,#8b83ff,#22d3ee)"}}/>
   <img src="/sai.jpg" alt={me.name} className="relative w-full aspect-square object-cover rounded-3xl border" style={{borderColor:"var(--line)"}}/>
  </motion.div>
 </section>
 <div className="text-center mt-8">{["C#",".NET","SQL","Azure","Angular","Python","Machine Learning","LLaMA-3"].map(x=><span className="chip" key={x}>{x}</span>)}</div>
 <h2>Currently a Software Engineer at Capgemini</h2><p className="max-w-2xl">{intro}</p>
 <h2>Selected projects</h2><Cards/>
 <h2>Explore more</h2>{nav.slice(1).map(([l,to])=><Link key={to} to={to} className="chip">{l}</Link>)}
</>;

export function About(){const [on,setOn]=useState(-1);return <>
 <h1>About me</h1><p className="max-w-2xl mt-4">{intro}</p>
 <p className="max-w-2xl">I’m currently on an RBC banking-domain project and pursuing a master’s in Data Science and AI at IISER Tirupati. My interests include scalable applications, cloud, machine learning and LLMs, and I aim to keep learning while solving real-world problems.</p>
 <h2>My Professional Journey</h2>
 <div className="border-l-2 pl-6 space-y-4" style={{borderColor:"var(--a)"}}>{timeline.map(([y,i,t,d],n)=><motion.button key={t} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} onClick={()=>setOn(on===n?-1:n)} aria-expanded={on===n} className="card w-full text-left relative"><span className="absolute -left-10 top-4 text-xl">{i}</span><strong style={{color:"var(--a)"}}>{y}</strong><h3>{t}</h3>{on===n&&<p>{d}</p>}</motion.button>)}</div></>}

export const Experience=()=> <>
 <h1>Experience</h1>
 <div className="card mt-6"><h3><a href="https://www.capgemini.com/" target="_blank" rel="noreferrer">Capgemini</a>, Software Engineer</h3><p>16 September 2025 to present, Bengaluru, India</p><p>Contributing to enterprise application development and banking-domain technology solutions.</p></div>
 <h2>Current project: RBC banking domain</h2><div className="card"><List l={["Working with SQL Server databases","Developing and maintaining tables, views and stored procedures","Working on PXE workflows","Performing insert, update and delete operations","Implementing delta calculations and data-processing logic","Working with history and supporting tables","Unit testing and validating database operations","Supporting development and maintenance"]}/></div>
 <h2>Technical training and development</h2><div className="grid3"><div className="card"><h3>.NET and full stack</h3><Chips l={["C#",".NET","ASP.NET Core Web API","Entity Framework Core","LINQ","Angular","REST APIs"]}/></div><div className="card"><h3>Cloud and DevOps</h3><Chips l={["Microsoft Azure","Azure Services","Azure DevOps","Git","GitHub","Deployment workflows"]}/></div></div>
 <h2>Internships & Professional Training</h2><div className="grid3">{["AICTE Data Analyst Internship","AWS & AICTE Virtual Internship","Alteryx Internship","Immensphere Data Science Internship","Data Analytics Process Automation Virtual Internship"].map(x=><div className="card" key={x}><h3>{x}</h3></div>)}</div>
 <h2>KPIT NOVA programme</h2><div className="card"><p>Three-month technical programme by KPIT, with technical assignments, assessments and a final project.</p><Chips l={["Month 1: C Programming","Month 2: C++","Month 3: CMake"]}/></div></>;

export const Projects=()=> <><h1 className="mb-6">Projects</h1><Cards/><h2>More projects</h2><div className="grid3">{["Budget Tracker","Red-Green-Blue Game","Tinder UI Clone","Pricing Table UI"].map(x=><div className="card" key={x}><h3>{x}</h3></div>)}</div></>;

export function Detail(){const p=projects.find(x=>x.id===useParams().id);if(!p)return <><h1>Project not found</h1><Link className="btn" to="/projects">All projects</Link></>;
 return <><Link to="/projects">Back to projects</Link><h1 className="mt-3">{p.title}</h1><p>{p.when}</p>
 <h2>Overview</h2><p>{p.desc}</p><h2>Problem</h2><p>{p.problem}</p><h2>Solution, implementation and results</h2><List l={p.points}/><h2>Technologies</h2><Chips l={p.tech}/>
 <div className="flex gap-3 mt-6">{([["GitHub repository",p.repo],["Live demo",p.demo]]).map(([l,u])=>u?<a key={l} className="btn" href={u} target="_blank" rel="noreferrer">{l}</a>:null)}</div></>}

export const Skills=()=> <><h1>Technical skills</h1>{Object.entries(skills).map(([c,l])=><section key={c}><h2>{c}</h2><div className="grid3">{l.split(",").map(s=>{const inner=<><h3>{s}</h3><p className="text-sm opacity-0 group-hover:opacity-100 group-focus:opacity-100">Part of my {c.toLowerCase()} toolkit</p></>;return links[s]?<a key={s} href={links[s]} target="_blank" rel="noreferrer" className="card group">{inner}</a>:<div key={s} tabIndex={0} className="card lift group">{inner}</div>})}</div></section>)}</>;

export const Education=()=> <><h1 className="mb-6">Education</h1><div className="border-l-2 pl-5 space-y-4" style={{borderColor:"var(--a)"}}>
 <a className="card" href="https://www.iisertirupati.ac.in/" target="_blank" rel="noreferrer"><strong>2026–2027, ongoing</strong><h3>IISER Tirupati</h3><p>Professional Master’s Programme in Data Science and Artificial Intelligence (M.S. in DSAI)</p></a>
 <a className="card" href="https://www.srmist.edu.in/" target="_blank" rel="noreferrer"><strong>2021–2025</strong><h3>SRM Institute of Science and Technology</h3><p>B.Tech Computer Science and Engineering, Big Data Analytics. CGPA 8.98/10</p></a></div></>;

export const Certifications=()=> <><h1>Certifications and achievements</h1><h2>Certifications</h2><div className="grid3">{certs.map(([o,n,u])=><div className="card lift" key={n}><strong style={{color:"var(--a)"}}>{o}</strong><h3>{n}</h3>{u?<a className="btn mt-3" href={u} target="_blank" rel="noreferrer">View Certificate</a>:null}</div>)}</div>
 <h2>Achievements</h2><div className="grid3">{[["🏅","Naukri Talent Young Turks","99.4 percentile and a merit certificate"],["📄","Research publication","SafeWeb in NCETEEE 2025 conference proceedings"],["🚀","Trinity Hackathon","Shortlisted for Stage 2 at SRMIST"],["💻","SRM Hackathon 8.0","Participant"],["📊","SRM Data Science Community","Took part in community activities"]].map(([i,t,d])=><div className="card lift" key={t}><span className="text-2xl">{i}</span><h3>{t}</h3><p>{d}</p></div>)}</div></>;

export function Contact(){const [msg,setMsg]=useState("");
 async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget;
  if(!me.email)return setMsg("The form is not set up yet.");
  setMsg("Sending…");try{const r=await fetch("https://formsubmit.co/ajax/"+me.email,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});const j=await r.json();if(!r.ok||String(j.success)!=="true")throw 0;f.reset();setMsg("Message sent.")}catch{setMsg("Message not sent. Please try again.")}}
 return <><h1>Contact</h1><p>Bengaluru, India. {me.email&&<a href={"mailto:"+me.email}>{me.email}</a>}</p><div className="my-4"><Social/></div>
 <form onSubmit={send} className="max-w-xl space-y-3">{[["name","Full name","text"],["email","Email address","email"],["subject","Subject","text"]].map(([n,l,t])=><input key={n} name={n} type={t} placeholder={l} aria-label={l} required/>)}<textarea name="message" placeholder="Message" aria-label="Message" rows={5} required/><button className="btn fill">Send Message</button><p role="status">{msg}</p></form></>}
