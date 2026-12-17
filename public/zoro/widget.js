(()=>{
const facts=[["Profile", "Résumé · p. 1", "profile|about|background|summary|yogesh", "B.Sc. Computer Science graduate with hands-on experience in Python, SQL, Power BI, Tableau and machine learning. I turn raw data into actionable insights through data cleaning, exploratory analysis, dashboards and predictive modeling. Seeking entry-level data science and analytics opportunities."], ["Experience", "Résumé · p. 1", "experience|internship|cognifyz|work", "Cognifyz Technologies (Feb 2026 – Mar 2026): Analyzed 10,000+ records using SQL joins and CTEs, developed Tableau and Power BI dashboards for KPI tracking, and automated data cleaning and ETL workflows using Pandas."], ["Skills", "Résumé · p. 1", "skills|tools|python|sql|tableau|power bi|machine learning", "Python, SQL, Power BI, Tableau, Excel, Pandas, NumPy, scikit-learn, Matplotlib, Seaborn, Git, Jupyter and Streamlit."], ["Projects", "Résumé · p. 1", "projects|portfolio", "Six featured projects: e-commerce funnel and retention, telecom churn, Superstore Power BI, Zomato Restaurant Analytics, Book Recommendation, and Cloud Computing Server Failure-Risk Classification."], ["E-commerce", "Project on GitHub", "e-commerce|ecommerce|funnel|rfm|retention|featured project", "Generated sample data: 6,000 viewers, 2,435 cart users, 1,360 checkout users, 924 purchasers (15.4% of viewers). SQL, cohort retention and RFM. Open the actual dashboard in the portfolio."], ["Churn", "Project on GitHub", "churn|customer churn", "On the IBM Telco sample, logistic regression achieved ROC-AUC 0.8413, recall 78.34%, F1 0.6136 and accuracy 73.81% on 1,409 holdout records. Six tests passed. Educational sample, not production deployed."], ["Power BI", "Project on GitHub", "superstore|dashboard|dax", "Superstore uses DAX and regional slicers for sales and profit analysis; regional sales and profitability trends are documented in the Superstore repository."], ["Book recommendation", "Project on GitHub", "book|recommendation|svd", "TruncatedSVD collaborative filtering with Streamlit and reproducible training instructions."], ["Zomato", "Résumé · p. 1", "zomato|restaurant|cuisine", "SQL, Python and Tableau analysis of restaurant ratings, prices and cuisine patterns across 10,000+ records. No verified public source link."], ["Cloud risk classification", "Project on GitHub", "cloud|server|failure|infrastructure", "25,000 records and eight server metrics. The upgraded M.Sc. group project uses a node-isolated holdout: logistic regression achieved 99.46% accuracy and 99.18% macro F1. Eight local tests passed, with a FastAPI service, dashboard and public code. Labels are risk categories, not verified future failures."], ["Education", "Résumé · p. 1", "education|college|degree|cgpa|graduation|school", "B.Sc. Computer Science, Prof. Ramkrishna More College, Akurdi (2022–2025), CGPA 7.03/10. HSC 79.50%; SSC 79.60%."], ["Training", "Résumé · p. 1", "training|certificate|certifications|qspiders", "Six-month offline Data Analyst Program at QSpiders and upGrad Advanced SQL course completion."], ["Contact", "Résumé · p. 1", "email|contact|phone|linkedin|github|location", "Email: yogeshandhare51@gmail.com. LinkedIn: linkedin.com/in/yogeshandhare12. GitHub: github.com/yogesh-codess. Seeking roles in Pune or remote."]]
const rootURL=new URL('.',document.currentScript.src||location.href)
const media=window.zFiles||{}, pdf=media.pdf||new URL('../resume.pdf?v=4d6de30',rootURL).href
const host=document.createElement('div');host.id='zoro-qa';document.body.append(host)
const sh=host.attachShadow({mode:'open'})
const orb='<svg width="46" height="46" viewBox="0 0 54 54" aria-hidden="true"><defs><linearGradient id="t" x2="1" y2="1"><stop stop-color="#22D3EE"/><stop offset=".55" stop-color="#8B5CF6"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs><g fill="none" stroke="url(#t)" stroke-width="1.5"><ellipse rx="25" ry="16" transform="translate(27 27) rotate(-42)"/><ellipse rx="25" ry="16" transform="translate(27 27) rotate(42)"/><circle r="19" cx="27" cy="27"/></g><path d="M19 18h18L24 33h12v4H17v-3l13-12H19z" fill="url(#t)"/></svg>'
sh.innerHTML=`<style>
:host{all:initial;position:fixed;right:24px;bottom:max(27px,env(safe-area-inset-bottom));z-index:2147483646;color:#F8FAFC;font:15px/1.45 DejaVu Sans,sans-serif;color-scheme:dark}
*{box-sizing:border-box;cursor:auto;user-select:text} [hidden]{display:none!important}
button,a,input{font:inherit;color:inherit}button,a{cursor:pointer;text-decoration:none;border:1px solid #2A2642;background:#161426;border-radius:13px;padding:9px 13px;white-space:nowrap}button:hover,a:hover{background:#2A2642}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
button *{cursor:pointer}#launch{display:flex;align-items:center;gap:7px;border:1px solid #8B5CF6;background:linear-gradient(120deg,#161426,#0B0A14);box-shadow:0 0 26px #8B5CF642,0 7px 28px #0009;padding:5px 19px 5px 6px;font-size:15px;font-weight:700;border-radius:40px}
#launch:hover{transform:translateY(-3px)}#launch svg{animation:pulse 3s infinite alternate}
@keyframes pulse{to{filter:drop-shadow(0 0 5px #8B5CF6)}}
#chat{display:flex;flex-direction:column;position:fixed;right:24px;bottom:25px;width:min(425px,96vw);height:min(595px,90dvh);border-radius:24px;background:linear-gradient(145deg,#161426,#0B0A14 45%);border:1px solid #2A2642;box-shadow:0 20px 80px #0009;overflow:hidden}
header,footer,form,nav{display:flex;align-items:center;gap:9px}header{padding:16px 17px;border-bottom:1px solid #2A2642}header b{font-size:19px;letter-spacing:2px}small{font-size:12px;color:#A1A1AA}.status{color:#22D3EE;display:block}.sp{flex:1}.x{padding:5px 11px;border:0;background:none;font-size:22px}
#log{overflow:auto;flex:1;overscroll-behavior:contain;padding:17px 18px 4px;scrollbar-width:thin}
.msg{padding:13px 15px;background:#161426;border:1px solid #2A2642;border-radius:4px 16px 16px;margin:0 15px 14px 0;overflow-wrap:anywhere;white-space:pre-line;line-height:1.48}
.me{margin:0 0 14px 32px;background:#8B5CF6;color:#0B0A14;border-radius:16px 4px 16px 16px}
.src{display:block;margin-top:9px;background:none;border:none;color:#22D3EE;padding:0;text-align:left;font-size:12px}
nav{padding:6px 14px;gap:6px;flex-wrap:wrap}nav button{font-size:12px;background:transparent;color:#F8FAFC;padding:6px 10px;border-radius:18px}
form{padding:8px 13px 3px}input{border:1px solid #2A2642;background:#0B0A14;min-width:0;flex:1;padding:13px;border-radius:13px;font-size:16px;cursor:text}#send,.action{background:#8B5CF6;color:#0B0A14;border:none;font-weight:bold}#send:hover,.action:hover{background:#A78BFA}#send{font-size:21px;padding:8px 15px}
#mic{display:grid;place-items:center;padding:12px}#mic[aria-pressed=true]{background:#8B5CF6}
footer{padding:8px 16px 15px}footer button,footer a{background:none;padding:3px;border:none;color:#A1A1AA;font-size:13px}
#hint{padding:4px 16px 0;color:#22D3EE;font-size:12px}
dialog{padding:0;color:white;width:min(970px,96vw);height:94dvh;overflow:hidden;border:1px solid #2A2642;border-radius:18px;background:#161426}
dialog::backdrop{background:#0B0A14D6;backdrop-filter:blur(8px)}dialog[open]{display:flex;flex-direction:column}
#paper{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px;scrollbar-width:thin}#paper img{display:block;width:100%;max-width:805px;margin:0 auto 16px;background:white}
dialog header{background:#161426;font-size:14px;flex-wrap:wrap;padding:10px 14px}dialog header b{font-size:15px;letter-spacing:0}
@media(max-width:600px){:host{right:12px;bottom:18px}#chat{right:2vw;bottom:1dvh;height:94dvh}#launch{padding:4px 11px 4px 3px;font-size:13px}#launch svg{width:37px;height:37px}dialog header b,dialog header small{display:none}#paper{padding:4px}dialog header{padding:8px;gap:5px}dialog header a{font-size:13px;padding:8px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<button id="launch" aria-label="Ask ZORO" aria-expanded="false">${orb}Ask ZORO</button>
<section id="chat" aria-label="ZORO résumé assistant" hidden data-lenis-prevent>
<header>${orb}<div><b>ZORO</b><small class="status">Yogesh’s portfolio assistant</small></div><span class="sp"></span><button class="x" id="close" aria-label="Close chat">×</button></header>
<div id="log" role="log" aria-live="polite"></div>
<nav><button>E-commerce</button><button>Experience</button><button>Projects</button><button>Education</button></nav>
<form><input aria-label="Ask about Yogesh" placeholder="Ask about Yogesh…" maxlength="400" required autocomplete="off"><button id="mic" type="button" aria-label="Dictate a question" title="Dictate a question" aria-pressed="false"><svg width="19" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v4M8 23h8"/></svg></button><button id="send" aria-label="Send">↑</button></form>
<div id="hint"></div><footer><button id="cv">Résumé ↗</button><span class="sp"></span><a href="mailto:yogeshandhare51@gmail.com">Email</a><button id="clear">Reset</button></footer>
</section>
<dialog aria-label="Yogesh Andhare résumé" data-lenis-prevent><header><b>Résumé</b><small>PDF · 1 page</small><span class="sp"></span><a id="openPDF" target="_blank" rel="noopener">Open PDF ↗</a><a id="savePDF" download="Yogesh_Andhare_Resume.pdf" class="action">Download ↓</a><button class="x" id="dismiss" aria-label="Close résumé">×</button></header><div id="paper" tabindex="0"></div></dialog>`
const $=s=>sh.querySelector(s),box=$('#chat'),launch=$('#launch'),log=$('#log'),input=$('input'),dlg=$('dialog'),paper=$('#paper'),hint=$('#hint')
$('#openPDF').href=$('#savePDF').href=pdf
function pause(){document.querySelector('video[data-demo]')?.pause()}
function resume(n=1){
 pause()
 if(!paper.childElementCount)for(let i=0;i<1;i++){let img=document.createElement('img');img.alt='Résumé page '+(i+1);img.src=media['p'+i]||new URL('page'+i+'.png?v=4d6de30',rootURL).href;paper.append(img)}
 if(!dlg.open)dlg.showModal()
 const scroll=()=>paper.scrollTop=n===2?paper.lastChild.offsetTop-paper.offsetTop:0
 paper.firstChild.onload=scroll;requestAnimationFrame(scroll)
}
$('#dismiss').onclick=()=>dlg.close();$('#cv').onclick=()=>resume()
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[href$="resume.pdf"],[data-open-cv]')
 if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();e.stopPropagation();a.closest('dialog')?.close();resume()}
},true)
function say(s,user=false,ref=''){
 const p=document.createElement('div');p.className='msg'+(user?' me':'');p.textContent=s
 if(ref==='Project on GitHub'){
  const a=document.createElement('a');a.className='src';a.textContent=ref+' ↗';a.href=last===5?'https://github.com/yogesh-codess/Customer-Churn-Analysis-Prediction':'https://github.com/yogesh-codess/ecommerce-funnel-rfm-analysis#readme';a.target='_blank';a.rel='noopener noreferrer';p.append(a)
 }else if(ref){let b=document.createElement('button');b.textContent=ref+'  ↗';b.className='src';b.onclick=()=>resume(ref.endsWith('p. 2')?2:1);p.append(b)}
 log.append(p);log.scrollTop=log.scrollHeight;return p
}
let last=-1,epoch=0,recognition,ready
function reset(){epoch++;last=-1;log.replaceChildren();input.value='';hint.textContent='';say('Hi, I’m ZORO. Ask me about the e-commerce project, Yogesh’s internships or his education. I’ll link to the project or résumé.')}
reset()
function init(){return Promise.resolve(true)}
function openChat(){pause();host.classList.add('chat-open');box.hidden=false;launch.hidden=true;launch.setAttribute('aria-expanded','true');init();input.focus({preventScroll:true})}
launch.onclick=openChat
$('#close').onclick=()=>{recognition?.abort();host.classList.remove('chat-open');box.hidden=true;launch.hidden=false;launch.setAttribute('aria-expanded','false');launch.focus()}
$('#clear').onclick=reset
sh.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open&&!box.hidden)$('#close').click()})
function clean(q){return q.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
async function match(q){const text=clean(q),words=' '+text+' ';if(/^(hi|hello|hey|thanks)$/.test(text))return ['Ask me about Yogesh’s experience, projects, education or skills.'];if(/\b(resume|cv)\b/.test(text)){resume();return ['The résumé is available to view or download.'];}if(/^(more|tell me more|details)$/.test(text)&&last>=0)return [facts[last][3],facts[last][1]];const scores=facts.map(f=>Math.max(0,...f[2].split('|').map(k=>words.includes(' '+clean(k)+' ')?clean(k).split(' ').length:0)));const i=scores.indexOf(Math.max(...scores));if(!scores[i])return ['I couldn’t confirm that from the portfolio or résumé. Please email Yogesh directly.'];last=i;return [facts[i][3],facts[i][1]];}
async function send(q){
 q=q.trim();if(!q||$('#send').disabled)return
 input.value='';hint.textContent='';say(q,true);const wait=say('Checking sources…'),turn=epoch;$('#send').disabled=true
 try{const [answer,ref]=await match(q);if(turn===epoch){wait.remove();say(answer,false,ref)}}catch{wait.textContent='Please open the résumé or email Yogesh.'}
 finally{$('#send').disabled=false}
}
$('form').onsubmit=e=>{e.preventDefault();send(input.value)}
sh.querySelectorAll('nav button').forEach(b=>b.onclick=()=>send(b.textContent))
$('#mic').onclick=()=>{
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!Rec){hint.textContent='Voice input is unavailable here. Type a question instead.';return}
 if(recognition){recognition.stop();return}
 if(!confirm('Use browser dictation? Your browser may send speech to its voice service. Review the text before sending.'))return
 try{
 let r=recognition=new Rec();r.lang='en-IN';r.onresult=e=>{input.value=e.results[0][0].transcript;hint.textContent='Review your question and press send.';input.focus()}
 r.onerror=()=>hint.textContent='Could not hear you. Type a question or check microphone access.'
 r.onend=()=>{recognition=null;$('#mic').setAttribute('aria-pressed','false')}
 r.start();$('#mic').setAttribute('aria-pressed','true');hint.textContent='Listening…'
 }catch{recognition=null;hint.textContent='Microphone unavailable. Please type instead.'}
}
window.addEventListener('zoro:project',()=>{openChat();send('Tell me about the e-commerce project')})
window.ZoroPortfolio={open:openChat,resume}

})();