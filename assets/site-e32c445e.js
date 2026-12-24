/* iO Alpha site script: menu, bot eyes, forms and the Launch Bot guide.
   PREVIEW and KB are filled in by build.py. */
{
const PREVIEW=false, KB=[{"q": "Can I get your brochure?", "k": ["brochure", "cybersecurity brochure", "cyber security brochure", "security brochure", "pdf", "download", "catalog", "catalogue", "leaflet", "company profile"], "a": "Yes. We have a company brochure and a cybersecurity brochure. Both are PDFs you can download.", "l": [["Company brochure", "/about/#brochure"], ["Cybersecurity brochure", "/cybersecurity/#brochure"]], "n": ["Which service do I need?", "How do we start?", "Talk to a person"]}, {"q": "Which service do I need?", "k": ["which service", "right service", "help me choose", "where do i start", "starting point", "not sure", "recommend"], "a": "What sounds most like you?", "n": ["Too much manual work", "Our systems don’t talk to each other", "We need an app or software", "We need more people", "We want more customers"]}, {"q": "Too much manual work", "k": ["manual", "spreadsheet", "excel", "paper", "repetitive", "automate", "automation", "typing", "data entry"], "a": "We can automate it. AI prepares the work and your team approves it.", "l": [["See SAP AI", "/ai-agents/"], ["ERP systems", "/erp/"]], "n": ["What can AI agents do?", "How do we start?", "Talk to a person"]}, {"q": "Our systems don’t talk to each other", "k": ["integrat", "connect", "don t talk", "silo", "sync", "systems"], "a": "We can connect them, so everyone sees the same information.", "l": [["ERP systems", "/erp/"], ["Data analytics", "/services/#data-analytics"]], "n": ["How do we start?", "Which industries do you serve?", "Talk to a person"]}, {"q": "We need an app or software", "k": ["software", "app", "apps", "application", "website", "mobile", "ios", "android", "developer", "portal"], "a": "We design, build and test apps and business software.", "l": [["Software development", "/services/#software-development"], ["Mobile apps", "/services/#mobile-app-development"]], "n": ["How do we start?", "What does it cost?", "Talk to a person"]}, {"q": "We need more people", "k": ["people", "staff", "hire", "hiring", "recruit", "resource", "contractor", "consultant", "more team", "capacity"], "a": "Our specialists can join your team. You can also hire graduates from KOTA Factory.", "l": [["Ways to work with us", "/services/"], ["KOTA Factory", "/kota-factory/"], ["Tell us who you need", "/contact/"]], "n": ["What is KOTA Factory?", "I am looking for a job", "Talk to a person"]}, {"q": "We want more customers", "k": ["customers", "marketing", "sales", "leads", "seo", "growth", "advert", "brand", "crm"], "a": "We help you find the right customers and build a clear sales process.", "l": [["Digital marketing", "/services/#digital-marketing"], ["Sales and marketing", "/services/#sales-and-marketing"]], "n": ["How do we start?", "What does it cost?", "Talk to a person"]}, {"q": "What can AI agents do?", "k": ["ai", "agent", "agents", "artificial", "joule", "copilot", "chatgpt", "llm", "machine learning", "sap ai", "business ai"], "a": "They read, check and prepare work, such as invoices and orders. A person approves what matters.", "l": [["See SAP AI", "/ai-agents/"], ["Talk about a process", "/contact/"]], "n": ["Which agents does SAP have?", "Is AI safe for our data?", "Do I need SAP for AI?"]}, {"q": "Which agents does SAP have?", "k": ["sap agent", "sap agents", "joule agent", "joule agents", "which agents", "fiori", "dispute", "requisition"], "a": "SAP has agents for finance, purchasing, warehouse, maintenance and HR. We help you choose, set up and test them.", "l": [["See the agents", "/ai-agents/#agents"], ["Talk about a process", "/contact/"]], "n": ["Do I need SAP for AI?", "What does it cost?", "Talk to a person"]}, {"q": "Can you protect our systems?", "k": ["cyber", "cybersecurity", "cyber security", "security", "secure", "hack", "hacked", "hacker", "attack", "threat", "protect", "breach", "ransomware", "soc 2", "hipaa", "pci", "compliance", "audit", "cloud security"], "a": "Yes. We help you find and fix gaps in cloud settings, connected systems and AI agents.", "l": [["See cybersecurity", "/cybersecurity/"], ["Talk about your security", "/contact/"]], "n": ["What are kaveo, Vectasec and Aegis?", "Is AI safe for our data?", "What does it cost?", "Talk to a person"]}, {"q": "Is AI safe for our data?", "k": ["safe", "data safe", "ai safe", "privacy", "risk", "trust", "control", "confidential", "gdpr"], "a": "Each agent gets only the access it needs. Every step is recorded, and we test before going live.", "l": [["Common questions", "/ai-agents/"]], "n": ["What can AI agents do?", "How do we start?", "Talk to a person"]}, {"q": "Do I need SAP for AI?", "k": ["need sap", "without sap", "s 4hana", "s4hana", "sap license", "sap"], "a": "For SAP’s own AI tools, yes. If you use other systems, we can still help.", "l": [["SAP AI questions", "/ai-agents/"], ["ERP systems", "/erp/"]], "n": ["What can AI agents do?", "What does it cost?", "Talk to a person"]}, {"q": "How do we start?", "k": ["start", "begin", "process", "how do you work", "how does it work", "steps", "first step", "timeline", "how long"], "a": "With a short conversation. Tell us the problem, and we’ll suggest the next step.", "l": [["Start a conversation", "/contact/"]], "n": ["What does it cost?", "Which service do I need?", "Talk to a person"]}, {"q": "What does it cost?", "k": ["cost", "price", "pricing", "budget", "quote", "how much", "rate", "fee", "fees", "expensive"], "a": "It depends on the work. Tell the team what you need and they can prepare an estimate.", "l": [["Ask for an estimate", "/contact/"], ["Ways to work with us", "/services/"]], "n": ["How do we start?", "Talk to a person"]}, {"q": "What is KOTA Factory?", "k": ["kota", "training", "train", "student", "fresher", "internship", "intern", "college", "learn", "program", "batch", "placement", "certificate"], "a": "A ten-week program that prepares graduates for work in a real office team. Batch 01 is now loading.", "l": [["Explore KOTA Factory", "/kota-factory/"], ["Register interest", "/kota-factory/#register"]], "n": ["Which courses do you have?", "I am looking for a job", "Talk to a person"]}, {"q": "Which courses do you have?", "k": ["which courses", "course", "courses", "sap course", "python", "java", "full stack", "power bi", "cloud", "devops", "cyber"], "a": "SAP, data, AI, full stack, cloud, security and more.", "l": [["See all courses", "/kota-factory/#courses"], ["Register interest", "/kota-factory/#register"]], "n": ["What is KOTA Factory?", "Talk to a person"]}, {"q": "I am looking for a job", "k": ["job", "jobs", "career", "careers", "vacancy", "work for you", "apply", "resume", "cv", "looking for a job"], "a": "Send us your background. If you’re a new graduate, look at KOTA Factory first.", "l": [["Careers", "/careers/"], ["KOTA Factory", "/kota-factory/"]], "n": ["What is KOTA Factory?", "Talk to a person"]}, {"q": "What is iO Alpha?", "k": ["what is io", "io alpha", "who are you", "about", "company", "name mean", "meaning", "what do you do", "alpha"], "a": "We build ERP, software and AI, and supply the people to run them.", "l": [["About us", "/about/"], ["Company profile", "/profile/"]], "n": ["Which service do I need?", "What can AI agents do?", "Talk to a person"]}, {"q": "Which industries do you serve?", "k": ["industr", "sector", "healthcare", "hospital", "manufactur", "factory floor", "bank", "finance", "education", "school", "government", "energy", "retail", "logistics"], "a": "Ten, including healthcare, manufacturing, finance and retail.", "l": [["See industries", "/industries/"], ["Example problems", "/cases/"]], "n": ["Which service do I need?", "How do we start?", "Talk to a person"]}, {"q": "How much experience do you have?", "k": ["experience", "experienced", "how long", "years", "track record", "since when", "established"], "a": "We are backed by our partner Vibrant, Inc., which has 26 years in business and supplies skilled technology people.", "l": [["About us", "/about/"], ["Talk to us", "/contact/"]], "n": ["Who is your partner?", "What is iO Alpha?", "Talk to a person"]}, {"q": "What are kaveo, Vectasec and Aegis?", "k": ["kaveo", "vectasec", "aegis", "security tool", "security tools", "cspm", "mcp", "mcp gateway", "middleware"], "a": "They are security tools our engineers help develop. kaveo checks cloud settings, Vectasec checks the links between systems, and Aegis controls what AI agents can do.", "l": [["See the tools", "/cybersecurity/#tools"], ["Talk about your security", "/contact/"]], "n": ["Can you protect our systems?", "Who is your partner?", "Talk to a person"]}, {"q": "Who is your partner?", "k": ["partner", "partners", "partnership", "vibrant", "vibrant inc"], "a": "Our partner is Vibrant, Inc., in business since 2000. We work together on security tools, and Vibrant also supplies skilled people.", "l": [["See cybersecurity", "/cybersecurity/"], ["About us", "/about/"]], "n": ["Can you protect our systems?", "What is iO Alpha?", "Talk to a person"]}, {"q": "", "k": ["sap partner", "sap certified", "certified"], "a": "The team can answer that directly.", "l": [["Contact page", "/contact/"], ["See SAP AI", "/ai-agents/"]]}, {"q": "Can you support a system we already have?", "k": ["support", "maintain", "maintenance", "broken", "is broken", "not working", "fix", "existing system", "monitor", "bug", "legacy"], "a": "Yes. We review it first, then suggest a plan.", "l": [["Maintenance and support", "/services/#maintenance-and-support"]], "n": ["How do we start?", "What does it cost?", "Talk to a person"]}, {"q": "", "k": ["test", "testing", "qa", "quality"], "a": "We test your software so you can release with confidence.", "l": [["Quality assurance", "/services/#software-quality-assurance"]]}, {"q": "", "k": ["data", "analytics", "dashboard", "report", "reporting", "bi", "kpi"], "a": "We build dashboards with numbers your team can trust.", "l": [["Data analytics", "/services/#data-analytics"]]}, {"q": "", "k": ["pharma", "clinical", "life science", "drug", "gmp"], "a": "We build traceable systems for regulated work.", "l": [["Pharma services", "/services/#pharma-services"]]}, {"q": "", "k": ["civil", "construction", "drawing", "structural", "engineering design", "building"], "a": "We provide civil design, from first concept to detailed drawings.", "l": [["Civil design", "/services/#civil-design"]]}, {"q": "", "k": ["erp", "sap erp", "sap consulting", "sap implementation", "s 4hana implementation", "inventory", "stock", "warehouse", "procurement", "odoo", "oracle", "dynamics", "accounting"], "a": "We bring finance, stock, purchasing and reporting into one system.", "l": [["ERP systems", "/erp/"], ["See SAP AI", "/ai-agents/"]]}, {"q": "Which countries are you in?", "k": ["countr", "global", "worldwide", "international", "footprint", "india", "hong kong", "japan", "tokyo", "canada", "toronto", "uk", "united kingdom", "london", "england", "united states", "usa", "america", "overseas", "africa"], "a": "We are headquartered in the United States. Our global footprint also covers Canada, the United Kingdom, India, Japan and Hong Kong. Africa is coming next as our new office location.", "l": [["See the globe", "/about/#footprint"], ["Contact page", "/contact/"]], "n": ["Talk to a person", "Which service do I need?"]}, {"q": "Talk to a person", "k": ["person", "human", "founder", "ceo", "owner", "contact", "call", "phone", "email", "talk to", "speak", "meeting", "appointment", "address", "location", "where are you", "reach"], "a": "Call +1 929 694 9144 or email admin@ioalpha.io. We are in Florida, USA.", "l": [["Contact page", "/contact/"], ["Email the team", "MAIL"]], "n": ["How do we start?", "What does it cost?"]}, {"q": "", "k": ["are you ai", "are you real", "are you a bot", "robot", "launch bot", "real person"], "a": "I’m a guide with prepared answers, not a live AI.", "l": [["Talk to a person", "/contact/"]]}, {"q": "", "k": ["hi", "hello", "hey", "good morning", "good afternoon", "namaste"], "a": "Hello! How can we help?"}, {"q": "", "k": ["thanks", "thank you", "great", "bye", "ok thanks"], "a": "You’re welcome."}], MAIL='admin@ioalpha.io';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const link=h=>{ if(!PREVIEW||!h.startsWith('/'))return h; const [p,a]=h.slice(1).split('#'); return '#'+(a||p.replace(/\/$/,'')||'home'); };

/* menu */
const menu=$('#menu'),nav=$('.nav nav');
const setMenu=o=>{nav.classList.toggle('on',o);menu.setAttribute('aria-expanded',o)};
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('on')));
nav.addEventListener('click',()=>setMenu(false));

