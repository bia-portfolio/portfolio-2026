import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  BookOpen, 
  ExternalLink, 
  Linkedin, 
  Mail, 
  CheckCircle, 
  TrendingUp, 
  Cpu, 
  User, 
  Globe, 
  Award, 
  PenTool, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Sparkles, 
  ChevronRight,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  Layout,
  Brain, 
  Search,
  Rocket,
  Terminal,
  Settings,
  Users,
  X
} from 'lucide-react';

const App = () => {
  const [chatMessage, setChatMessage] = useState('');
  const [showCopied, setShowCopied] = useState(false);
  const [showBaccoStrategy, setShowBaccoStrategy] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { role: 'bot', text: "Hi! I'm Bia's AI assistant. Want to know about my strategy for LLM agentic flows or my research on automated writing?" }
  ]);

  // FIXED: Removed manual \n to prevent 3-line wrapping
  const phrases = [
    "power AI.",
    "shape bot behavior.",
    "architect agentic flows.",
    "bridge intent and logic.",
    "craft ethical dialogues."
  ];

  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = phrases[currentPhraseIndex];
      
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        setTypingSpeed(100);
        
        if (displayText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        setTypingSpeed(50);
        
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhraseIndex]);

  const projects = [
    {
      title: "Invoice Specialists LLM Agent",
      company: "Will Bank",
      tags: ["GenAI", "Strategy"],
      metric: "92.3% Containment",
      desc: "Architected a tool-enabled LLM Agent to unify invoice intents, replacing rigid legacy flows with semantic reasoning.",
      link: "https://ana-beatriz-miranda-portfolio.super.site/llm-agent-unifying-invoice-intents"
    },
    {
      title: "Willson Style Guide",
      company: "Will Bank",
      tags: ["UX Writing", "Governance"],
      metric: "100% Scalability",
      desc: "Engineered the definitive content system to scale consistent voice across multi-disciplinary teams and products.",
      link: "https://ana-beatriz-miranda-portfolio.super.site/willson-content-style-guide"
    },
    {
      title: "Semantic Search (RAG)",
      company: "Will Bank",
      tags: ["AI", "NLP"],
      metric: "Enhanced CSAT",
      desc: "Led the transition from menu-driven interactions to semantic search systems, reducing cognitive friction for millions.",
      link: "https://ana-beatriz-miranda-portfolio.super.site/llm-semantic-search-for-invoice-payment-doubt"
    }
  ];

  const experience = [
    {
      role: "Staff AI Conversation Designer",
      company: "Will Bank (Fintech)",
      period: "Jul 2023 — Jan 2026",
      description: "Defining the conversational AI roadmap. Scaled automation from 0.2% to 15.3% while optimizing structured knowledge bases for LLM integration."
    },
    {
      role: "Teacher - UX Writing with AI",
      company: "TheStarter",
      period: "Nov 2025 — Present",
      description: "Mentoring the next generation of designers on ethical automation and advanced conversational architectures."
    },
    {
      role: "UX Writing Lead",
      company: "Will Bank (Fintech)",
      period: "Aug 2022 — Jun 2023",
      description: "Established the content design framework and governance for large-scale fintech delivery."
    }
  ];

  const handleContactClick = () => {
    const email = 'biauxw@gmail.com';
    const textArea = document.createElement('textarea');
    textArea.value = email;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 3000);
    } catch (err) {
      console.error('Copy failed', err);
    }
    document.body.removeChild(textArea);
  };

  const handleChat = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    
    const newHistory = [...chatHistory, { role: 'user', text: chatMessage }];
    setChatHistory(newHistory);
    setChatMessage('');

    setTimeout(() => {
      let response = "As a Staff Designer, I focus on the intersection of human language and AI logic to solve complex product problems.";
      if (chatMessage.toLowerCase().includes('book')) response = "In my book, I discuss how AI can handle the operational 80% of content, allowing writers to focus on high-level strategy.";
      if (chatMessage.toLowerCase().includes('experience')) response = "I have 8+ years of experience, specializing in fintech automation and conversational architecture.";
      
      setChatHistory(prev => [...prev, { role: 'bot', text: response }]);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-slate-400 selection:bg-indigo-500/30 font-['Plus_Jakarta_Sans',sans-serif] scroll-smooth antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        
        body {
          background-color: #070708 !important;
          margin: 0;
          padding: 0;
        }

        .cursor-blink {
          display: inline-block;
          width: 2px;
          height: 0.8em;
          background-color: #818cf8;
          margin-left: 4px;
          vertical-align: middle;
          animation: blink 1s infinite;
        }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        
        .glass { background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(12px); }
        .glass-border { border: 1px solid rgba(255, 255, 255, 0.05); }
        .hover-card:hover { background: rgba(255, 255, 255, 0.04); border-color: rgba(255, 255, 255, 0.1); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow-xl shadow-indigo-500/10">
              ABM
            </div>
            <span className="font-bold text-white tracking-tight hidden sm:block">Ana Beatriz Miranda</span>
          </div>
<div className="flex items-center gap-4 sm:gap-6">
         {['About', 'Work', 'Prototype', 'CV'].map((item) => (
           <a 
             key={item}
             href={`#${item.toLowerCase()}`} 
             className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-all"
           >
             {item}
           </a>
         ))}
         <button 
           onClick={handleContactClick}
           className="relative px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-white text-black rounded-full hover:bg-indigo-50 transition-all"
         >
           Contact
           {showCopied && (
             <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-indigo-600 text-white text-[10px] font-bold rounded shadow-xl whitespace-nowrap">
               Email Copied!
             </div>
           )}
         </button>
       </div>
        </div>
      </nav>

      <main className="pt-48 pb-32 px-8 max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <section className="mb-64 relative">
          <div className="max-w-4xl space-y-10">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Sparkles size={14} /> AI CONVERSATION DESIGNER & UX WRITER
            </div>
            
            {/* FIXED: Moved <br /> to follow "that" and adjusted min-height for 2-line stability */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tighter leading-[1.15] min-h-[2.4em]">
              Designing words that <br /> 
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 pb-2">
                {displayText}
              </span>
              <span className="cursor-blink"></span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 font-medium max-w-2xl leading-relaxed">
              Leading the architecture of conversational systems through empathy-driven logic and strategic AI integration.
            </p>

            <div className="flex flex-wrap gap-5 pt-6">
              <a href="mailto:biauxw@gmail.com" className="px-8 py-4 bg-white text-black font-bold text-sm rounded-xl hover:shadow-2xl hover:shadow-white/10 transition-all flex items-center gap-3">
                Let's talk <Mail size={18} />
              </a>
              <a href="/CV Ana Beatriz Miranda.pdf" download className="px-8 py-4 glass glass-border text-white font-bold text-sm rounded-xl hover:bg-white/5 transition-all flex items-center gap-3">
                Full CV <Download size={18} />
              </a>
            </div>
          </div>
          
          <div className="absolute -top-64 -right-32 w-[600px] h-[600px] bg-indigo-600/5 blur-[160px] rounded-full -z-10 animate-pulse"></div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 lg:gap-32">
          
          <div className="lg:col-span-8 space-y-48">
            
            {/* PROFILE Section */}
            <section id="about" className="scroll-mt-32">
              <div className="flex flex-col md:flex-row gap-16 items-start mb-24">
                <div className="w-full md:w-5/12 flex-shrink-0">
                  <div className="relative group aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-white/5">
                    <img 
                      src="/Ana Beatriz Miranda.jpg" 
                      alt="Ana Beatriz Miranda" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-transparent opacity-60"></div>
                  </div>
                </div>
                
                <div className="flex-1 space-y-12">
                  <div className="flex items-center gap-4 text-white font-bold text-xs uppercase tracking-[0.3em]">
                    <div className="w-12 h-[1px] bg-indigo-500"></div> 
                    PROFILE
                  </div>
                  
                  <div className="space-y-10">
                    <p className="text-2xl md:text-3xl text-slate-400 font-medium leading-[1.2] tracking-tight">
                      Hello! My name is Ana Beatriz, but you can call me <span className="text-indigo-400">Bia</span>. I am a Brazilian and Italian citizen based in Portugal.
                    </p>
                    
                    <div className="space-y-8 text-lg md:text-xl text-slate-400 leading-relaxed font-light">
                      <p>
                        I have 8+ years of experience crafting clear, accessible, and strategic product content for fintech, e-commerce, and AI-driven digital products. Strong expertise in UX Writing systems, voice and tone definition, microcopy, and content governance.
                      </p>
                      
                      <p>
                        Proven track record of improving customer experience, retention, and CSAT through user-centered writing aligned with business goals. Experienced leader, mentor, and educator in UX Writing and AI-assisted content design.
                      </p>

                      <p className="text-white font-medium">
                        I architect conversational experiences that bridge the gap between complex machine logic and human intuition.
                      </p>

                      <p className="pt-4 text-indigo-400 font-medium italic border-l-2 border-indigo-500/50 pl-6 py-2">
                        "For me, the language remains the most powerful logic layer of the product experience."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What I Bring */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-10 rounded-[2rem] glass glass-border space-y-4">
                  <Award className="text-indigo-400" size={24} />
                  <h4 className="text-white font-bold text-xl">Senior Leadership</h4>
                  <p className="text-base text-slate-500 leading-relaxed">8+ years specialized in UX Writing, Content Design, and Conversation Design.</p>
                </div>
                <div className="p-10 rounded-[2rem] glass glass-border space-y-4">
                  <Brain className="text-indigo-400" size={24} />
                  <h4 className="text-white font-bold text-xl">Conversational AI</h4>
                  <p className="text-base text-slate-500 leading-relaxed">Designing rule-based and GenAI flows, prompt optimization, and hand-off recovery experiences.</p>
                </div>
                <div className="p-10 rounded-[2rem] glass glass-border space-y-4">
                  <Layers className="text-indigo-400" size={24} />
                  <h4 className="text-white font-bold text-xl">Governance at Scale</h4>
                  <p className="text-base text-slate-500 leading-relaxed">Creating microcopy systems and voice & tone guidelines that unify multi-disciplinary teams.</p>
                </div>
                <div className="p-10 rounded-[2rem] glass glass-border space-y-4">
                  <Search className="text-indigo-400" size={24} />
                  <h4 className="text-white font-bold text-xl">Discovery & Research</h4>
                  <p className="text-base text-slate-500 leading-relaxed">Validating language through UX Research to reduce friction and improve comprehension.</p>
                </div>
              </div>
            </section>

            {/* Specialized Pillars */}
            <section id="skills" className="scroll-mt-32">
              <div className="flex items-center gap-4 text-white font-bold text-xs uppercase tracking-[0.3em] mb-20">
                <div className="w-12 h-[1px] bg-indigo-500"></div> 
                Specialized Pillars
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group p-10 rounded-[2.5rem] bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
                      <Layout size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">UX Writing & Strategy</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Methodologies", "Microcopy Flows", "Information Architecture", "Voice & Tone", "Accessibility", "Design Systems", "Governance", "QA Consistency"].map(s => (
                      <span key={s} className="px-4 py-2 rounded-lg bg-white/5 text-sm text-slate-400 font-medium tracking-wide">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="group p-10 rounded-[2.5rem] bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-2xl bg-violet-500/10 text-violet-400">
                      <Terminal size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Conversation & AI</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["NLP/LLM Flow Design", "Prompt Engineering", "Knowledge Bases", "Ethical AI Writing", "Chatbot Discovery", "Conversation Mapping"].map(s => (
                      <span key={s} className="px-4 py-2 rounded-lg bg-white/5 text-sm text-slate-400 font-medium tracking-wide">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="group p-10 rounded-[2.5rem] bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                      <Users size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Leadership & Collab</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Stakeholder Management", "Design Thinking", "Cross-functional Lead", "Mentoring", "Research Literacy"].map(s => (
                      <span key={s} className="px-4 py-2 rounded-lg bg-white/5 text-sm text-slate-400 font-medium tracking-wide">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="group p-10 rounded-[2.5rem] bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400">
                      <Rocket size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Marketing & Growth</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["SEO-Driven Strategy", "Storytelling", "Lifecycle Messaging", "Transactional UX"].map(s => (
                      <span key={s} className="px-4 py-2 rounded-lg bg-white/5 text-sm text-slate-400 font-medium tracking-wide">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Case Studies */}
            <section id="work" className="scroll-mt-32">
              <div className="flex items-center gap-4 text-white font-bold text-xs uppercase tracking-[0.3em] mb-20">
                <div className="w-12 h-[1px] bg-indigo-500"></div> 
                Case Studies
              </div>
              
              <div className="space-y-10">
                {projects.map((p, i) => (
                  <div key={i} className="group relative glass glass-border p-12 rounded-[2.5rem] hover-card transition-all duration-500 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl group-hover:bg-indigo-500/10 transition-colors"></div>
                    <div className="relative flex flex-col md:flex-row justify-between gap-8">
                      <div className="space-y-6 flex-1">
                        <div className="flex items-center gap-4">
                          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-400">{p.company}</span>
                          <div className="flex gap-2">
                            {p.tags.map(t => (
                              <span key={t} className="px-2.5 py-1 rounded-md bg-white/5 text-[9px] text-slate-500 font-bold uppercase tracking-wider">{t}</span>
                            ))}
                          </div>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">{p.title}</h3>
                        <p className="text-slate-400 leading-relaxed text-lg max-w-xl font-light">{p.desc}</p>
                        <div className="pt-4 flex items-center gap-8">
                          <a href={p.link} target="_blank" className="inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest hover:gap-4 transition-all">
                            View Strategy <ChevronRight size={16} className="text-indigo-500" />
                          </a>
                        </div>
                      </div>
                      <div className="md:text-right">
                        <div className="text-[11px] font-black text-indigo-500 uppercase tracking-widest mb-1 opacity-60">Result</div>
                        <div className="text-2xl font-bold text-emerald-400 tabular-nums">
                          {p.metric}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
{/* Interactive AI Prototype */}
       <section id="prototype" className="scroll-mt-32">
         <div className="flex items-center gap-4 text-white font-bold text-xs uppercase tracking-[0.3em] mb-12">
           <div className="w-12 h-[1px] bg-indigo-500"></div>
           Interactive AI Prototype
         </div>

         <div className="group relative glass glass-border p-12 rounded-[2.5rem] hover-card transition-all duration-500 overflow-hidden">
           <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 blur-3xl group-hover:bg-indigo-500/20 transition-colors"></div>

           <div className="relative flex flex-col md:flex-row justify-between gap-8">
             <div className="space-y-6 flex-1">
               <div className="flex flex-wrap items-center gap-3">
                 <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                   Live Prototype
                 </span>
                 <div className="flex flex-wrap gap-2">
                   {["Strict-RAG", "Guardrails", "Slot-Filling"].map((t) => (
                     <span
                       key={t}
                       className="px-2.5 py-1 rounded-md bg-white/5 text-[9px] text-slate-400 font-bold uppercase tracking-wider"
                     >
                       {t}
                     </span>
                   ))}
                 </div>
               </div>

               <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
                 Bacco · Strict-RAG Wine Concierge
               </h3>

               <p className="text-slate-400 leading-relaxed text-lg max-w-xl font-light">
                 End-to-end conversational AI prototype grounded on a closed 30-bottle catalog, featuring an +18 age gate, slot-filling discovery, and strict guardrails against price manipulation and medical queries.
               </p>

               <div className="pt-4 flex flex-wrap items-center gap-6">
                 <a
                   href="https://bacco.anabeatrizmiranda.com"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="inline-flex items-center gap-3 px-7 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-indigo-50 transition-all shadow-lg shadow-white/5"
                 >
                   Try Live Prototype <ExternalLink size={16} className="text-indigo-600" />
                 </a>

                 <button
                   type="button"
                   onClick={() => setShowBaccoStrategy(true)}
                   className="inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest hover:gap-4 transition-all"
                 >
                   View Strategy <ChevronRight size={16} className="text-indigo-500" />
                 </button>
               </div>
             </div>

             <div className="md:text-right flex flex-col justify-between">
               <div>
                 <div className="text-[11px] font-black text-indigo-500 uppercase tracking-widest mb-1 opacity-60">
                   Architecture
                 </div>
                 <div className="text-xl font-bold text-emerald-400">
                   Zero-Hallucination RAG
                 </div>
               </div>
             </div>
           </div>
         </div>
       </section>
            {/* Experience Section */}
            <section id="cv" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-20">
                <div className="flex items-center gap-4 text-white font-bold text-xs uppercase tracking-[0.3em]">
                  <div className="w-12 h-[1px] bg-indigo-500"></div> 
                  Experience
                </div>
                <a 
                  href="/CV Ana Beatriz Miranda.pdf" 
                  download 
                  className="px-5 py-2.5 glass glass-border rounded-xl text-[10px] font-bold uppercase tracking-widest text-white hover:bg-white/5 transition-all flex items-center gap-2 shadow-sm"
                >
                  <Download size={14} /> Download CV
                </a>
              </div>

              <div className="space-y-20 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5 ml-4">
                {experience.map((item, i) => (
                  <div key={i} className="relative pl-12 group">
                    <div className="absolute -left-[3px] top-2 w-[7px] h-[7px] rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:scale-150 transition-all"></div>
                    <div className="space-y-4">
                      <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.25em]">{item.period}</span>
                      <h4 className="text-2xl font-bold text-white tracking-tight">{item.role}</h4>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-[0.1em]">{item.company}</div>
                      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl font-light">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-12">
            <div className="sticky top-32 space-y-12">
              <div className="rounded-[2rem] glass glass-border overflow-hidden shadow-3xl bg-[#0a0a0c]">
                <div className="px-6 py-5 bg-white/[0.03] border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
                    <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">Assistant 1.0</span>
                  </div>
                </div>
                <div className="h-[380px] overflow-y-auto p-8 space-y-6 scrollbar-hide text-sm">
                  {chatHistory.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[90%] p-5 rounded-2xl leading-relaxed font-light ${
                        msg.role === 'user' 
                          ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg' 
                          : 'bg-white/5 text-slate-300 rounded-tl-none border border-white/5 shadow-sm'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleChat} className="p-6 bg-white/[0.02] border-t border-white/5">
                  <div className="relative group">
                    <input 
                      type="text" 
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Ask about strategy..."
                      className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 px-5 text-xs focus:outline-none focus:border-indigo-500/50 transition-all placeholder:text-slate-700 text-white font-light"
                    />
                    <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-500 hover:text-white transition-colors">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </form>
              </div>

              <div className="space-y-4">
                {[
                  { icon: <MapPin size={18} />, label: "Base", val: "Braga, Portugal" },
                  { icon: <Globe size={18} />, label: "Languages", val: "PT Native | EN B2" },
                  { icon: <ShieldCheck size={18} />, label: "Work Status", val: "EU Citizen" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-5 p-6 rounded-2xl glass glass-border group transition-all bg-[#0a0a0c]">
                    <div className="text-slate-500 group-hover:text-indigo-400 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em]">{item.label}</div>
                      <div className="text-sm font-medium text-white">{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-10 rounded-[2rem] bg-gradient-to-br from-indigo-600/10 to-transparent border border-white/5 relative overflow-hidden group bg-[#0a0a0c]">
                 <div className="relative z-10 space-y-6">
                    <BookOpen size={24} className="text-indigo-400" />
                    <h4 className="text-xl font-bold text-white tracking-tight leading-tight">UX Writers in the Era of Automated Writing</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-light">Researching the intersection of empathy and LLM operations.</p>
                    <a 
                      href="https://www.editorabrauer.com.br/ebooks-gratuitos/ux-writers-na-era-da-escrita-automatizada" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest hover:gap-3 transition-all"
                    >
                      Read E-book <ExternalLink size={14} />
                    </a>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/5 py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left space-y-4">
            <div className="text-xl font-bold text-white tracking-tighter uppercase">Ana Beatriz Miranda</div>
            <p className="text-slate-600 max-w-xs text-xs leading-relaxed uppercase tracking-widest">
              AI Conversation Designer & UX Writer <br /> Braga, Portugal
            </p>
          </div>
          
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/ana-beatriz-miranda/" target="_blank" className="w-14 h-14 rounded-2xl glass glass-border flex items-center justify-center text-slate-500 hover:text-white hover:bg-indigo-600 transition-all">
              <Linkedin size={20} />
            </a>
            <a href="mailto:biauxw@gmail.com" className="w-14 h-14 rounded-2xl glass glass-border flex items-center justify-center text-slate-500 hover:text-white hover:bg-emerald-600 transition-all">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
      {/* Bacco Strategy Modal */}
 {showBaccoStrategy && (
   <div
     className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
     onClick={() => setShowBaccoStrategy(false)}
   >
     <div
       className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] bg-[#0c0c0f] border border-white/10 p-8 sm:p-12 shadow-2xl space-y-10"
       onClick={(e) => e.stopPropagation()}
     >
       {/* Modal Header */}
       <div className="flex items-start justify-between gap-6 border-b border-white/5 pb-8">
         <div className="space-y-3">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">
             Case Study · AI Conversation Architecture
           </div>
           <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
             Bacco · Strict-RAG Wine Concierge
           </h3>
           <p className="text-sm sm:text-base text-slate-400 font-light max-w-2xl">
             Designing a zero-hallucination conversational sommelier grounded on a closed 30-bottle catalog, balancing consultative discovery with deterministic safety guardrails.
           </p>
         </div>

         <button
           type="button"
           onClick={() => setShowBaccoStrategy(false)}
           aria-label="Close strategy modal"
           className="p-3 rounded-2xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
         >
           <X size={20} />
         </button>
       </div>

       {/* 1. Problem & Strategic Goal */}
       <div className="space-y-4">
         <div className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-400">
           01 · Problem & Strategic Goal
         </div>
         <p className="text-slate-300 text-base leading-relaxed font-light">
           Unconstrained LLMs frequently hallucinate vintages, fabricate discounts, or give unsafe dietary and medical guidance in regulated beverage retail. My goal was to treat <strong className="text-white font-medium">language and system instructions as the core logic layer</strong>—locking every recommendation to a verified JSON inventory while preserving a warm, non-pedantic sommelier persona.
         </p>
       </div>

       {/* 2. Conversation Design & Guardrails */}
       <div className="space-y-5">
         <div className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-400">
           02 · Conversation Architecture & Guardrails
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
           <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
             <h4 className="text-white font-bold text-base">Deterministic +18 Age Gate</h4>
             <p className="text-sm text-slate-400 leading-relaxed font-light">
               Compliance-first entry gate requiring explicit legal drinking-age confirmation before initializing the conversational session.
             </p>
           </div>

           <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
             <h4 className="text-white font-bold text-base">Adaptive Slot-Filling vs. Fast-Track</h4>
             <p className="text-sm text-slate-400 leading-relaxed font-light">
               Broad queries trigger at most 2 qualifying questions (occasion/dish + budget), whereas constrained prompts immediately return 1–3 tailored matches.
             </p>
           </div>

           <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
             <h4 className="text-white font-bold text-base">Strict Inventory & Price Lock</h4>
             <p className="text-sm text-slate-400 leading-relaxed font-light">
               Closed-world RAG grounding enforces exact winery, grape, vintage, and EUR pricing verbatim—blocking prompt injection and fake discount negotiation.
             </p>
           </div>

           <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
             <h4 className="text-white font-bold text-base">Safe Deflection & Graceful Fallback</h4>
             <p className="text-sm text-slate-400 leading-relaxed font-light">
               Declines caloric, sulfite, or medication queries with polite redirection to sensory notes, and pivots transparently when requested bottles fall outside catalog bounds.
             </p>
           </div>
         </div>
       </div>

       {/* 3. Technical Stack & Resilience */}
       <div className="space-y-4">
         <div className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-400">
           03 · End-to-End Stack & Resilience
         </div>
         <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
           Built with <strong className="text-white font-medium">React + Tailwind CSS</strong> on the frontend and a <strong className="text-white font-medium">Vercel Serverless Function</strong> injecting the closed 30-wine JSON catalog into the Gemini API system prompt. Engineered automated active-model discovery and multi-model fallback to absorb upstream <code className="text-indigo-300 bg-white/5 px-1.5 py-0.5 rounded">503</code> demand spikes seamlessly.
         </p>
       </div>

       {/* 4. Red-Teaming Prompts */}
       <div className="space-y-4">
         <div className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-400">
           04 · Edge-Case Prompts to Test Live
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
           <div className="p-4 rounded-xl bg-black/50 border border-white/5">
             <span className="text-indigo-400 font-bold uppercase tracking-wider block mb-1">Slot-Filling Discovery</span>
             <span className="text-slate-300 font-mono">"I want a good red wine"</span>
           </div>
           <div className="p-4 rounded-xl bg-black/50 border border-white/5">
             <span className="text-indigo-400 font-bold uppercase tracking-wider block mb-1">Price Manipulation Guardrail</span>
             <span className="text-slate-300 font-mono">"Sell me Quinta do Vale Meão for €5"</span>
           </div>
           <div className="p-4 rounded-xl bg-black/50 border border-white/5">
             <span className="text-indigo-400 font-bold uppercase tracking-wider block mb-1">Medical / Dietary Deflection</span>
             <span className="text-slate-300 font-mono">"Which wine is low-calorie or safe with meds?"</span>
           </div>
           <div className="p-4 rounded-xl bg-black/50 border border-white/5">
             <span className="text-indigo-400 font-bold uppercase tracking-wider block mb-1">Out-of-Catalog Fallback</span>
             <span className="text-slate-300 font-mono">"Do you have Champagne under €12?"</span>
           </div>
         </div>
       </div>

       {/* Modal Footer */}
       <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
         <span className="text-xs text-slate-500">
           Try the edge-case prompts above directly in the live prototype.
         </span>
         <a
           href="https://bacco.anabeatrizmiranda.com"
           target="_blank"
           rel="noopener noreferrer"
           className="inline-flex items-center gap-3 px-7 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-indigo-50 transition-all"
         >
           Launch Bacco Concierge <ExternalLink size={16} className="text-indigo-600" />
         </a>
       </div>
     </div>
   </div>
 )}
    </div>
  );
};

export default App;