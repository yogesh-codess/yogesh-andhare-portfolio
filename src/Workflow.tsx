import { useState } from 'react'
const phases=[
 {name:"Question",heading:"Where are shoppers dropping off?",text:"Start with a business question instead of a chart. In my e-commerce project, I tracked the journey from product discovery to purchase using generated sample data."},
 {name:"SQL",heading:"Extract the right population.",text:"Count distinct users at each stage. Grouping event names prevents repeat events from inflating a stage’s reach."},
 {name:"Analysis",heading:"Measure the bottleneck.",text:"The project counts 6,000 product viewers and 2,435 cart users. That means 59.4% of viewers do not reach the cart stage in this sample."},
 {name:"Reporting",heading:"Translate results into action.",text:"Show conversion, explain the largest loss and recommend investigating product-page friction. A dashboard communicates the finding without claiming a cause."}
] as const
const numbers=[["Product view",6000],["Add to cart",2435],["Checkout",1360],["Purchase",924]] as const
export default function Workflow(){
 const [phase,setPhase]=useState(0)
 const item=phases[phase]
 return <section className="studio workflow" id="workflow"><div className="tag">ANALYTICS IN PRACTICE</div><h2>Behind the <em>Data.</em></h2><p>Walk through a real project workflow, from the business question to the final finding.</p><div className="workflow-layout">
 <div className="workflow-preview"><div className="workflow-head"><span className="workflow-indicator"/> E-COMMERCE · SAMPLE DATA <span className="workflow-step">{phase+1} / {phases.length}</span></div>
 {phase===0?<div className="workflow-question"><div className="workflow-orbit" aria-hidden="true"><span>?</span></div><h3>Where is the largest loss?</h3><div className="workflow-path">{numbers.map(([label],i)=><div key={label}><span>{i+1}</span>{label}</div>)}</div></div>:phase===1?<div className="workflow-code"><div>SQL · SQLite</div><pre>{'SELECT event_name,\n       COUNT(DISTINCT user_id)\n         AS users_reached\nFROM events\nWHERE event_name IN (\n  \'product_view\', \'add_to_cart\',\n  \'begin_checkout\', \'purchase\'\n)\nGROUP BY event_name\nORDER BY users_reached DESC;'}</pre><a href="https://github.com/yogesh-codess/ecommerce-funnel-rfm-analysis/blob/main/sql/analysis.sql" target="_blank" rel="noreferrer">View original SQL ↗</a></div>:phase===2?<div className="workflow-bars">{numbers.map(([label,n])=><div key={label}><span>{label}<strong>{n.toLocaleString()}</strong></span><div className="workflow-track"><i style={{width:(n/60)+'%'}}/></div></div>)}</div>:<div className="workflow-result"><div><span>View-to-purchase rate</span><strong>15.4%</strong></div><div><span>Largest loss: view → cart</span><strong>3,565</strong></div><p>Next step: investigate why product viewers don't add items to the cart.</p><a className="pill" href="#evidence">Explore project results ↗</a></div>}
 </div>
 <div className="workflow-copy"><div className="workflow-tabs" role="group" aria-label="Analysis workflow steps">{phases.map((stage,i)=><button key={stage.name} aria-pressed={i===phase} onClick={()=>setPhase(i)}>{stage.name}</button>)}</div><div aria-live="polite"><h3>{item.heading}</h3><p>{item.text}</p></div><div className="workflow-controls"><button disabled={phase===0} onClick={()=>setPhase(p=>p-1)}>← Back</button><button className="workflow-next" onClick={()=>setPhase(p=>(p+1)%phases.length)}>{phase===phases.length-1?'Restart walkthrough ↺':'Next: '+phases[phase+1].name+' →'}</button></div></div>
 </div><div className="actions"><a className="pill" href="#lab">Try the interactive Data Lab ↗</a></div></section>
}
