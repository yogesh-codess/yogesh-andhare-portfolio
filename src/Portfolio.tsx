import {useEffect,useRef,useState} from 'react'
import {config} from './config'
import Work from './components/Work'
import Tech from './components/TechStackNew'
import Profile from './components/ProfileDetails'
import Lab from './Lab'
import './studio.css'
const base=import.meta.env.BASE_URL
const repo=config.projects[0].link
const mail=config.contact.email
const cv=<a className="pill" href={base+'resume.pdf'}>Résumé ↗</a>
function Motion({name}:{name:string}){
 const ref=useRef<HTMLVideoElement>(null)
 useEffect(()=>{
  const v=ref.current!
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  function draw(){
   if(reduced.matches){v.pause();return}
   const r=v.getBoundingClientRect()
   if(name==='walk'){
    if(v.readyState<1||r.top>innerHeight||r.bottom<0)return
    const progress=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.8+r.height*.25)))
    const t=progress*(v.duration-.06)
    if(Math.abs(v.currentTime-t)>.028)v.currentTime=t
   }else if(r.bottom>0&&r.top<innerHeight){if(v.paused)v.play().catch(()=>{})}else v.pause()
  }
  let clip=''
  const cancel=new AbortController()
  if(name==='walk'&&!reduced.matches){
   fetch(base+'video/walk.mp4',{signal:cancel.signal}).then(r=>r.blob()).then(blob=>{
    if(cancel.signal.aborted)return
    clip=URL.createObjectURL(blob);v.src=clip
   }).catch(()=>{})
  }
  v.addEventListener('loadedmetadata',draw);window.addEventListener('scroll',draw,{passive:true});reduced.addEventListener('change',draw);draw()
  return ()=>{cancel.abort();if(clip)URL.revokeObjectURL(clip);window.removeEventListener('scroll',draw);v.removeEventListener('loadedmetadata',draw);reduced.removeEventListener('change',draw)}
 },[name])
 return <video ref={ref} muted loop={name!=='walk'} playsInline preload={name==='desk'?'auto':'metadata'} aria-hidden="true" poster={base+'video/'+name+'.webp'} src={name==='walk'?undefined:base+'video/'+name+'.mp4'}/>
}
function Evidence(){
 const [latest,update]=useState('')
 useEffect(()=>{const c=new AbortController();fetch('https://api.github.com/repos/yogesh-codess/ecommerce-funnel-rfm-analysis/commits?per_page=1',{signal:c.signal}).then(r=>r.ok?r.json():[]).then(a=>{const m=a[0]?.commit?.message;if(m)update(m.split('\n')[0].slice(0,110))}).catch(()=>{});return ()=>c.abort()},[])
 return <section className="studio evidence"><div className="tag">E-COMMERCE CASE STUDY</div><h2>How I <em>analyze data.</em></h2><div className="stats">{[['01','Data preparation'],['02','Funnel analysis'],['03','Retention analysis'],['04','RFM segmentation']].map(([n,label])=><article key={n}><span>{label}</span><strong>{n}</strong></article>)}</div><p>Explore the SQL, Python and dashboard work in the project repository.</p><a className="repo" href={repo+'/commits/main/'} target="_blank" rel="noreferrer">{latest?'Latest GitHub commit · '+latest:'View project commit history'} ↗</a></section>
}
export default function Portfolio(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [menu,setMenu]=useState(false)
 useEffect(()=>{
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
 document.querySelectorAll('.studio,.work-box,.profile-grid article').forEach(e=>io.observe(e))
 return ()=>io.disconnect()
 },[])
 return <div className="portfolio">
 <nav className="topbar" aria-label="Main navigation"><a href="#home" className="brand" onClick={()=>setMenu(false)}><span className="monogram">YA</span><span>YOGESH ANDHARE</span></a><button className="nav-toggle" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close ×':'Menu ☰'}</button><div className={'nav-links'+(menu?' open':'')}><a href="#work" onClick={()=>setMenu(false)}>Projects</a><a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#lab" onClick={()=>setMenu(false)}>Data Lab</a><a href="#certifications" onClick={()=>setMenu(false)}>Credentials</a><a href="#contact" onClick={()=>setMenu(false)}>Contact</a><button onClick={()=>{setMenu(false);dialog.current?.showModal()}}>Recruiter view ↗</button></div></nav>
 <main id="home">
 <section className="studio hero">
 <div className="hero-copy"><div className="hero-location"><span/> Pune, India · Data analytics &amp; science</div><h1>Yogesh<br/>Andhare<span>.</span></h1><h2>From raw data<br/>to <em>clear decisions.</em></h2><p>I build SQL-driven analyses, interactive dashboards and machine learning models to turn complex data into useful insights.</p><div className="actions"><a className="pill lilac" href="#work">Explore my projects <span>↗</span></a>{cv}</div><div className="hero-tools"><span>SQL</span><span>Python</span><span>Power BI</span><span>Tableau</span></div></div>
 <div className="hero-visual"><div className="visual-label"><span>THE DATA WORKSPACE</span><span className="visual-status">●</span></div><a className="desk" href="#lab" aria-label="Explore interactive Data Lab"><Motion name="desk"/></a><div className="visual-footer"><div><strong>Explore data in action</strong><small>Interactive analysis &amp; model evaluation</small></div><a href="#lab" aria-label="Open Data Lab">↗</a></div></div>
 </section>
 <div className="proof-strip"><div><strong>10,000+</strong><span>Records analyzed during internship</span></div><div><strong>{config.projects.length}</strong><span>Featured data projects</span></div><div><strong>6 months</strong><span>Offline analytics training</span></div></div>
 <Work/>
 <section className="studio story" id="about"><div><div className="tag">ABOUT &amp; EXPERIENCE</div><h2>Curiosity meets <em>analysis.</em></h2><p>{config.about.description}</p><div className="experience-summary"><div className="tag">FEB – MAR 2026</div><h3>Data Science Intern</h3><strong>Cognifyz Technologies</strong><p>{config.experiences[0].description}</p><a href={base+'certificates/cognifyz-internship-completion.pdf'} target="_blank" rel="noreferrer">View internship completion letter ↗</a></div></div><div className="story-visual"><Motion name="walk"/></div></section>
 <Lab/><Evidence/><Tech/><Profile/>
 <section className="studio story end" id="contact"><div><div className="tag">CONTACT · PUNE</div><h2>Let’s talk <em>data.</em></h2><a href={'mailto:'+mail}>{mail}</a><p><a href={'tel:'+config.contact.phone.replace(/\s/g,'')}>{config.contact.phone}</a></p><div className="actions">{cv}<a className="pill" href={config.contact.github}>GitHub ↗</a><a className="pill" href={config.contact.linkedin}>LinkedIn ↗</a></div></div><Motion name="robot"/></section>
 <footer className="portfolio-footer"><span>© {new Date().getFullYear()} Yogesh Andhare</span><a href="#home">Back to top ↑</a></footer></main>
 <dialog className="brief" ref={dialog} aria-label="Recruiter mode"><button className="exit" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button><div className="tag">RECRUITER MODE</div><h2>Yogesh Andhare</h2><p>Data analytics &amp; machine learning · Pune or remote</p>
 <h3>Cognifyz · Feb – Mar 2026</h3><p>{config.experiences[0].description}</p>
 <h3>E-commerce funnel, retention &amp; RFM analysis</h3><p>SQL, Python and Power BI for customer analytics.</p>
 <p>B.Sc. Computer Science · 7.03/10</p>
 <div className="actions"><a className="pill lilac" href={base+'resume.pdf'} onClick={()=>dialog.current?.close()}>View résumé ↗</a><a className="pill" href={repo}>Project ↗</a><a className="pill" href={'mailto:'+mail}>Email</a></div></dialog>
 </div>
}