/* old links: /services?s=..., /industries?i=..., /cases?case=... */
{const q=new URLSearchParams(location.search),v=q.get('s')||q.get('case')||(q.get('i')&&'in-'+q.get('i'));
 const el=v&&document.getElementById(v); if(el){el.open=true;requestAnimationFrame(()=>el.scrollIntoView())}}

/* bots look at the pointer and blink */
const look=(x,y)=>{for(const b of $$('.bot')){const r=b.getBoundingClientRect();if(!r.width)continue;
 const dx=x-r.left-r.width/2,dy=y-r.top-r.height/2,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260);
 $('.eyes',b).style.transform=`translate(${(dx/d*k*20-14).toFixed(1)}px,${(dy/d*k*24+8).toFixed(1)}px)`;
 $('.pup',b).style.transform=`translate(${(dx/d*k*6).toFixed(1)}px,${(dy/d*k*8).toFixed(1)}px)`;}};
if(!still){
 let t=0;addEventListener('pointermove',e=>{const n=performance.now();if(n-t>40){t=n;look(e.clientX,e.clientY)}},{passive:true});
 setInterval(()=>{$$('.bot').forEach(b=>{b.classList.remove('blink');void b.getBoundingClientRect();b.classList.add('blink')})},4300);
}

/* Africa film: upright version on phones, 4K on large sharp screens; plays only while in view */
{const phone=matchMedia('(max-width:760px)').matches;
 const io=new IntersectionObserver(es=>{for(const {target:v,isIntersecting:on} of es){
  if(!on){if(!v.paused){v.pause();v.auto=true}continue}
  if(!v.src){const c=navigator.connection,slow=c&&(c.saveData||/2g|3g/.test(c.effectiveType));
   v.src=phone?v.dataset.filmPhone:v.clientWidth*devicePixelRatio>2000&&!slow?v.dataset.filmLarge:v.dataset.film;v.auto=!still}
  if(v.auto){v.auto=false;v.play().catch(()=>{})}}},{threshold:.35});
 for(const v of $$('video[data-film]')){if(phone)v.poster=v.dataset.posterPhone;io.observe(v)}}

