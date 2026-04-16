import { Link } from "wouter";
import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-primary" />
              <span className="font-mono font-bold">agentclw</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              The precision toolkit for AI automation. Five specialized agents. One unified API. Built for developers.
            </p>
          </div>
          
          <div>
            <h3 className="font-mono text-sm font-semibold mb-4 tracking-wider uppercase text-foreground">Platform</h3>
            <ul className="space-y-3">
              <li><Link href="/demo" className="text-sm text-muted-foreground hover:text-primary transition-colors">Interactive Demo</Link></li>
              <li><Link href="/admin" className="text-sm text-muted-foreground hover:text-primary transition-colors">Admin Console</Link></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Documentation</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-mono text-sm font-semibold mb-4 tracking-wider uppercase text-foreground">Agents</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Medical Analysis</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Legal Review</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Data Extraction</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Real Estate Value</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Email Synthesis</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} agentclw platform. All rights reserved.
          </p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-mono text-muted-foreground">Systems Operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
