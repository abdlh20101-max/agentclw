import { Link, useLocation } from "wouter";
import { Terminal, Database, Activity, FileText, Scale } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Terminal className="w-4 h-4" />
            </div>
            <span className="font-mono font-bold tracking-tight text-lg">agentclw</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link 
              href="/demo" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/demo') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}`}
            >
              Demo Sandbox
            </Link>
            <Link 
              href="/admin" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/admin') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}`}
            >
              Console
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://docs.agentclw.com" target="_blank" rel="noreferrer" className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:block">
            Documentation
          </a>
          <Link href="/admin" className="h-9 px-4 inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Get API Key
          </Link>
        </div>
      </div>
    </header>
  );
}
