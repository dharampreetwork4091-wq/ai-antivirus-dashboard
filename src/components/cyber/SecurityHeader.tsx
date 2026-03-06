
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Activity, Bell, History, ShieldCheck, FileText, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: Activity },
  { name: "Devices", href: "/dashboard/monitoring", icon: Shield },
  { name: "Alerts", href: "/dashboard/alerts", icon: Bell },
  { name: "Incidents", href: "/dashboard/incidents", icon: History },
  { name: "Policies", href: "/dashboard/policies", icon: ShieldCheck },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
];

export function SecurityHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-background/80 backdrop-blur-xl border-b border-primary/20 flex items-center px-6 justify-between">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary/10 border border-primary flex items-center justify-center rounded group-hover:bg-primary group-hover:text-background transition-all">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-headline text-lg leading-none tracking-tight text-primary">SENTINEL AI</h1>
            <p className="text-[9px] font-code text-muted-foreground uppercase tracking-widest">Advanced Threat Monitor</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-md flex items-center gap-2 text-xs font-headline uppercase tracking-tight transition-all",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20" 
                    : "text-muted-foreground hover:text-primary hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex flex-col items-end mr-4">
          <span className="text-[10px] font-code text-accent uppercase">Uplink Stable</span>
          <span className="text-[9px] font-code text-muted-foreground">LATENCY: 12ms</span>
        </div>
        <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-white/5 transition-colors relative">
          <Settings className="w-5 h-5 text-muted-foreground" />
        </button>
        <button className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-muted border border-border hover:border-primary transition-all">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xs font-headline uppercase hidden sm:inline">Admin</span>
        </button>
      </div>
    </header>
  );
}
