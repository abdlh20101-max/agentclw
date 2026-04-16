import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { motion } from "framer-motion";
import { Terminal, Stethoscope, Scale, Database, Building, Mail, Zap, Shield, Cpu, Code } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  const agents = [
    { 
      id: "medical", 
      icon: Stethoscope, 
      name: "Medical Analyst", 
      desc: "Extract insights, risks, and standardized formats from messy clinical notes and lab reports.",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20"
    },
    { 
      id: "legal", 
      icon: Scale, 
      name: "Legal Reviewer", 
      desc: "Identify liabilities, missing clauses, and critical obligations in contracts instantly.",
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      border: "border-purple-400/20"
    },
    { 
      id: "data", 
      icon: Database, 
      name: "Data Extractor", 
      desc: "Turn unstructured text, emails, and PDFs into clean JSON schemas ready for your DB.",
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20"
    },
    { 
      id: "realestate", 
      icon: Building, 
      name: "Property Valuator", 
      desc: "Analyze property descriptions and context to generate instant appraisal estimates.",
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20"
    },
    { 
      id: "email", 
      icon: Mail, 
      name: "Comms Synthesizer", 
      desc: "Read long threads and draft professional, context-aware responses automatically.",
      color: "text-rose-400",
      bg: "bg-rose-400/10",
      border: "border-rose-400/20"
    },
  ];

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40 border-b border-border/40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.css/noise.svg')] opacity-20 z-0 pointer-events-none mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 font-mono text-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              v0.1.0 API Live
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
              The Engine Room For <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                Specialized AI
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Stop fighting with general-purpose models. agentclw provides 5 highly-tuned AI agents through a single, lightning-fast API. Precision intelligence for serious applications.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/admin" className="h-12 px-8 inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-base font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto shadow-[0_0_20px_rgba(0,212,255,0.3)]">
                Get Your API Key
              </Link>
              <Link href="/demo" className="h-12 px-8 inline-flex items-center justify-center rounded-md bg-secondary text-secondary-foreground border border-secondary-border text-base font-medium hover:bg-secondary/80 transition-colors w-full sm:w-auto gap-2">
                <Terminal className="w-4 h-4" />
                Try Interactive Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Code Demo Section */}
      <section className="py-24 bg-background relative border-b border-border/40">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">One API. Five Experts.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Integrate domain-specific intelligence into your application in minutes. No complex prompt engineering, no chaining — just send data, get structured insights back.
              </p>
              <ul className="space-y-4">
                {[
                  { icon: Zap, text: "Sub-second response times on cached queries" },
                  { icon: Shield, text: "Enterprise-grade data isolation" },
                  { icon: Code, text: "Predictable, strictly-typed JSON schemas" }
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-8 h-8 rounded-full bg-accent/50 flex items-center justify-center text-primary">
                      <feature.icon className="w-4 h-4" />
                    </div>
                    <span>{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="rounded-xl border border-border bg-[#0a0a0a] overflow-hidden shadow-2xl">
              <div className="flex items-center px-4 py-3 border-b border-border/50 bg-[#111]">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="mx-auto flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground font-medium flex items-center gap-2">
                    <Terminal className="w-3 h-3" /> curl
                  </span>
                </div>
              </div>
              <div className="p-6 overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed">
                  <span className="text-pink-400">curl</span> <span className="text-blue-300">-X</span> POST https://api.agentclw.com/v1/medical \<br/>
                  <span className="text-blue-300">  -H</span> <span className="text-green-300">"Authorization: Bearer clw_live_***"</span> \<br/>
                  <span className="text-blue-300">  -H</span> <span className="text-green-300">"Content-Type: application/json"</span> \<br/>
                  <span className="text-blue-300">  -d</span> <span className="text-yellow-300">'{'{'}'</span><br/>
                  <span className="text-green-300">    "content"</span>: <span className="text-yellow-300">"Patient presents with acute..."</span>,<br/>
                  <span className="text-green-300">    "language"</span>: <span className="text-yellow-300">"en"</span><br/>
                  <span className="text-yellow-300">  {'}'}'</span><br/><br/>
                  <span className="text-muted-foreground"># Response:</span><br/>
                  <span className="text-yellow-300">{'{'}</span><br/>
                  <span className="text-green-300">  "result"</span>: <span className="text-yellow-300">"{'{'} \"diagnosis\": \"...\", \"risk_level\": \"high\" {'}'}"</span>,<br/>
                  <span className="text-green-300">  "tokensUsed"</span>: <span className="text-purple-400">142</span>,<br/>
                  <span className="text-green-300">  "processingMs"</span>: <span className="text-purple-400">840</span><br/>
                  <span className="text-yellow-300">{'}'}</span>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-24 relative border-b border-border/40 bg-[#050505]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Agents</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Purpose-built models trained for specific professional domains. Higher accuracy, lower latency.</p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {agents.map((agent) => (
              <motion.div 
                key={agent.id}
                variants={itemVariants}
                className={`group rounded-xl border p-6 hover:border-primary/50 transition-colors bg-card ${agent.border}`}
              >
                <div className={`w-12 h-12 rounded-lg ${agent.bg} ${agent.color} flex items-center justify-center mb-6`}>
                  <agent.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{agent.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {agent.desc}
                </p>
                <Link href={`/demo?agent=${agent.id}`} className="text-sm font-mono text-primary flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Try it out <span className="text-lg">→</span>
                </Link>
              </motion.div>
            ))}
            
            <motion.div 
              variants={itemVariants}
              className="rounded-xl border border-dashed border-border p-6 flex flex-col items-center justify-center text-center bg-card/30"
            >
              <Cpu className="w-8 h-8 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">Custom Agent?</h3>
              <p className="text-sm text-muted-foreground/60 mb-4">Need a specialized agent for your enterprise?</p>
              <a href="mailto:contact@agentclw.com" className="text-sm font-medium text-primary">Contact Sales</a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Hint */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Pay for power, not seats.</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Simple pay-per-call pricing. No monthly minimums. Volume discounts applied automatically at scale.
            </p>
            <div className="inline-flex flex-col items-center justify-center p-8 rounded-2xl border border-primary/20 bg-primary/5 shadow-[0_0_40px_rgba(0,212,255,0.1)]">
              <span className="text-5xl font-mono font-bold text-foreground mb-2">$0.005</span>
              <span className="text-muted-foreground uppercase tracking-widest text-sm font-medium">Per API Call</span>
              <div className="mt-8 pt-8 border-t border-primary/10 flex gap-4 w-full justify-center">
                <Link href="/admin" className="h-10 px-6 inline-flex items-center justify-center rounded bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                  Generate Key
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
