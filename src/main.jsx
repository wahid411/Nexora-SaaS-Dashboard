import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, ArrowRight, Check, ChevronDown, Menu, X, Play, Sparkles,
  Zap, Layers3, ShieldCheck, BarChart3, Workflow, Users, Globe2, Command,
  CircleHelp, MoveUpRight, CheckCircle2, Plus, Minus, MousePointer2
} from 'lucide-react';
import './style.css';

const faqs = [
  ['What is Nexora?', 'Nexora is an all-in-one workspace that brings projects, people, and performance into one clear operating system.'],
  ['Can I invite my whole team?', 'Absolutely. Invite teammates, assign roles, and collaborate across projects. You can start small and scale as your team grows.'],
  ['Can I change plans later?', 'Yes. Upgrade, downgrade, or cancel whenever you need. Your workspace and data stay yours.'],
  ['Is my data secure?', 'Security is built into the foundation, with encrypted data, role-based access, and dependable infrastructure.']
];
const features = [
  { icon: Workflow, n:'01', title:'Workflows that flow', desc:'Turn repeatable work into smooth systems. Automate handoffs and keep every moving part connected.' },
  { icon: BarChart3, n:'02', title:'Clarity at a glance', desc:'See what matters with live insights, clean reporting, and a dashboard your whole team understands.' },
  { icon: Users, n:'03', title:'One team, one rhythm', desc:'Bring conversations, decisions, and ownership together so great work never gets lost.' }
];
function App() {
  const [menu, setMenu] = useState(false);
  const [annual, setAnnual] = useState(true);
  const [faq, setFaq] = useState(0);
  const [active, setActive] = useState('Overview');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const price = annual ? '19' : '24';
  const submit = (e) => { e.preventDefault(); if(email.trim()) setSent(true); };
  return <div className="site">
    <div className="announcement"><span className="announce-pill">NEW</span> Meet the calmer, smarter way to scale your work <ArrowUpRight size={13}/></div>
    <header className="nav wrap">
      <a className="brand" href="#"><span className="brand-mark"><Command size={19}/></span>nexora<span className="brand-dot">.</span></a>
      <nav className={menu ? 'nav-links open' : 'nav-links'}>
        <a href="#platform" onClick={()=>setMenu(false)}>Platform</a><a href="#solutions" onClick={()=>setMenu(false)}>Solutions</a><a href="#stories" onClick={()=>setMenu(false)}>Stories</a><a href="#pricing" onClick={()=>setMenu(false)}>Pricing</a>
        <div className="mobile-actions"><a className="login" href="#login">Log in</a><a className="btn btn-primary" href="#pricing">Get started <ArrowUpRight size={15}/></a></div>
      </nav>
      <div className="nav-actions"><a className="login" href="#login">Log in</a><a className="btn btn-primary nav-cta" href="#pricing">Get started <ArrowUpRight size={15}/></a></div>
      <button className="menu-btn" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> THE OPERATING SYSTEM FOR AMBITION</div>
          <h1>Make momentum<br/>your <span>advantage.</span></h1>
          <p className="hero-sub">The clarity to focus. The tools to move. The momentum to do your best work — all in one beautifully connected workspace.</p>
          <div className="hero-actions"><a className="btn btn-lime" href="#pricing">Start building for free <ArrowUpRight size={17}/></a><a className="watch" href="#platform"><span><Play size={14} fill="currentColor"/></span> Explore the platform</a></div>
          <div className="hero-proof"><div className="avatars"><i>J</i><i>M</i><i>A</i><i>+</i></div><div><strong>4.9/5 from 2,000+ teams</strong><small>Built for teams that move ideas forward.</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"></div>
          <div className="dashboard">
            <div className="dash-top"><div className="dash-brand"><span className="mini-mark"><Command size={12}/></span> nexora <span className="dash-work">/ Workspace</span></div><div className="dash-user"><span className="dash-status"></span> All systems go <i>JD</i></div></div>
            <div className="dash-body">
              <aside className="dash-side"><div className="side-label">WORKSPACE</div>{['Overview','My tasks','Projects','Insights'].map((x,i)=><button key={x} className={active===x?'side-item selected':'side-item'} onClick={()=>setActive(x)}>{[Layers3,CheckCircle2,Workflow,BarChart3].map((I,j)=>j===i?<I size={14}/>:null)}{x}{x==='My tasks'&&<b>4</b>}</button>)}<div className="side-label side-bottom">YOUR SPACE</div><div className="side-person"><i>JD</i><span>Jordan Davis<small>Workspace owner</small></span></div></aside>
              <div className="dash-main"><div className="dash-heading"><div><small>MONDAY, OCTOBER 21</small><h3>Good morning, Jordan <span>✦</span></h3><p>Here's what's happening with your team today.</p></div><button className="create-btn">＋ Create new</button></div>
                <div className="metric-grid"><div className="metric"><small>PROJECTS ACTIVE</small><strong>12 <em>+2</em></strong><span>↑ 18% this month</span></div><div className="metric"><small>TASKS COMPLETED</small><strong>84 <em>+12</em></strong><span>↑ 12% this week</span></div><div className="metric"><small>TEAM MOMENTUM</small><strong>92<span className="percent">%</span></strong><span>↑ Looking excellent</span></div></div>
                <div className="dash-lower"><div className="activity"><div className="panel-head"><b>Project pulse</b><span>This week⌄</span></div><div className="chart"><div className="chart-y"><span>100</span><span>75</span><span>50</span><span>25</span></div><svg viewBox="0 0 440 130" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b9f36a" stopOpacity=".24"/><stop offset="1" stopColor="#b9f36a" stopOpacity="0"/></linearGradient></defs><path d="M0 98 C35 90 38 76 75 81 S125 60 150 69 S205 42 225 55 S275 34 300 45 S350 17 375 31 S410 13 440 8 L440 130 L0 130Z" fill="url(#area)"/><path d="M0 98 C35 90 38 76 75 81 S125 60 150 69 S205 42 225 55 S275 34 300 45 S350 17 375 31 S410 13 440 8" fill="none" stroke="#b9f36a" strokeWidth="3" strokeLinecap="round"/></svg></div><div className="chart-x"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>
                <div className="tasks"><div className="panel-head"><b>Priority tasks</b><span>View all ↗</span></div>{[['Website refresh','Design','lime'],['Q4 growth strategy','Planning','purple'],['Customer interviews','Research','blue']].map(t=><div className="task-row"><span className="task-check"><Check size={11}/></span><span>{t[0]}<small>{t[1]}</small></span><i className={t[2]}></i></div>)}</div></div>
              </div>
            </div>
            <div className="dash-foot"><span><span className="online"></span> Your workspace is up to date</span><span>Last synced just now</span></div>
          </div>
          <div className="float-card float-one"><span className="float-icon"><Zap size={15}/></span><div><b>+28% productivity</b><small>Compared to last month</small></div><span className="float-up">↗</span></div>
          <div className="float-card float-two"><div className="float-check"><Check size={15}/></div><div><b>Milestone reached!</b><small>Launch campaign · Just now</small></div></div>
          <div className="visual-caption"><span></span> A clearer view of your work</div>
        </div>
      </section>

      <section className="trusted wrap"><p>THE TEAMS MOVING WHAT'S NEXT</p><div className="logo-row"><b>◈ vertex</b><b className="logo-serif">northstar</b><b>◉ orbit</b><b className="logo-wide">SPECTRA</b><b className="logo-serif">monogram</b></div></section>

      <section className="section intro-section" id="platform"><div className="wrap intro-grid"><div><div className="eyebrow dark-eye">LESS CHAOS. MORE CRAFT.</div><h2>Great work deserves<br/>a <span>better system.</span></h2></div><div className="intro-text"><p>When your tools work together, your people can do the same. Nexora gives your team one connected place to plan, create, and make progress visible.</p><a className="text-link" href="#solutions">Discover what's possible <ArrowUpRight size={16}/></a></div></div></section>

      <section className="section feature-section" id="solutions"><div className="wrap"><div className="section-heading"><div><div className="eyebrow dark-eye">BUILT TO MOVE YOU FORWARD</div><h2>Everything clicks.<br/><span>Nothing gets lost.</span></h2></div><p>Powerful by design. Simple by nature. Every detail is made to help your team find its flow.</p></div>
        <div className="feature-grid">{features.map((f)=><article className="feature-card"><div className="feature-top"><span className="feature-icon"><f.icon size={20}/></span><small>{f.n} / 03</small></div><h3>{f.title}</h3><p>{f.desc}</p><a href="#pricing">Explore feature <ArrowUpRight size={15}/></a><div className="feature-art"><div className="art-line"></div><div className="art-dot"></div><div className="art-chip">{f.n==='01'?'AUTOMATED':f.n==='02'?'LIVE DATA':'IN SYNC'}</div></div></article>)}</div>
      </div></section>

      <section className="dark-band"><div className="wrap band-grid"><div><div className="eyebrow"><span className="pulse"></span> YOUR NEXT CHAPTER STARTS HERE</div><h2>Less busywork.<br/><span>More breakthrough.</span></h2><p>Give your best ideas the space, structure, and speed they need to become something real.</p><a className="btn btn-lime" href="#pricing">Find your flow <ArrowUpRight size={16}/></a></div><div className="orbit-art"><div className="orbit o1"></div><div className="orbit o2"></div><div className="orbit o3"></div><div className="orbit-core"><Command size={36}/></div><span className="orbit-tag tag-a"><Sparkles size={13}/> Focus</span><span className="orbit-tag tag-b"><Zap size={13}/> Momentum</span><span className="orbit-tag tag-c"><Layers3 size={13}/> Clarity</span></div></div></section>

      <section className="section testimonial-section" id="stories"><div className="wrap"><div className="eyebrow dark-eye">DON'T TAKE OUR WORD FOR IT</div><div className="quote-grid"><h2>Good work.<br/><span>Great feeling.</span></h2><div className="quote"><div className="stars">★★★★★</div><blockquote>“Nexora gave us the one thing we were missing: a sense of momentum. Our team is more focused, our projects are clearer, and work feels exciting again.”</blockquote><div className="quote-person"><div className="person-avatar">SK</div><div><b>Sarah Kim</b><small>Co-founder, Studio North</small></div><span>★★★★★</span></div></div></div></div></section>

      <section className="section pricing-section" id="pricing"><div className="wrap"><div className="pricing-head"><div className="eyebrow dark-eye">SIMPLE, HONEST PRICING</div><h2>Room to grow.<br/><span>Freedom to start.</span></h2><p>Start with what you need. Scale when you're ready.</p><div className="billing"><button className={!annual?'chosen':''} onClick={()=>setAnnual(false)}>Monthly</button><button className={annual?'chosen':''} onClick={()=>setAnnual(true)}>Yearly <i>Save 20%</i></button></div></div>
        <div className="price-card"><div className="price-left"><span className="plan-label">THE STARTING POINT</span><h3>Pro workspace</h3><p>For ambitious teams ready to make their next move.</p><div className="price"><sup>$</sup>{price}<small>/ user / month</small></div><span className="billed">{annual?'Billed annually · $228 per user':'Billed monthly · cancel anytime'}</span><a className="btn btn-lime price-btn" href="mailto:hello@nexora.example">Start your 14-day trial <ArrowUpRight size={16}/></a><small className="no-card"><ShieldCheck size={13}/> No credit card required</small></div><div className="price-right"><b>Everything you need to do your best work</b>{['Unlimited projects and workflows','Advanced analytics and reporting','Team collaboration and guest access','Smart automations and integrations','Priority support when you need it'].map(x=><div className="included"><span><Check size={13}/></span>{x}</div>)}</div></div>
      </div></section>

      <section className="section faq-section"><div className="wrap faq-grid"><div><div className="eyebrow dark-eye">GOOD QUESTIONS</div><h2>Curious?<br/><span>We've got you.</span></h2><p>Still wondering if Nexora is right for you? Let's clear things up.</p><a className="text-link" href="mailto:hello@nexora.example">Talk to our team <ArrowUpRight size={16}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={faq===i?'faq-item active':'faq-item'}><button onClick={()=>setFaq(faq===i?-1:i)}><span>{q}</span>{faq===i?<Minus size={18}/>:<Plus size={18}/>}</button>{faq===i&&<p>{a}</p>}</div>)}</div></div></section>

      <section className="final-cta"><div className="wrap cta-inner"><div className="cta-spark"><Sparkles size={20}/></div><div className="eyebrow"><span className="pulse"></span> YOUR MOMENT IS NOW</div><h2>Make room for<br/><span>what's next.</span></h2><p>Join teams turning their biggest ambitions into everyday progress.</p><form className="email-form" onSubmit={submit}><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your work email" required/><button type="submit">{sent?'You’re on the list ✓':'Get early access'} <ArrowUpRight size={16}/></button></form><small className="cta-note">{sent?'Thanks! We’ll be in touch.':'No spam. Just good things ahead.'}</small></div></section>
    </main>
    <footer className="footer"><div className="wrap footer-top"><a className="brand" href="#"><span className="brand-mark"><Command size={19}/></span>nexora<span className="brand-dot">.</span></a><p>Make momentum your advantage.</p><div className="footer-links"><a href="#platform">Platform</a><a href="#solutions">Solutions</a><a href="#pricing">Pricing</a><a href="mailto:hello@nexora.example">Contact</a></div></div><div className="wrap footer-bottom"><span>© 2025 Nexora Studio. All rights reserved.</span><span>Made for the momentum makers. ✳</span></div></footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);