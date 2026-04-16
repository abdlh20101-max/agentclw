import React, { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { 
  useRunMedicalAgent, 
  useRunLegalAgent, 
  useRunDataAgent, 
  useRunRealEstateAgent, 
  useRunEmailAgent,
  AgentRequestLanguage
} from "@workspace/api-client-react";
import { 
  Stethoscope, 
  Scale, 
  Database, 
  Building, 
  Mail, 
  Play, 
  Loader2,
  Clock,
  Zap,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

const AGENTS = [
  { id: "medical", name: "Medical", icon: Stethoscope, placeholder: "Paste patient notes, lab results, or medical history..." },
  { id: "legal", name: "Legal", icon: Scale, placeholder: "Paste contract text, terms of service, or legal clauses..." },
  { id: "data", name: "Data", icon: Database, placeholder: "Paste unstructured text, emails, or messy CSV data..." },
  { id: "realestate", name: "Real Estate", icon: Building, placeholder: "Paste property descriptions, location details, amenities..." },
  { id: "email", name: "Email", icon: Mail, placeholder: "Paste the email thread you want to reply to..." }
];

export default function Demo() {
  const [activeTab, setActiveTab] = useState("medical");
  const [content, setContent] = useState("");
  const [language, setLanguage] = useState<AgentRequestLanguage>("en");
  const [result, setResult] = useState<any>(null);
  
  const { toast } = useToast();

  const runMedical = useRunMedicalAgent();
  const runLegal = useRunLegalAgent();
  const runData = useRunDataAgent();
  const runRealEstate = useRunRealEstateAgent();
  const runEmail = useRunEmailAgent();

  const getActiveMutation = () => {
    switch (activeTab) {
      case "medical": return runMedical;
      case "legal": return runLegal;
      case "data": return runData;
      case "realestate": return runRealEstate;
      case "email": return runEmail;
      default: return runMedical;
    }
  };

  const activeMutation = getActiveMutation();
  const isPending = activeMutation.isPending;

  const handleRun = async () => {
    if (!content.trim()) {
      toast({
        title: "Empty Content",
        description: "Please enter some text to analyze.",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await activeMutation.mutateAsync({
        data: {
          content,
          language
        }
      });
      setResult(response);
      toast({
        title: "Analysis Complete",
        description: `Processed in ${response.processingMs}ms using ${response.tokensUsed} tokens.`,
      });
    } catch (error: any) {
      toast({
        title: "Agent Error",
        description: error?.message || "Failed to run agent.",
        variant: "destructive"
      });
    }
  };

  // Reset result when tab changes
  useEffect(() => {
    setResult(null);
    setContent("");
  }, [activeTab]);

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 flex-1 flex flex-col">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-mono flex items-center gap-3">
            <span className="text-primary">~/</span> sandbox
          </h1>
          <p className="text-muted-foreground mt-2">Test the agents interactively without an API key.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Card className="border-border/50 shadow-xl bg-card flex-1 flex flex-col">
              <CardHeader className="border-b border-border/30 bg-muted/20 pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium flex items-center gap-2">
                    Configuration
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="mb-6">
                  <label className="text-sm font-medium mb-2 block text-muted-foreground">Select Agent</label>
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid grid-cols-5 h-auto p-1 bg-background border border-border">
                      {AGENTS.map(agent => (
                        <TabsTrigger 
                          key={agent.id} 
                          value={agent.id}
                          className="flex flex-col items-center py-3 gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                        >
                          <agent.icon className="w-4 h-4" />
                          <span className="text-[10px] uppercase tracking-wider hidden sm:block">{agent.name}</span>
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>

                <div className="mb-6">
                  <label className="text-sm font-medium mb-2 block text-muted-foreground">Output Language</label>
                  <Select value={language} onValueChange={(val) => setLanguage(val as AgentRequestLanguage)}>
                    <SelectTrigger className="w-full bg-background border-border">
                      <SelectValue placeholder="Select Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ar">Arabic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 flex flex-col min-h-[300px]">
                  <label className="text-sm font-medium mb-2 block text-muted-foreground">Input Content</label>
                  <Textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={AGENTS.find(a => a.id === activeTab)?.placeholder}
                    className="flex-1 resize-none bg-background border-border font-mono text-sm focus-visible:ring-primary"
                  />
                </div>

                <div className="mt-6">
                  <Button 
                    onClick={handleRun} 
                    disabled={isPending || !content.trim()} 
                    className="w-full h-12 text-base font-medium shadow-[0_0_15px_rgba(0,212,255,0.15)] transition-all hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-5 w-5 fill-current" />
                        Run Agent
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <Card className="border-border/50 shadow-xl bg-[#050505] flex-1 flex flex-col overflow-hidden">
              <CardHeader className="border-b border-border/30 bg-[#0a0a0a] pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium flex items-center gap-2 font-mono">
                    <Terminal className="w-4 h-4 text-primary" />
                    Output
                  </CardTitle>
                  
                  {result && (
                    <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Clock className="w-3 h-3 text-blue-400" /> {result.processingMs}ms</span>
                      <span className="flex items-center gap-1.5"><Zap className="w-3 h-3 text-amber-400" /> {result.tokensUsed} tokens</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              
              <div className="flex-1 p-0 relative min-h-[400px] overflow-auto">
                <AnimatePresence mode="wait">
                  {!result && !isPending && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 p-8 text-center"
                    >
                      <Terminal className="w-16 h-16 mb-4 opacity-20" />
                      <p className="font-mono text-sm max-w-sm">
                        Waiting for input. Select an agent, paste your content, and hit Run.
                      </p>
                    </motion.div>
                  )}

                  {isPending && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center"
                    >
                      <div className="w-16 h-16 relative flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin"></div>
                        <div className="absolute inset-2 rounded-full border-2 border-blue-500/20 border-b-blue-500 animate-spin-reverse"></div>
                        <Zap className="w-4 h-4 text-primary animate-pulse" />
                      </div>
                      <p className="mt-4 font-mono text-sm text-primary animate-pulse">Running {AGENTS.find(a=>a.id===activeTab)?.name} Agent...</p>
                    </motion.div>
                  )}

                  {result && !isPending && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 h-full font-mono text-sm leading-relaxed"
                    >
                      <div className="flex items-center gap-2 text-green-400 mb-6 border-b border-border/30 pb-4">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Analysis complete</span>
                      </div>
                      <pre className="whitespace-pre-wrap break-words text-gray-300">
                        {result.result}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
