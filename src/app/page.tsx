
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, Lock, Terminal, Cpu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen relative flex items-center justify-center overflow-hidden p-4 bg-background">
      {/* Background VFX */}
      <div className="absolute inset-0 z-0">
        <div className="data-grid absolute inset-0 opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-destructive/5 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 border border-primary mb-6 relative group cursor-pointer overflow-hidden">
            <div className="scanline" />
            <Shield className="w-10 h-10 text-primary transition-transform group-hover:scale-110" />
          </div>
          <h1 className="text-4xl font-headline tracking-tighter mb-2 text-primary">SENTINEL AI</h1>
          <p className="text-muted-foreground font-code text-xs uppercase tracking-[0.3em]">Advanced Cyber Defense Console</p>
        </div>

        <div className="cyber-panel p-8 bg-card/60">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-headline text-muted-foreground uppercase tracking-widest">User ID</label>
              <div className="relative">
                <Input 
                  type="text" 
                  placeholder="OPERATOR_X82" 
                  className="bg-muted/50 border-border focus:border-primary font-code uppercase"
                  defaultValue="ADMIN_SENTINEL"
                />
                <Terminal className="absolute right-3 top-2.5 w-4 h-4 text-muted-foreground/50" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-headline text-muted-foreground uppercase tracking-widest">Security Token</label>
              <div className="relative">
                <Input 
                  type="password" 
                  placeholder="••••••••••••" 
                  className="bg-muted/50 border-border focus:border-primary font-code"
                  defaultValue="SECURE_PHRASE"
                />
                <Lock className="absolute right-3 top-2.5 w-4 h-4 text-muted-foreground/50" />
              </div>
            </div>

            <Link href="/dashboard" className="block w-full">
              <Button className="w-full bg-primary text-background hover:bg-primary/90 font-headline uppercase tracking-tight py-6">
                Initialize Uplink
              </Button>
            </Link>

            <div className="flex items-center justify-between text-[10px] font-code text-muted-foreground">
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> NODE-82_EU_CENTRAL</span>
              <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> ENCRYPTED: AES-256</span>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[10px] font-code text-muted-foreground/50 max-w-xs mx-auto">
            This system is for authorized users only. All activity is logged and analyzed by the Sentinel AI core.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
