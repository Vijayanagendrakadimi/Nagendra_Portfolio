import { useState } from 'react'
import { Menu, X, Terminal } from 'lucide-react'
export default function Header(){
const [open,set]=useState(false)
return <header className="mast"><div className="wrap"><a href="#home" className="logo"><Terminal/>nagendra<span>.dev</span></a>
<nav className={open?'opened':''}>{[['projects','Projects'],['playgrounds','Engineering labs'],['skills','Stack'],['experience','Experience'],['about','About']].map(([id,title])=><a key={id} href={'#'+id} onClick={()=>set(false)}>{title}</a>)}</nav>
<a href="#contact" className="reach" onClick={()=>set(false)}>Contact</a><button aria-expanded={open} aria-label="Navigation" onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button></div></header>}
