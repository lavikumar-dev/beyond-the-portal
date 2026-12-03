import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer } from "@react-three/drei";
import KineticScene from "./experiences/kinetic/KineticScene.jsx";

const SECTIONS=[
{id:"home",label:"Origin",n:"01",eyebrow:"THE STARTING POINT",title:"A mind for",accent:"making.",body:"I build thoughtful digital experiences where design, interaction and technology meet."},
{id:"work",label:"Work",n:"02",eyebrow:"SELECTED WORK",title:"Things made",accent:"real.",body:"A closer look at experiments, websites and interactive systems built with curiosity and intent."},
{id:"process",label:"Process",n:"03",eyebrow:"HOW IT COMES TOGETHER",title:"From thought",accent:"to form.",body:"A practical mix of exploration, design, engineering and iteration. Every detail earns its place."},
{id:"about",label:"About",n:"04",eyebrow:"THE PERSON BEHIND IT",title:"Curious by",accent:"nature.",body:"An independent developer learning, experimenting and turning ambitious ideas into working experiences."},
{id:"contact",label:"Contact",n:"05",eyebrow:"HAVE A GOOD IDEA?",title:"Let's make",accent:"something.",body:"Have a project, a question or an interesting challenge? I'd be glad to hear about it."}];

function Details({id}){
if(id==="work")return <div className="details"><div className="detail-line"><span>01 / WEB EXPERIENCES</span><span>CASE STUDIES IN PROGRESS</span></div><div className="project-tile"><small>PROJECT INDEX — 001</small><strong>Digital experiences<br/><em>with intent.</em></strong><b>↗</b></div><p className="detail-note">Real projects, their goals, process, technical decisions and outcomes will live here.</p></div>;
if(id==="process")return <div className="process-list">{[["01","Explore","Understand the problem before choosing the tools."],["02","Shape","Find a visual language and interaction model."],["03","Build","Turn the direction into a responsive product."],["04","Refine","Test, measure and improve the details."]].map(x=><div className="process-row" key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong><p>{x[2]}</p></div>)}</div>;
if(id==="about")return <div className="about-note"><b>K.</b><p>Independent developer. Curious about the space between <em>design and engineering.</em></p><div className="tags"><span>FRONT-END</span><span>INTERACTIVE 3D</span><span>GAME DEVELOPMENT</span></div></div>;
if(id==="contact")return <div className="contact-panel"><span className="status"><i/> OPEN TO INTERESTING PROJECTS</span><a href="mailto:hello@example.com">hello@example.com ↗</a><p>Replace this placeholder email before publishing.</p></div>;
return <div className="home-detail"><span className="status"><i/> INDEPENDENT DEVELOPER</span><p>Design-led development<br/>with a curiosity for <em>interaction.</em></p><button onClick={()=>window.onPortfolioNavigate?.("work")}>EXPLORE THE WORK ↗</button></div>;
}
export default function App(){
const [active,setActive]=useState("home"),[leaving,setLeaving]=useState(false);
const section=SECTIONS.find(s=>s.id===active)||SECTIONS[0];
function navigate(id){if(id===active||leaving)return;setLeaving(true);window.setTimeout(()=>{setActive(id);setLeaving(false)},260)}
if(typeof window!=="undefined")window.onPortfolioNavigate=navigate;
return <main className="portfolio-shell"><div className="grain"/>
<header className="site-header"><a className="wordmark" href="#home" onClick={e=>{e.preventDefault();navigate("home")}}><b>K.</b><span>INDEPENDENT DEVELOPER</span></a><span className="header-center">A SMALL UNIVERSE OF IDEAS</span><a className="availability" href="mailto:hello@example.com"><i/> AVAILABLE FOR SELECT WORK</a></header>
<section className="experience">
<div className="scene-wrap"><Canvas dpr={[1,1.5]} camera={{position:[0,0,8.4],fov:38}} gl={{antialias:true,alpha:true,powerPreference:"high-performance"}}><AdaptiveDpr pixelated/><ambientLight intensity={.48}/><directionalLight position={[4,5,6]} intensity={2.2} color="#f5e8d2"/><directionalLight position={[-5,-2,3]} intensity={1.5} color="#9bbdb1"/><pointLight position={[0,0,-3]} intensity={15} color="#80c7a4" distance={9}/><Environment resolution={64}><Lightformer form="rect" intensity={2.8} color="#f5e8d2" position={[0,4,2]} scale={[5,1.2,1]}/><Lightformer form="rect" intensity={2.1} color="#8eb9aa" position={[-4,0,1]} rotation={[0,.4,0]} scale={[2,4,1]}/><Lightformer form="rect" intensity={2.3} color="#c6a477" position={[4,1,-2]} rotation={[0,-.5,0]} scale={[2,3,1]}/></Environment><KineticScene active={active} onNavigate={navigate}/></Canvas></div>
<div className="scene-caption"><span>FIG. 01 — A STUDY IN MOTION</span><span>DRAG THE CORE · SELECT AN ORBIT</span></div>
<div className={`section-copy ${leaving?"is-leaving":"is-entering"}`} key={section.id}><div className="copy-eyebrow"><span>{section.n}</span>{section.eyebrow}</div><h1>{section.title}<br/><em>{section.accent}</em></h1><p className="copy-body">{section.body}</p><Details id={active}/></div>
<div className="orbit-hint"><i/> SELECT AN ORBIT TO EXPLORE</div>
<nav className="orbit-nav" aria-label="Portfolio sections">{SECTIONS.map(s=><button key={s.id} className={`orbit-nav-item ${active===s.id?"active":""}`} onClick={()=>navigate(s.id)} aria-current={active===s.id?"page":undefined}><span className="nav-number">{s.n}</span><span className="nav-label">{s.label}</span><span className="nav-indicator"/></button>)}</nav>
</section><footer className="site-footer"><span>© {new Date().getFullYear()} — INDEPENDENT DEVELOPER</span><span>MADE WITH CURIOSITY & CODE</span><span>INDIA · WORKING WORLDWIDE</span></footer></main>;
}
