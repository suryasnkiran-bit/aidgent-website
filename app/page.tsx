import {
  ArrowRight, ArrowUpRight, ChevronDown, Zap, Workflow, Blocks,
  FlaskConical, BriefcaseBusiness, Code2, House, Check, Play,
  Globe2, Sparkles, Menu, GitBranch, ShieldCheck, CirclePlay
} from "lucide-react";

const features = [
  { icon: <Zap />, title: "Start with a prompt", body: "Explain the outcome you want. AIdgent turns your instructions into a structured workflow." },
  { icon: <Workflow />, title: "Stay in control", body: "Inspect every step, adjust the logic, and decide exactly when your workflow runs." },
  { icon: <Blocks />, title: "Connect your tools", body: "Bring APIs, apps, and data sources together in one repeatable process." },
];

const useCases = [
  { icon: <FlaskConical />, title: "Research & analysis", body: "Collect sources, summarize findings, and organize useful insights." },
  { icon: <BriefcaseBusiness />, title: "Business operations", body: "Streamline recurring reports, handoffs, and administrative tasks." },
  { icon: <Code2 />, title: "Developer workflows", body: "Connect services, transform data, and automate routine engineering work." },
  { icon: <House />, title: "Everyday tasks", body: "Build personal automations around the tools you already use." },
];