/* a link to a folded item opens it */
const unfold=id=>{const d=id&&document.getElementById(id);if(d&&d.tagName==='DETAILS'){d.open=true;requestAnimationFrame(()=>d.scrollIntoView())}};
addEventListener('hashchange',()=>unfold(decodeURIComponent(location.hash.slice(1))));
unfold(decodeURIComponent(location.hash.slice(1)));

/* forms open the visitor's email app, already filled in */
const mail=(sub,lines)=>`mailto:${MAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
for(const f of $$('form.f'))f.addEventListener('submit',e=>{
 e.preventDefault();let bad=null;
 for(const i of $$('input,textarea',f)){const ok=!i.required||(i.value.trim()&&i.checkValidity());ok?i.removeAttribute('aria-invalid'):i.setAttribute('aria-invalid','true');if(!ok&&!bad)bad=i}
 const out=$('.out',f);out.hidden=false;out.className='out'+(bad?' err':'');
 if(bad){out.textContent='Please complete the highlighted fields. Check that the email address is valid.';bad.focus();return}
 const L=$$('input,textarea,select',f).filter(i=>i.type!=='radio'||i.checked).map(i=>`${i.dataset.l}: ${i.value.trim()||'-'}`);
 out.textContent=`Your email app should now show your message. Press Send there to deliver it. If nothing opened, write to ${MAIL}.`;
 location.href=mail(f.dataset.sub,L);
});

/* Launch Bot: a guide with prepared answers */
const lb=$('#lb'),pn=$('#pn'),log=$('#log'),ch=$('#pn .chips'),say=$('#say'),inp=$('#say input');
const START=['Which service do I need?','What can AI agents do?','Talk to a person'];
let hist=[];try{hist=JSON.parse(sessionStorage.getItem('io-chat'))||[]}catch{}
const save=()=>{try{sessionStorage.setItem('io-chat',JSON.stringify(hist.slice(-30)))}catch{}};
const chips=a=>{ch.replaceChildren(...a.map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>ask(t);return b}))};
const put=(who,text,links=[])=>{const d=document.createElement('div');d.className='m'+(who==='u'?' u':'');d.append(text);
 if(links.length){const g=document.createElement('div');g.className='go';for(const [t,h] of links){const a=document.createElement('a');a.textContent=t;
  a.href=h==='MAIL'?mail('Question from the website',['Hello iO Alpha,','',...hist.filter(m=>m[0]==='u').map(m=>'- '+m[1]),'','My name:','Best way to reach me:']):link(h);
  a.addEventListener('click',()=>{if(PREVIEW||innerWidth<700)if(h!=='MAIL')close()});g.append(a)}d.append(g)}
 log.append(d);log.scrollTop=who==='u'?log.scrollHeight:Math.max(0,d.offsetTop-log.offsetTop-70)};
const words=s=>' '+s.toLowerCase().replace(/[^a-z0-9+&]+/g,' ').trim()+' ';
const find=q=>{const w=words(q);let best=null,top=0;for(const k of KB){let s=0;if(words(k.q||'')===w)s=99;for(const t of k.k)if(w.includes(' '+t))s+=1+t.length/9;if(s>top){top=s;best=k}}return best};
const ask=q=>{q=q.trim();if(!q)return;const r=find(q)||{a:"I don't have an answer for that, but our team can help.",l:[['Email this question','MAIL'],['Contact page','/contact/']],n:START.slice(0,3)};
 hist.push(['u',q]);put('u',q);hist.push(['b',r.a,r.l||[]]);
 const show=()=>{put('b',r.a,r.l);chips(r.n||START)};still?show():setTimeout(show,320);save()};
let from=lb;
const open=()=>{from=document.activeElement&&document.activeElement!==document.body?document.activeElement:lb;pn.hidden=false;lb.hidden=true;lb.setAttribute('aria-expanded','true');
 if(!log.children.length){put('b',"Hi, I'm Launch Bot. What do you need?");hist.forEach(m=>put(...m));chips(START)}
 if(innerWidth>=700)inp.focus({preventScroll:true});else $('#shut').focus()};
const close=()=>{pn.hidden=true;lb.hidden=false;lb.setAttribute('aria-expanded','false');(from.isConnected&&from.offsetParent?from:lb).focus({preventScroll:true})};
lb.addEventListener('click',open);$('#shut').addEventListener('click',close);
pn.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
say.addEventListener('submit',e=>{e.preventDefault();ask(inp.value);inp.value=''});
for(const f of $$('form.ask'))f.addEventListener('submit',e=>{e.preventDefault();const i=$('input',f),v=i.value;open();ask(v);i.value=''});
for(const b of $$('[data-ask]'))b.addEventListener('click',()=>{open();ask(b.dataset.ask)});
for(const b of $$('[data-bot]'))b.addEventListener('click',open);

/* the small bot waits until the big one has scrolled away */
const seen=new IntersectionObserver(es=>{for(const x of es)x.target.vis=x.isIntersecting;lb.classList.toggle('off',$$('.hero .bot').some(b=>b.vis))},{threshold:.15});$$('.hero .bot').forEach(b=>seen.observe(b));

/* solutions: the drawing follows the card in view */
for(const g of $$('.sgrid')){const cards=$$('.sol',g),nodes=$$('.node',g),hub=$('.hub span',g),arc=$('.arc',g);let now=0,wait=false;
 const set=n=>{if(n===now)return;now=n;[cards,nodes].forEach(l=>l.forEach((x,i)=>x.classList.toggle('on',i===n)));hub.textContent=nodes[n].dataset.verb;arc.style.setProperty('--o',-n)};
 const check=()=>{wait=false;if(!g.offsetParent)return;let n=0;cards.forEach((c,i)=>{if(c.getBoundingClientRect().top<=104+i*26+180)n=i});set(n)};
 for(const e of['scroll','resize','hashchange'])addEventListener(e,()=>{if(!wait){wait=true;requestAnimationFrame(check)}},{passive:true});
 /* cards are sticky, so work out each one's own place from the list */
 nodes.forEach((b,i)=>b.addEventListener('click',()=>{let y=scrollY+g.querySelector('ol').getBoundingClientRect().top;for(let k=0;k<i;k++)y+=cards[k].offsetHeight+24;scrollTo({top:y-(104+i*26)+1,behavior:still?'auto':'smooth'})}))}

/* service cards: arrow buttons move the row, and switch off at each end */
for(const s of $$('.svc')){const rail=$('.rail',s),bs=$$('[data-go]',s);
 const ends=()=>{bs[0].disabled=rail.scrollLeft<8;bs[1].disabled=rail.scrollLeft>rail.scrollWidth-rail.clientWidth-8&&rail.clientWidth>0};
 bs.forEach(b=>b.addEventListener('click',()=>rail.scrollBy({left:b.dataset.go*Math.min(rail.clientWidth*.8,712),behavior:still?'auto':'smooth'})));
 rail.addEventListener('scroll',ends,{passive:true});ends()}

/* invoice example: one screen per step */
for(const d of $$('.demo')){const b=$$('button',d),v=$$('figure>div',d);b.forEach((x,i)=>x.addEventListener('click',()=>{b.forEach((y,k)=>y.setAttribute('aria-pressed',k===i));v.forEach((y,k)=>y.hidden=k!==i)}))}
/* footprint globe: satellite pictures (NASA Blue Marble, night lights, clouds, terrain) shaded in WebGL,
   with the countries joined by lines. The still picture stays if WebGL is missing. */
const VS='attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform vec2 c;uniform float px;uniform sampler2D day,night,info;const float R=.76,PI=3.14159265;
void main(){float r=length(v)/R;vec3 L=normalize(vec3(-.34,.36,.87)),air=vec3(.33,.6,1.);
 float halo=exp(-max(r-1.,0.)*30.)*smoothstep(-.9,.7,dot(normalize(v+1e-5),normalize(L.xy)))*.7*smoothstep(1.12,1.04,r);
 vec4 o=vec4(air*halo,halo);
 if(r<1.+px*2.){vec2 q=v/R;float z=sqrt(max(0.,1.-dot(q,q)));vec3 n=vec3(q,z);
  float s=sin(c.x),k=cos(c.x);vec3 m=vec3(n.x,n.y*k+n.z*s,n.z*k-n.y*s),l=vec3(L.x,L.y*k+L.z*s,L.z*k-L.y*s);
  float lat=asin(clamp(m.y,-1.,1.)),lr=atan(m.x,m.z);vec2 t=vec2((c.y+lr)/(2.*PI)+.5,.5-lat/PI);
  vec3 E=vec3(cos(lr),0.,-sin(lr)),N=cross(m,E);vec2 lt=vec2(dot(E,l),dot(N,l)),e=vec2(1./2048.,1./1024.);
  vec3 g=texture2D(info,t).rgb;float sea=smoothstep(.4,.7,g.b);
  vec2 dh=vec2(texture2D(info,t+vec2(e.x,0.)).g-texture2D(info,t-vec2(e.x,0.)).g,texture2D(info,t-vec2(0.,e.y)).g-texture2D(info,t+vec2(0.,e.y)).g);
  float d=dot(n,L),lit=smoothstep(-.14,.3,d),slope=(1.-sea)*clamp(-dot(dh,lt)*2.6,-.45,.45);
  vec3 a=texture2D(day,t).rgb;a=mix(a,pow(a,vec3(.86))*1.12,1.-sea*.5);
  float shade=texture2D(info,t+lt*vec2(.0035,-.007)).r;
  float sun=max(d,0.);vec3 col=a*(.62+.62*sun)*(1.+slope)*(1.-.42*shade);
  vec3 H=normalize(L+vec3(0.,0.,1.));float h=max(dot(n,H),0.);col+=sea*(1.-g.r)*(vec3(1.,.93,.8)*pow(h,90.)*.5+vec3(.5,.7,1.)*pow(h,14.)*.13);
  col=mix(col,vec3(.97,.98,1.)*(.55+.5*sun),smoothstep(.06,.85,g.r)*.88);
  col=col*lit+a*.03+pow(texture2D(night,t).rgb,vec3(1.3))*vec3(1.5,1.25,.9)*(1.-lit)*(1.-g.r*.7);
  float rim=pow(1.-z,2.6);col=mix(col,air*(.25+.85*sun+.15*lit),clamp(rim*.62*(.2+.8*lit),0.,1.));
  o=mix(o,vec4(col,1.),smoothstep(1.+px,1.-px,r));}
 gl_FragColor=o;}`;
