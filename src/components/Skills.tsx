import React, { useState } from 'react';
import './skills.css';
import { Search, Brain, Terminal, Cloud, Database, X, Wrench } from 'lucide-react';
import SectionTitle from './SectionTitle';

interface Skill {
  name: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
  percentage: number;
  category: string;
}

const Skills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const skillsData: Skill[] = [
    // Gen AI
    { name: 'Generative AI', level: 'Expert', percentage: 95, category: 'ai' },
    { name: 'RAG Architecture', level: 'Expert', percentage: 95, category: 'ai' },
    { name: 'LangChain & LangGraph', level: 'Expert', percentage: 92, category: 'ai' },
    { name: 'Amazon Bedrock', level: 'Expert', percentage: 94, category: 'ai' },
    { name: 'Vector Databases (FAISS/Chroma)', level: 'Expert', percentage: 90, category: 'ai' },
    { name: 'Semantic Search & OpenSearch', level: 'Advanced', percentage: 88, category: 'ai' },
    { name: 'Embedding Models', level: 'Expert', percentage: 93, category: 'ai' },
    { name: 'Prompt Engineering & Agents', level: 'Expert', percentage: 95, category: 'ai' },

    // Backend
    { name: 'Java', level: 'Expert', percentage: 95, category: 'backend' },
    { name: 'Spring Boot', level: 'Expert', percentage: 95, category: 'backend' },
    { name: 'Python', level: 'Expert', percentage: 92, category: 'backend' },
    { name: 'FastAPI', level: 'Expert', percentage: 92, category: 'backend' },
    { name: 'REST API Design', level: 'Expert', percentage: 94, category: 'backend' },
    { name: 'Microservices Architecture', level: 'Expert', percentage: 95, category: 'backend' },
    { name: 'JWT & OAuth 2.0', level: 'Advanced', percentage: 86, category: 'backend' },
    { name: 'Node.js & Flask', level: 'Proficient', percentage: 74, category: 'backend' },

    // Cloud / DevOps
    { name: 'Amazon Web Services (AWS)', level: 'Expert', percentage: 95, category: 'cloud' },
    { name: 'Terraform (IaC)', level: 'Expert', percentage: 93, category: 'cloud' },
    { name: 'Docker & Kubernetes', level: 'Advanced', percentage: 88, category: 'cloud' },
    { name: 'CI/CD (GitHub Actions/Jenkins)', level: 'Expert', percentage: 94, category: 'cloud' },
    { name: 'EKS, ECS, Lambda, EC2', level: 'Expert', percentage: 95, category: 'cloud' },
    { name: 'Amazon CloudWatch & Prometheus', level: 'Advanced', percentage: 86, category: 'cloud' },
    { name: 'AWS IAM & Security Policies', level: 'Expert', percentage: 92, category: 'cloud' },
    { name: 'Helm & Kubernetes Manifests', level: 'Proficient', percentage: 75, category: 'cloud' },

    // Frontend & DBs
    { name: 'React.js', level: 'Advanced', percentage: 88, category: 'frontend' },
    { name: 'TypeScript & JavaScript', level: 'Advanced', percentage: 88, category: 'frontend' },
    { name: 'PostgreSQL', level: 'Expert', percentage: 92, category: 'frontend' },
    { name: 'MongoDB', level: 'Advanced', percentage: 86, category: 'frontend' },
    { name: 'DynamoDB', level: 'Advanced', percentage: 88, category: 'frontend' },
    { name: 'Angular', level: 'Proficient', percentage: 70, category: 'frontend' },
    { name: 'SQL & Database Indexing', level: 'Expert', percentage: 93, category: 'frontend' },
    { name: 'HTML5 & Vanilla CSS', level: 'Advanced', percentage: 85, category: 'frontend' }
  ];

  const [selected, select] = useState('ai');
  const [ratings, showRatings] = useState(false);
  const groups = [
    {id:'ai', name:'AI & retrieval', Icon:Brain, color:'#5cf4da', title:'Grounding AI answers in evidence', text:'In Nexagen, I combined semantic search with keyword matching and reranked the results before passing them to Bedrock.'},
    {id:'cloud', name:'Cloud & DevOps', Icon:Cloud, color:'#80caff', title:'Automating deployments on AWS', text:'For ISC Travel Assistant, I used Terraform to provision infrastructure and Jenkins to build containers for Amazon EKS.'},
    {id:'backend', name:'Backend & APIs', Icon:Terminal, color:'#c8aeff', title:'Connecting agents to live data', text:'The ISC travel agent uses FastAPI and LangChain to query MongoDB and call external travel services.'},
    {id:'frontend', name:'Frontend & data', Icon:Database, color:'#ffbf87', title:'Making document processing visible', text:'I built the KnowBot dashboard in React and TypeScript so users can upload PDFs, monitor processing and ask questions.'},
    {id:'tools',name:'Tools & practices',Icon:Wrench,color:'#a7e5b1',title:'From development to operations',text:'I use Git for version control, automate builds and monitor deployed services with CloudWatch and Prometheus.'}
  ];
  const extras = ['Git','Maven','Gradle','Linux','Streamlit','Azure','OpenAI API','Agile','Scrum','NoSQL','Agentic AI','RESTful APIs','Vector DBs','ChromaDB'];
  const all = [...skillsData,...extras.map(name=>({name,level:'',percentage:0,category:'tools'}))];
  const query=searchQuery.trim().toLowerCase();
  const group=groups.find(g=>g.id===selected)!;
  const matches=all.filter(s=>query ? (s.name+' '+s.level+' '+groups.find(g=>g.id===s.category)?.name).toLowerCase().includes(query) : s.category===selected);
  return <section id="skills"><div className="container">
    <div className="skillHeading"><SectionTitle title="Skills & Competencies" subtitle="Technology stack"/>
      <div className="skillFind"><Search size={18}/><input aria-label="Search all skills" placeholder="Search all skills" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape')setSearchQuery('')}}/>
      {searchQuery && <button aria-label="Clear search" onClick={()=>setSearchQuery('')}><X size={18}/></button>}</div>
    </div>
    <div className="skillLayout">
      <div className="skillMenu" role="group" aria-label="Engineering areas">
        {groups.map(({id,name,Icon,color})=><button key={id} style={{'--tone':color} as React.CSSProperties} aria-pressed={!query&&selected===id} onClick={()=>{select(id);setSearchQuery('')}}><Icon size={21}/>{name}</button>)}
      </div>
      <div className="skillPane" style={{'--tone':query?'#5cf4da':group.color} as React.CSSProperties}>
        <div key={query?'search':selected} className="skillFeature">
          <svg viewBox="0 0 300 160" aria-hidden="true">{Array.from({length:32},(_,i)=>{
            const t=groups.indexOf(group);
            return <path key={i} d={'M-10 '+(45+i*3)+' C80 '+(190-i*6)+' 140 '+(-120+40*t+i*8)+' 215 '+(58+2*i)+' S300 '+(145-30*t-i*4)+' 350 65'}/>
          })}</svg>
          <h3 aria-live="polite">{query?matches.length+' matching '+(matches.length===1?'skill':'skills'):group.title}</h3>
          <p>{query?(matches.length?'Results across all engineering areas.':'Try AWS, Python or RAG, or clear the search.'):group.text}</p>
        </div>
        {matches.length>0&&<><div className="skillMeta"><span>{query?'Search results':group.name}</span>
          {matches.some(s=>s.level)&&<label><input type="checkbox" checked={ratings} onChange={e=>showRatings(e.target.checked)}/> Show self-ratings</label>}</div>
          <ul className="skillRows">{matches.map(s=><li key={s.name}><span>{s.name}</span>{s.level&&<small>{s.level}{ratings?' · '+s.percentage+'%':''}</small>}</li>)}</ul></>}
      </div>
    </div>
  </div></section>;
};
export default Skills;
