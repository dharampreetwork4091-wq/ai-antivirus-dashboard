"use client";

import { useState, useEffect } from "react";
import { MOCK_POLICIES } from "@/app/lib/mock-data";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Zap, Save, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function PoliciesPage() {
  const [policies] = useState(MOCK_POLICIES);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-headline text-primary uppercase leading-none">Security Policies</h2>
          <p className="text-xs font-code text-muted-foreground mt-1">ACTIVE_PROFILES: {policies.length} | ENFORCEMENT: HYBRID</p>
        </div>
        <Button className="bg-primary text-background hover:bg-primary/90 font-headline text-[10px] uppercase">
          <Plus className="w-3 h-3 mr-2" /> New Policy
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {policies.map((policy, i) => (
          <motion.div
            key={policy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <CyberCard variant={policy.mode === 'Strict' ? 'primary' : 'default'} className="h-full">
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center border",
                    policy.mode === 'Strict' ? "bg-primary/10 border-primary/20" : "bg-muted border-border"
                  )}>
                    <ShieldCheck className={cn("w-6 h-6", policy.mode === 'Strict' ? "text-primary" : "text-muted-foreground")} />
                  </div>
                  <div>
                    <h3 className="font-headline text-lg uppercase">{policy.name}</h3>
                    <p className="text-[10px] font-code text-muted-foreground uppercase tracking-widest">{policy.mode} PROTECTION MODE</p>
                  </div>
                </div>
                <div className={cn(
                  "px-2 py-1 rounded text-[9px] font-headline uppercase",
                  policy.alert_level === 'High' ? "bg-destructive/10 text-destructive border border-destructive/20" : "bg-accent/10 text-accent border border-accent/20"
                )}>
                  {policy.alert_level} Priority
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-headline uppercase">
                    <span className="text-muted-foreground">Anomaly Sensitivity Threshold</span>
                    <span className="text-primary">{policy.anomaly_threshold}%</span>
                  </div>
                  <Slider 
                    defaultValue={[policy.anomaly_threshold]} 
                    max={100} 
                    step={1} 
                    className="py-4"
                  />
                  <p className="text-[9px] font-code text-muted-foreground italic">
                    Lower values increase sensitivity, potentially leading to more false positives.
                  </p>
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 border border-border/50 rounded-lg">
                  <div className="flex gap-3 items-center">
                    <Zap className={cn("w-5 h-5", policy.auto_quarantine ? "text-accent" : "text-muted-foreground")} />
                    <div>
                      <p className="text-[11px] font-headline uppercase">Auto-Quarantine</p>
                      <p className="text-[10px] font-code text-muted-foreground">Instantly isolate detected threats</p>
                    </div>
                  </div>
                  <Switch checked={policy.auto_quarantine} />
                </div>

                <div className="pt-4 flex justify-end gap-2">
                  <Button variant="outline" size="sm" className="font-headline text-[10px] uppercase h-8">
                    View Nodes
                  </Button>
                  <Button variant="secondary" size="sm" className="font-headline text-[10px] uppercase h-8 border border-primary/20">
                    <Save className="w-3 h-3 mr-2 text-primary" /> Update Policy
                  </Button>
                </div>
              </div>
            </CyberCard>
          </motion.div>
        ))}

        <CyberCard className="border-dashed border-2 flex flex-col items-center justify-center min-h-[300px] opacity-60 hover:opacity-100 transition-opacity cursor-pointer group">
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-muted-foreground flex items-center justify-center mb-4 group-hover:border-primary transition-colors">
            <Plus className="w-8 h-8 text-muted-foreground group-hover:text-primary" />
          </div>
          <p className="font-headline text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary">Create Custom Policy</p>
        </CyberCard>
      </div>
    </div>
  );
}
