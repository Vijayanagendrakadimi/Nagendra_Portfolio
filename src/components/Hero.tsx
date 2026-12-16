import {useState} from 'react'
import { Terminal, Boxes, Github, Linkedin, FileText, Pause, Play } from 'lucide-react'
const layers=[
['AI Engineer','Retrieval & agents','Bedrock · LangChain · OpenSearch'],
['Cloud Engineer','AWS infrastructure','Lambda · Fargate · Terraform'],
['DevOps Engineer','Delivery pipelines','Jenkins · Docker · Kubernetes'],
['Forward Deployment Engineer','Customer integration','React · FastAPI · MCP']]
function Engine({active}:{active:number}){
return <svg viewBox="0 0 600 550" aria-hidden="true" className="engine">
<defs>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#14364e"/><stop offset=".46" stopColor="#0f2438"/><stop offset="1" stopColor="#126267"/></linearGradient>
<linearGradient id="edge"><stop stopColor="#144863"/><stop offset=".5" stopColor="#55fff0"/><stop offset="1" stopColor="#082835"/></linearGradient>
<pattern id="mesh" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0H16V16" fill="none" stroke="#5aece9" opacity=".35"/></pattern>
<filter id="shine" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter></defs>
<g fill="none" stroke="#239398" strokeWidth=".9">{Array.from({length:13},(_,i)=><g key={i} opacity={.35+i*.025}><path d={'M300 402l'+(i*20-120)+' 65v18l-150 83'} /><path d={'M300 402l'+(i*20-120)+' 65v18l150 83'}/></g>)}</g>
{[3,2,1,0].map(n=><g key={n} transform={'translate(300 '+(142+n*84)+')'} className={n===active?'selected':''}>
<g transform="scale(1 .52) rotate(45)">
<rect x="-145" y="-126" width="290" height="290" rx="16" fill="#061522" stroke="#357599" strokeWidth="2"/>
<rect x="-139" y="-139" width="290" height="290" rx="16" fill="#092737" stroke="url(#edge)" strokeWidth="6"/>
<rect className="plate" x="-145" y="-145" width="290" height="290" rx="16" fill="url(#glass)" stroke="#61b8c6" strokeWidth="2"/>
<rect x="-136" y="-136" width="272" height="272" rx="12" fill="url(#mesh)" stroke="#4dc7dc"/>
{[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+')'}>{Array.from({length:11},(_,k)=><path key={k} d={'M'+(k*10-50)+' -54v-28l'+(k*8-40)+' -26v-22'} stroke={k%3?'#428894':'#65fcf2'} fill="none" strokeWidth="1.6"/>)}</g>)}
<rect x="-62" y="-62" width="124" height="124" rx="9" fill="#061723" stroke="#62fff8" strokeWidth="3"/>
<rect x="-51" y="-51" width="102" height="102" rx="7" fill="#114257" stroke="#6bfeff"/>
<rect className="signal" x="-145" y="-145" width="290" height="290" rx="16" fill="none" stroke="#adfffc" strokeWidth="4" strokeDasharray="54 1090"/>
</g>
{n===0&&<g transform="scale(1 .6)" stroke="#91fff5" fill="none" strokeWidth="6"><path d="M-36 -18L-15 0 -36 18M-6 18H32"/></g>}
{[-1,1].map(k=><g key={k}><circle cx={k*194} cy="1" r="10" fill="#56fff1" filter="url(#shine)"/><circle cx={k*194} cy="1" r="3" fill="white"/></g>)}
</g>)}
</svg>}
export default function Hero(){
const [active,set]=useState(0),[pause,toggle]=useState(false)
return <section id="home" className={'intro '+(pause?'still':'')}><div className="wrap scene">
<div className="copy"><div className="kicker">Kadimi Vijaya Nagendra</div>
<h1>AI, Cloud <span>&amp;</span><br/>DevOps Engineer<span>.</span></h1>
<h2>Forward Deployment Engineer</h2>
<p>I build AI assistants around customer workflows, connect them to enterprise data and deploy them on AWS.</p>
<div className="ctas"><a href="#projects"><Boxes size={19}/>Explore projects</a><a href="#playgrounds"><Terminal size={19}/>Open labs</a></div>
<div className="social"><a href="https://github.com/Vijayanagendrakadimi"><Github/>GitHub</a><a href="https://www.linkedin.com/in/vijaya-nagendra-kadimi-46976926b/"><Linkedin/>LinkedIn</a><a href="./resume.html"><FileText/>Résumé</a></div></div>
<div className="visual"><Engine active={active}/><button className="pause" aria-label={pause?'Play animation':'Pause animation'} onClick={()=>toggle(!pause)}>{pause?<Play/>:<Pause/>}</button></div>
<div className="rail">{layers.map(([role,name,stack],i)=><button key={role} aria-pressed={active===i} onClick={()=>set(i)}><small>{role}</small><b>{name}</b><span>{stack}</span></button>)}</div>
</div></section>}
