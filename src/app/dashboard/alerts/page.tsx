"use client";

import { useState, useEffect } from "react";
import { MOCK_ALERTS } from "@/app/lib/mock-data";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Info, CheckCircle, Clock, Trash2, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { genaiThreatExplanation, GenaiThreatExplanationOutput } from "@/ai/flows/genai-threat-explanation-flow";
import { cn } from "@/lib/utils";

export default function AlertsPage() {
  const [explainingId, setExplainingId] = useState<string | null>(null);
  const [explanations, setExplanations] = useState<Record<string, GenaiThreatExplanationOutput>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleExplain = async (alert: typeof MOCK_ALERTS[0]) => {
    if (explanations[alert.id]) return;
    setExplainingId(alert.id);
    try {
      const result = await genaiThreatExplanation({
        anomalyDetails: alert.description,
        threatType: alert.threat_type,
        severity: alert.severity,
        riskScore: alert.severity === 'Critical Malware' ? 92 : 55,
        device_id: alert.device_id,
        timestamp: alert.timestamp,
        currentThreatStatus: 'Suspicious'
      });
      setExplanations(prev => ({ ...prev, [alert.id]: result }));
    } catch (e) {
      console.error(e);
    } finally {
      setExplainingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-headline text-primary uppercase leading-none">Security Alerts</h2>
          <p className="text-xs font-code text-muted-foreground mt-1">ACTIVE_ALERTS: {MOCK_ALERTS.length}</p>
        </div>
        <Button variant="outline" size="sm" className="font-headline text-[10px] uppercase border-destructive text-destructive">
          <Trash2 className="w-3 h-3 mr-2" /> Clear All
        </Button>
      </div>

      <div className="space-y-4">
        {MOCK_ALERTS.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <CyberCard 
              variant={alert.severity === 'Critical Malware' ? 'danger' : 'accent'}
              className="p-0 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                <div className={cn(
                  "p-6 flex flex-col justify-center items-center w-full md:w-32 text-center border-r border-border/50",
                  alert.severity === 'Critical Malware' ? "bg-destructive/10" : "bg-accent/10"
                )}>
                  <ShieldAlert className={cn("w-10 h-10 mb-2", alert.severity === 'Critical Malware' ? "text-destructive" : "text-primary")} />
                  <span className="text-[9px] font-headline uppercase leading-tight">{alert.severity}</span>
                </div>

                <div className="p-6 flex-1 space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="font-headline text-lg uppercase">{alert.threat_type}</h3>
                    <div className="flex items-center gap-4 text-[10px] font-code text-muted-foreground">
                      <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> {alert.device_id}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> 
                        {mounted ? new Date(alert.timestamp).toLocaleTimeString() : "--:--:--"}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground italic font-code">{alert.description}</p>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="text-[10px] font-headline uppercase h-8"
                      onClick={() => handleExplain(alert)}
                      disabled={explainingId === alert.id}
                    >
                      {explainingId === alert.id ? "Analyzing..." : "AI Intelligence"}
                    </Button>
                    <Button variant="outline" size="sm" className="text-[10px] font-headline uppercase h-8">
                      Quarantine
                    </Button>
                    <Button variant="outline" size="sm" className="text-[10px] font-headline uppercase h-8 text-accent border-accent hover:bg-accent hover:text-background">
                      <CheckCircle className="w-3 h-3 mr-2" /> Resolve
                    </Button>
                  </div>

                  <AnimatePresence>
                    {explanations[alert.id] && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-3"
                      >
                        <div className="flex items-center gap-2 text-primary">
                          <Info className="w-4 h-4" />
                          <span className="text-[10px] font-headline uppercase tracking-widest">Sentinel Core Analysis</span>
                        </div>
                        <p className="text-xs text-foreground leading-relaxed">{explanations[alert.id].explanation}</p>
                        <div className="space-y-1">
                          <span className="text-[9px] font-headline text-accent uppercase">Recommended Actions:</span>
                          <ul className="text-[10px] font-code text-muted-foreground list-disc pl-4 space-y-1">
                            {explanations[alert.id].suggestedNextSteps.map((step, idx) => (
                              <li key={idx}>{step}</li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </CyberCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}