function WorkflowPreview() {
  return (
    <div className="app-window">
      <div className="window-top"><div className="mini-brand"><span className="brand-mark">A</span> AIdgent</div><div className="window-dots"><i/><i/><i/></div></div>
      <div className="window-body">
        <aside className="mini-sidebar">
          <div className="mini-new">＋ New chat</div>
          <span className="side-active">⌂　 Home</span><span>♧　 My workflows</span><span>▦　 Templates</span><span>⚙　 Settings</span>
          <div className="side-bottom">✦　 Pro workspace</div>
        </aside>
        <div className="chat-preview">
          <div className="chat-label">YOUR WORKSPACE <span>● Ready</span></div>
          <div className="user-prompt">Build a workflow that finds new research papers, summarizes them, and sends me a digest.</div>
          <div className="assistant-line"><span className="assistant-avatar">A</span><div><b>Here’s a workflow I can build for you.</b><p>I’ve mapped your request into three steps. You can review and customize each one before running it.</p></div></div>
          <div className="flow-row">
            <div className="flow-node"><Globe2/><b>Find papers</b><small>Search sources</small></div><div className="flow-arrow">→</div>
            <div className="flow-node"><Sparkles/><b>Summarize</b><small>AI processing</small></div><div className="flow-arrow">→</div>
            <div className="flow-node"><ArrowUpRight/><b>Send digest</b><small>Email results</small></div>
          </div>
          <div className="preview-footer"><span><ShieldCheck size={14}/> Review before running</span><button>Run workflow <Play size={12} fill="currentColor"/></button></div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="logo" href="#"><span className="logo-symbol">A</span><span>AIdgent</span></a>
        <div className="nav-links"><a href="#product">Product <ChevronDown size={13}/></a><a href="#solutions">Solutions <ChevronDown size={13}/></a><a href="#how">How it works</a><a href="#pricing">Pricing</a></div>
        <div className="nav-actions"><a className="sign-in" href="#contact">Contact</a><a className="btn btn-small" href="#contact">Get early access <ArrowRight size={15}/></a></div>
        <a className="mobile-menu" href="#product" aria-label="Jump to product"><Menu/></a>
      </nav>

      <section className="hero">
        <div className="hero-glow"/>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> THE AI AGENT FOR SOFTWARE WORKFLOWS</div>
            <h1>Describe. Build.<br/><span>Automate.</span></h1>
            <p className="hero-sub">Turn the way you work into software workflows. Just describe what you need, and let AI help you build the steps.</p>
            <div className="hero-actions"><a className="btn" href="#contact">Get early access <ArrowRight size={17}/></a><a className="text-link" href="#product"><CirclePlay size={18}/> Explore the product</a></div>
            <div className="hero-proof"><div className="proof-icon"><Check size={14}/></div><span>From an idea to an editable workflow — all in one place.</span></div>
          </div>
          <div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><WorkflowPreview/><div className="float-chip"><span className="live-dot"/> Workflow draft created</div></div>
        </div>
      </section>

      <section className="trust-strip"><div className="wrap trust-inner"><span>BUILT FOR THE WAY YOU WORK</span><div><b>Prompt-first</b><i/> <b>Visual by design</b><i/> <b>Human in control</b></div></div></section>

      <section className="section wrap" id="product">
        <div className="section-heading"><div className="eyebrow centered">A NEW WAY TO AUTOMATE</div><h2>From plain language to <span>powerful workflows.</span></h2><p>No complicated setup just to get started. AIdgent helps translate your intent into a workflow you can understand and refine.</p></div>
        <div className="feature-grid">{features.map((f) => <article className="feature-card" key={f.title}><div className="feature-icon">{f.icon}</div><h3>{f.title}</h3><p>{f.body}</p><a href="#how">Learn more <ArrowUpRight size={14}/></a></article>)}</div>
      </section>

      <section className="product-section" id="how"><div className="wrap product-grid"><div className="product-art"><div className="editor-card"><div className="editor-head"><span><span className="brand-mark tiny">A</span> Workflow editor</span><span className="editor-status">Draft saved</span></div><div className="editor-canvas"><div className="editor-node trigger"><span className="node-icon"><Zap/></span><div><b>When I ask AIdgent</b><small>Prompt trigger</small></div><Check size={15}/></div><div className="connector"><span/></div><div className="editor-node"><span className="node-icon"><Globe2/></span><div><b>Gather information</b><small>Connect a data source</small></div><span className="node-more">•••</span></div><div className="connector"><span/></div><div className="editor-node"><span className="node-icon"><Sparkles/></span><div><b>Process with AI</b><small>Summarize and structure</small></div><span className="node-more">•••</span></div><div className="connector"><span/></div><div className="editor-node"><span className="node-icon"><GitBranch/></span><div><b>Choose next action</b><small>Conditional logic</small></div><span className="node-more">•••</span></div></div><div className="editor-bottom"><span>4 steps · 1 branch</span><button><Play size={12} fill="currentColor"/> Test workflow</button></div></div></div><div className="product-copy"><div className="eyebrow">VISUAL CONTROL, BUILT IN</div><h2>AI does the building.<br/><span>You stay in control.</span></h2><p>Start with a conversation, then open the visual editor to see how everything fits together. Make changes, inspect the logic, and refine the result.</p><ul><li><Check/> Edit individual workflow steps</li><li><Check/> Add conditions and branching logic</li><li><Check/> Review before you execute</li></ul><a className="text-link blue-link" href="#contact">See what’s possible <ArrowRight size={16}/></a></div></div></section>

      <section className="section wrap" id="solutions"><div className="section-heading"><div className="eyebrow centered">ONE AGENT, MANY POSSIBILITIES</div><h2>Workflows for <span>real work.</span></h2><p>Flexible building blocks for the tasks you repeat, the tools you use, and the ideas you want to bring to life.</p></div><div className="use-grid">{useCases.map((u)=><article className="use-card" key={u.title}><div className="use-icon">{u.icon}</div><h3>{u.title}</h3><p>{u.body}</p><ArrowUpRight className="use-arrow" size={18}/></article>)}</div></section>

      <section className="integration-band"><div className="wrap integration-inner"><div><div className="eyebrow">DESIGNED TO CONNECT</div><h2>Your tools.<br/>Working together.</h2><p>AIdgent is being designed to connect the services and data you already rely on, so your workflows fit into your existing stack.</p></div><div className="integration-visual"><div className="integration-center"><span className="logo-symbol">A</span><b>AIdgent</b></div><div className="integration-orbit"><span className="integration-node n1">API</span><span className="integration-node n2">DB</span><span className="integration-node n3">AI</span><span className="integration-node n4">APP</span><span className="integration-node n5">↗</span></div></div></div></section>

      <section className="cta-section wrap" id="pricing"><div className="cta-card"><div className="cta-glow"/><div className="cta-content"><div className="eyebrow light-eyebrow">MAKE YOUR NEXT IDEA A WORKFLOW</div><h2>Less busywork.<br/>More building.</h2><p>Have a workflow in mind? AIdgent is getting ready to help you bring it to life.</p><a className="btn btn-white" href="#contact">Get in touch <ArrowRight size={16}/></a></div><div className="cta-decoration"><div className="cta-orbit"/><div className="cta-logo">A</div></div></div></section>

      <footer className="footer wrap" id="contact"><a className="logo" href="#"><span className="logo-symbol">A</span><span>AIdgent</span></a><span>Build workflows from the way you think.</span><div><a href="mailto:suryasnkiran@gmail.com">suryasnkiran@gmail.com</a><span>© 2026 AIdgent</span></div></footer>
    </main>
  );
}