const rad=Math.PI/180,ALL=[66,-6],SIZE=.76;
/* WebGL draws off the page and the result is copied to a plain canvas: Chrome could show a WebGL canvas cut off after scrolling */
const globe=box=>{const cv=document.createElement('canvas'),pen=cv.getContext('2d'),off=document.createElement('canvas'),gl=off.getContext('webgl',{alpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl||!pen)return;
 const btns=$$('[data-at]',box.closest('.foot')),pts=btns.map(b=>b.dataset.at.split(',').map(Number));
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const pa=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pa);gl.vertexAttribPointer(pa,2,gl.FLOAT,false,0,0);
 const un=n=>gl.getUniformLocation(pr,n),uc=un('c'),up=un('px');['day','night','info'].forEach((n,i)=>gl.uniform1i(un(n),i));
 const tex=(i,src)=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);ok()};m.onerror=no;m.src=src});
 const px=()=>Math.round(box.clientWidth*Math.min(devicePixelRatio||1,2));
 let at=[...ALL],raf=0,turn=0,pins=[],drawn='',alive=0,beat=0,shown=true,run=2.1,last=0;

 /* thin arcs from the US headquarters (first in the list) to every location, and onward from the UK and India.
    They rise with distance, and yellow and black dashes travel along them. */
 const ROUTES=[[0,2],[0,5],[2,3],[0,1],[0,3],[0,4],[3,4]];
 const vec=([a,o])=>[Math.cos(a*rad)*Math.sin(o*rad),Math.sin(a*rad),Math.cos(a*rad)*Math.cos(o*rad)];
 const lines=ROUTES.map(([m,n],i)=>{const a=vec(pts[m]),b=vec(pts[n]),w=Math.acos(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]),N=64;
  return{phase:i*.29%1,dur:3.4+i%5*.45,seg:Array.from({length:N+1},(_,k)=>{const t=k/N,x=Math.sin((1-t)*w)/Math.sin(w),y=Math.sin(t*w)/Math.sin(w),h=1+Math.sin(Math.PI*t)*(.05+w/Math.PI*.3);return a.map((q,j)=>(q*x+b[j]*y)*h)})}});
 const see=([x,y,z])=>{const o=at[1]*rad,c=at[0]*rad,X=x*Math.cos(o)-z*Math.sin(o),Z=x*Math.sin(o)+z*Math.cos(o),Y=y*Math.cos(c)-Z*Math.sin(c);return[X,Y,y*Math.sin(c)+Z*Math.cos(c)]};
 const draw=()=>{const w=box.clientWidth;if(!w)return;const s=px(),key=s+'|'+at;
  if(cv.width!==s){cv.width=cv.height=off.width=off.height=s;gl.viewport(0,0,s,s)}
  if(key!==drawn){drawn=key;gl.uniform2f(uc,at[0]*rad,at[1]*rad);gl.uniform1f(up,2/s/SIZE);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)}
  pen.clearRect(0,0,s,s);pen.drawImage(off,0,0);
  const u=s/w*Math.max(.8,w/600),g=s/2*SIZE;pen.lineCap=pen.lineJoin='round';
  const line=(a,b,wd,co,al)=>{pen.globalAlpha=al;pen.strokeStyle=co;pen.lineWidth=wd*u;pen.beginPath();pen.moveTo(a[0],a[1]);pen.lineTo(b[0],b[1]);pen.stroke()};
  const arcs=lines.map(l=>({...l,q:l.seg.map(see).map(([x,y,z])=>[s/2+x*g,s/2-y*g,z>0||x*x+y*y>1])}));
  for(const {q} of arcs){pen.beginPath();let on=false;for(const p of q){if(!p[2]){on=false;continue}on?pen.lineTo(p[0],p[1]):pen.moveTo(p[0],p[1]);on=true}
   pen.globalAlpha=.9;pen.strokeStyle='#c3c6cc';pen.lineWidth=1.5*u;pen.stroke()}
  for(const {q,phase,dur} of arcs){const c=(run/dur+phase)%1*1.35,n=q.length-1,from=Math.floor(Math.max(0,c-.35)*n),to=Math.floor(Math.min(1,c)*n);
   for(let k=from+1;k<=to;k++){const a=q[k-1],b=q[k],f=(k-from)/Math.max(1,to-from);if(!a[2]||!b[2])continue;line(a,b,2.4+2.8*f,'#0f1115',.35+.65*f);line(a,b,1.1+1.7*f,'#f5c518',.4+.6*f)}
   const e=q[to];if(c<1&&e[2]){for(const [rr,co,al] of [[8,'#f5c518',.4],[4.6,'#0f1115',1],[3.2,'#f5c518',1]]){pen.globalAlpha=al;pen.fillStyle=co;pen.beginPath();pen.arc(e[0],e[1],rr*u,0,7);pen.fill()}}}
  pen.globalAlpha=1;
  pins.forEach((p,i)=>{const [x,y,z]=see(vec(pts[i]));p.style.transform=`translate(${(w/2*(1+x*SIZE)).toFixed(1)}px,${(w/2*(1-y*SIZE)).toFixed(1)}px)`;p.style.opacity=z>.08?1:0})};
 /* the dashes move for a minute each time the globe comes into view, and pause off screen */
 const tick=t=>{beat=0;run+=Math.min(.05,Math.max(0,(t-last)/1e3));last=t;draw();if(shown&&performance.now()<alive)beat=requestAnimationFrame(tick)};
 const wake=ms=>{if(still)return;alive=Math.max(alive,performance.now()+ms);if(!beat)beat=requestAnimationFrame(tick)};
 const stop=()=>{clearTimeout(turn);turn=0;cancelAnimationFrame(raf);wake(12000)};
 const mark=i=>{btns.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));pins.forEach((p,k)=>p.classList.toggle('on',i<0||k===i))};
 const go=(to,done)=>{cancelAnimationFrame(raf);const a=[...at],dl=((to[1]-a[1]+540)%360)-180,T=still?0:1700;let t0;
  const f=t=>{t0??=t;const k=T?Math.min(1,(t-t0)/T):1,e=k<.5?4*k*k*k:1-(2-2*k)**3/2;at=[a[0]+(to[0]-a[0])*e,a[1]+dl*e];if(!beat)draw();k<1?raf=requestAnimationFrame(f):done&&done()};raf=requestAnimationFrame(f)};
 const visit=i=>{mark(i);go([pts[i][0]*.72,pts[i][1]])};
 /* one tour of the countries, then rest where all of them can be seen */
 const tour=i=>{if(i<pts.length){visit(i);turn=setTimeout(()=>tour(i+1),3400)}else{mark(-1);go(ALL)}};
 btns.forEach((b,i)=>b.addEventListener('click',()=>{stop();visit(i)}));
 let grab=null;cv.addEventListener('pointerdown',e=>{stop();grab=[e.clientX,e.clientY,...at];cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!grab)return;const k=125/box.clientWidth;at=[Math.max(-70,Math.min(80,grab[2]+(e.clientY-grab[1])*k)),grab[3]-(e.clientX-grab[0])*k];if(!beat)draw()});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>grab=null);
 off.addEventListener('webglcontextlost',()=>{stop();alive=0;cv.remove();pins.forEach(p=>p.remove());$('img',box).style.opacity=1});
 const src=box.dataset.img;
 Promise.all([tex(0,src+(px()>760&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096?'day-large.webp':'day.webp')),tex(1,src+'night.webp'),tex(2,src+'detail.jpg')]).then(()=>{cv.setAttribute('aria-hidden','true');draw();$('img',box).style.opacity=0;box.append(cv);
  pins=btns.map(b=>{const p=document.createElement('div'),t=document.createElement('b');p.className='pin';p.setAttribute('aria-hidden','true');t.textContent=b.dataset.pin||b.textContent;if(b.dataset.pin)p.classList.add('hq');if(/Canada|Kingdom/.test(b.textContent))p.classList.add('up');p.append(t);box.append(p);return p});
  mark(-1);draw();new ResizeObserver(draw).observe(box);new IntersectionObserver(([x])=>{shown=x.isIntersecting;if(shown)wake(60000)}).observe(box);
  wake(60000);if(!still&&!turn&&!btns.some(b=>b.getAttribute('aria-pressed')==='true'))turn=setTimeout(()=>tour(0),2200)}).catch(()=>{})};
const near=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){near.unobserve(x.target);globe(x.target)}},{threshold:.25});$$('.globe').forEach(g=>near.observe(g));

/* private preview only: every page lives in one file */
if(PREVIEW){const pages=$$('[data-page]');
 const go=()=>{const id=decodeURIComponent(location.hash.slice(1))||'home',el=document.getElementById(id);
  const pg=pages.find(p=>p.dataset.page===id)||(el&&el.closest('[data-page]'))||pages[0];
  pages.forEach(p=>p.hidden=p!==pg);
  $$('.nav nav a').forEach(a=>a.getAttribute('href')==='#'+pg.dataset.page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(el&&el.tagName==='DETAILS')el.open=true;
  el&&el!==pg?el.scrollIntoView():scrollTo({top:0,behavior:'instant'})};
 addEventListener('hashchange',go);go();}
}
