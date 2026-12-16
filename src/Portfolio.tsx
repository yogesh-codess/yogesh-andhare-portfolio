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
 return <section className="studio evidence"><div className="tag">FEATURED PROJECT / E-COMMERCE</div><h2>Analytics <em>workflow.</em></h2><div className="stats">{[['01','Data preparation'],['02','Funnel analysis'],['03','Retention analysis'],['04','RFM segmentation']].map(([n,label])=><article key={n}><span>{label}</span><strong>{n}</strong></article>)}</div><p>Explore the SQL, Python and dashboard work in the project repository.</p><a className="repo" href={repo+'/commits/main/'} target="_blank" rel="noreferrer">{latest?'Latest GitHub commit · '+latest:'View project commit history'} ↗</a></section>
}
export default function Portfolio(){
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
 document.querySelectorAll('.studio,.work-box,.profile-grid article').forEach(e=>io.observe(e))
 return ()=>io.disconnect()
 },[])
 return <div className="portfolio">
 <nav className="topbar"><a href="#home" className="brand">YA <span>YOGESH ANDHARE</span></a>
 <button onClick={()=>dialog.current?.showModal()}>Recruiter mode</button>
 <a href="#lab">Data Lab</a><a href="#work">Work</a><a href="#education">Profile</a><a href="#contact">Contact</a></nav>
 <main id="home">
 <section className="studio hero">
 <div><div className="tag">HELLO, I’M</div><h1>Yogesh <br/>Andhare</h1><p>Pune, Maharashtra, India</p></div>
 <a className="desk" href="#lab" aria-label="Enter the data lab"><Motion name="desk"/><span>Explore data ↓</span></a>
 <div><div className="tag">DATA SCIENCE &amp; AI</div><h2>Data <br/>Analyst</h2><div className="actions"><a className="pill lilac" href="#work">Explore work ↓</a>{cv}</div></div>
 </section>
 <section className="studio story" id="about"><div><div className="tag">01 / EXPERIENCE</div><h2>Working with <em>data.</em></h2><h3>Data Science Intern · Cognifyz Technologies</h3>
 <p>{config.about.description}</p><p>February – March 2026</p><p>{config.experiences[0].description}</p>
 <p>{config.experiences[1].company} · {config.experiences[1].period}. {config.experiences[1].description}</p></div><Motion name="walk"/></section>
 <Lab/><Work/><Evidence/><Tech/><Profile/>
 <section className="studio story end" id="contact"><div><div className="tag">CONTACT / PUNE</div><h2>Get in <em>touch.</em></h2><a href={'mailto:'+mail}>{mail}</a><p><a href={'tel:'+config.contact.phone.replace(/\s/g,'')}>{config.contact.phone}</a></p><div className="actions">{cv}<a className="pill" href={config.contact.github}>GitHub ↗</a><a className="pill" href={config.contact.linkedin}>LinkedIn ↗</a></div></div><Motion name="robot"/></section>
 </main>
 <dialog className="brief" ref={dialog} aria-label="Recruiter mode"><button className="exit" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button><div className="tag">RECRUITER MODE</div><h2>Yogesh Andhare</h2><p>Data analytics &amp; machine learning · Pune or remote</p>
 <h3>Cognifyz · Feb – Mar 2026</h3><p>{config.experiences[0].description}</p>
 <h3>E-commerce funnel, retention &amp; RFM analysis</h3><p>SQL, Python and Power BI for customer analytics.</p>
 <p>B.Sc. Computer Science · 7.03/10</p>
 <div className="actions"><a className="pill lilac" href={base+'resume.pdf'} onClick={()=>dialog.current?.close()}>View résumé ↗</a><a className="pill" href={repo}>Project ↗</a><a className="pill" href={'mailto:'+mail}>Email</a></div></dialog>
 </div>
}
