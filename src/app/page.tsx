
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, Lock, Terminal, Cpu, Globe, Zap, Activity, ShieldCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Background VFX */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_var(--accent)_35%,_var(--background)_70%,_var(--background)_100%)] opacity-10" />
        <div className="data-grid absolute inset-0 opacity-10" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-4 border-b border-primary/10 bg-background/50 backdrop-blur-md">
        <div className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary/10 border border-primary flex items-center justify-center rounded transition-all group-hover:bg-primary group-hover:text-background">
            <Shield className="w-5 h-5" />
          </div>
          <h1 className="font-headline text-lg text-primary tracking-tighter">SENTINEL AI</h1>
        </div>
        <div className="hidden md:flex items-center gap-8 text-[10px] font-headline uppercase tracking-widest text-muted-foreground">
          <a href="#features" className="hover:text-primary transition-colors">Capabilities</a>
          <a href="#security" className="hover:text-primary transition-colors">Protocol</a>
          <a href="#network" className="hover:text-primary transition-colors">Network</a>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-background font-headline text-[10px] uppercase h-9">
            Login Console
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-headline uppercase">
              <Zap className="w-3 h-3" /> System Status: Online
            </div>
            <h2 className="text-5xl md:text-7xl font-headline leading-tight tracking-tighter text-white">
              ADVANCED <br />
              <span className="text-primary glitch-text">AI DEFENSE</span> <br />
              FOR MODERN SME
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg leading-relaxed font-body">
              Enterprise-grade endpoint protection powered by generative AI. 
              Real-time anomaly detection, automated response, and high-fidelity 
              telemetry monitoring for small to medium enterprises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary text-background hover:bg-primary/90 font-headline uppercase text-xs tracking-tight px-8 py-7 w-full sm:w-auto">
                  Initialize Uplink <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-white/10 text-muted-foreground hover:bg-white/5 font-headline uppercase text-xs tracking-tight px-8 py-7 w-full sm:w-auto">
                Review Protocols
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4 text-[10px] font-code text-muted-foreground uppercase">
              <span className="flex items-center gap-2"><Cpu className="w-4 h-4" /> Neural Core v8.2</span>
              <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> Zero-Trust Architecture</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl border border-primary/20 overflow-hidden shadow-[0_0_50px_rgba(171,44,203,0.15)] bg-card/40 backdrop-blur-sm">
              <div className="bg-muted/50 p-2 flex items-center justify-between border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-accent/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-primary/50" />
                </div>
                <div className="text-[9px] font-code text-muted-foreground uppercase tracking-widest">SENTINEL_DASHBOARD_PREVIEW.EXE</div>
              </div>
              <Image 
                src={heroImage?.imageUrl || "https://picsum.photos/seed/cyber-grid/800/500"} 
                alt="Cyber Dashboard Preview"
                width={800}
                height={500}
                className="w-full h-auto opacity-80"
                data-ai-hint="cybersecurity dashboard"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
            {/* Floating Decorative Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-6 -right-6 p-4 bg-accent/10 border border-accent/20 rounded-lg backdrop-blur-md hidden md:block"
            >
              <Activity className="w-8 h-8 text-accent" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 py-24 px-6 bg-card/20 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h3 className="text-[10px] font-headline text-primary uppercase tracking-[0.4em]">Core Capabilities</h3>
            <h2 className="text-3xl md:text-5xl font-headline tracking-tighter">TOTAL ENDPOINT OMNISCIENCE</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Neural Threat Hunter",
                description: "Generative AI analysis of telemetry patterns to identify zero-day threats before they manifest."
              },
              {
                icon: Activity,
                title: "Live Telemetry Uplink",
                description: "Real-time streaming of device health, network activity, and file modifications across your entire node cluster."
              },
              {
                icon: Terminal,
                title: "Automated Containment",
                description: "Define policies that automatically isolate infected nodes and quarantine malicious processes in milliseconds."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-card/40 border border-white/10 hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-headline mb-3 text-white">{feature.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed font-body">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="security" className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 w-full mb-20">
            {[
              { label: "Uptime Protocol", value: "99.99%" },
              { label: "Threat Latency", value: "<12ms" },
              { label: "Active Nodes", value: "12,400+" },
              { label: "AI Confidence", value: "98.2%" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="text-4xl md:text-5xl font-headline text-white">{stat.value}</p>
                <p className="text-[10px] font-headline text-primary uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="cyber-panel p-12 bg-card/60 max-w-3xl w-full border-primary/20">
            <h2 className="text-2xl md:text-4xl font-headline mb-6 text-white uppercase tracking-tighter">SECURE YOUR INFRASTRUCTURE</h2>
            <p className="text-muted-foreground mb-8 font-body">
              Join thousands of enterprises using Sentinel AI to protect their most critical assets. 
              The next generation of cyber defense is here.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary text-background hover:bg-primary/90 font-headline uppercase text-xs tracking-tight px-12 py-7">
                Initialize Console Access
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/10 bg-background">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-headline text-sm tracking-tighter">SENTINEL AI</span>
          </div>
          <p className="text-[10px] font-code text-muted-foreground uppercase tracking-widest">
            © 2024 SENTINEL DEFENSE PROTOCOL. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 text-[10px] font-headline uppercase tracking-tight text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
