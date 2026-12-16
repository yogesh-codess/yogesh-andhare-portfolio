import { useState } from "react";
import { config } from "../config";
import "./styles/ProfileDetails.css";
const categories = ["All", "Data & Analytics", "Machine Learning"];
export default function ProfileDetails(){
 const [category,setCategory]=useState("All");
 const [expanded,setExpanded]=useState<string[]>([]);
 const certificates=config.certifications.filter(c=>category==="All"||c.category===category);
 return <section className="profile-details section-container" id="education">
 <h2>My <span>Education</span></h2><div className="profile-grid">{config.education.map(e=><article key={e.title}><small>{e.period}</small><h3>{e.title}</h3><p>{e.school}</p><strong>{e.score}</strong></article>)}</div>
 <h2>Technical <span>Skillset</span></h2><div className="profile-grid">{Object.entries(config.skillGroups).map(([name,tools])=><article key={name}><h3>{name}</h3><div className="profile-tags">{tools.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
 <h2 id="certifications">Training &amp; <span>Certifications</span></h2><p className="certification-intro">Training listed on my résumé. Original certificate files are not yet published.</p>
 <div className="certificate-filters" role="group" aria-label="Filter training">{categories.map(c=><button key={c} type="button" className={category===c?"certificate-filter active":"certificate-filter"} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><p className="certificate-count">Showing {certificates.length} of {config.certifications.length} credentials</p>
 <div className="certificate-grid">{certificates.map(c=><article className="certificate-card" key={c.title}><div className="certificate-body"><div className="certificate-meta"><span>{c.issuer||c.category}</span></div><h3>{c.title}</h3><p>{c.detail}</p><p>{c.description}</p><button type="button" className="certificate-details-toggle" aria-expanded={expanded.includes(c.title)} onClick={()=>setExpanded(prev=>prev.includes(c.title)?prev.filter(t=>t!==c.title):[...prev,c.title])}>{expanded.includes(c.title)?"Hide skills −":"Explore skills +"}</button>{expanded.includes(c.title)&&<div className="profile-tags">{c.tags.map(t=><span key={t}>{t}</span>)}</div>}</div></article>)}</div>
 <h2 className="experience-record-heading">Professional <span>Experience</span></h2>{config.experiences.map(e=><article key={e.company} className="experience-record" style={{marginBottom:24}}><div className="experience-record-label">PERSONAL PORTFOLIO RECORD · NOT AN OFFICIAL CERTIFICATE</div><div className="experience-record-company">{e.company}</div><h3>{config.developer.fullName}</h3><p className="experience-record-role">{e.position}</p><p className="experience-record-dates">{e.period}</p><div className="experience-record-skills">{e.technologies.map(t=><span key={t}>{t}</span>)}</div><p className="experience-record-description">{e.description}</p></article>)}
 </section>
}
