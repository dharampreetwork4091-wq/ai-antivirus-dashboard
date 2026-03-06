
"use client";

import { motion } from "framer-motion";
import { CyberCard } from "@/components/cyber/CyberCard";
import { TelemetryLog } from "@/components/cyber/TelemetryLog";
import { Shield, ShieldAlert, Activity, Heart, ArrowUpRight, ArrowDownRight, Zap } from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
  BarChart, Bar, Cell
} from 'recharts';
import { cn } from "@/lib/utils";

const RISK_HISTORY = [
  { time: '00:00', risk: 12 }, { time: '04:00', risk: 15 }, { time: '08:00', risk: 45 },
  { time: '12:00', risk: 32 }, { time: '16:00', risk: 78 }, { time: '20:00', risk: 22 },
  { time: '23:59', risk: 18 },
];

const THREAT_DISTRIBUTION = [
  { name: 'Malware', value: 4 },
  { name: 'Phishing', value: 12 },
  { name: 'Brute Force', value: 8 },
  { name: 'Anomaly', value: 15 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-headline text-primary uppercase leading-none">Security Overview</h2>
          <p className="text-xs font-code text-muted-foreground mt-1">SYSTEM_STATUS: <span className="text-accent">OPTIMIZED</span> | UPTIME: 99.99%</p>
        </div>
        <div className="flex gap-2">
          <div className="cyber-panel px-4 py-2 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-headline uppercase">Live Monitoring Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Protected Endpoints", value: "42", icon: Shield, trend: "+2", color: "primary" },
          { label: "Active Threats", value: "03", icon: ShieldAlert, trend: "-1", color: "danger" },
          { label: "Quarantined Files", value: "156", icon: Zap, trend: "+12", color: "accent" },
          { label: "Security Health", value: "94%", icon: Heart, trend: "+0.5%", color: "primary" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <CyberCard variant={stat.color as any} className="flex items-center justify-between overflow-hidden">
              <div className="space-y-1">
                <p className="text-[10px] font-headline text-muted-foreground uppercase">{stat.label}</p>
                <p className="text-3xl font-headline tracking-tighter">{stat.value}</p>
                <div className="flex items-center gap-1">
                  {stat.trend.startsWith('+') ? <ArrowUpRight className="w-3 h-3 text-accent" /> : <ArrowDownRight className="w-3 h-3 text-destructive" />}
                  <span className={stat.trend.startsWith('+') ? "text-accent text-[10px] font-code" : "text-destructive text-[10px] font-code"}>{stat.trend}</span>
                </div>
              </div>
              <div className={stat.trend.startsWith('+') ? "p-3 rounded-xl bg-primary/10 border border-primary/20" : "p-3 rounded-xl bg-destructive/10 border border-destructive/20"}>
                <stat.icon className={stat.trend.startsWith('+') ? "w-6 h-6 text-primary" : "w-6 h-6 text-destructive"} />
              </div>
            </CyberCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <CyberCard title="Risk Score Distribution" subtitle="Aggregate risk trends across all enterprise nodes">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={RISK_HISTORY}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f5d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f5d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="time" stroke="#8b949e" fontSize={10} fontStyle="italic" />
                  <YAxis stroke="#8b949e" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111927', borderColor: '#00f5d4', fontSize: '12px', fontFamily: 'JetBrains Mono' }}
                    itemStyle={{ color: '#00f5d4' }}
                  />
                  <Area type="monotone" dataKey="risk" stroke="#00f5d4" fillOpacity={1} fill="url(#colorRisk)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CyberCard>

          <TelemetryLog />
        </div>

        <div className="space-y-6">
          <CyberCard title="Threat Classification" subtitle="Automated AI sorting of detected anomalies">
             <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={THREAT_DISTRIBUTION} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#8b949e" fontSize={10} width={80} />
                  <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#111927', borderColor: '#1f2937', color: '#fff' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {THREAT_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#00f5d4', '#ff3d5a', '#9ef01a', '#fbbf24'][index % 4]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CyberCard>

          <CyberCard title="System Health" variant="accent">
            <div className="space-y-4">
              {[
                { label: "Core AI Engine", status: "Nominal", color: "text-primary" },
                { label: "Telemetry Uplink", status: "Active", color: "text-primary" },
                { label: "Database Sync", status: "In Progress", color: "text-accent" },
                { label: "Threat Database", status: "V.8.2.1", color: "text-muted-foreground" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center border-b border-border/30 pb-2">
                  <span className="text-[10px] font-headline text-muted-foreground uppercase">{item.label}</span>
                  <span className={cn("text-xs font-code", item.color)}>{item.status}</span>
                </div>
              ))}
            </div>
          </CyberCard>

          <CyberCard title="Global Alert Map" className="h-[200px] flex items-center justify-center">
            <div className="text-center">
              <Activity className="w-12 h-12 text-primary/20 mx-auto animate-pulse" />
              <p className="text-[10px] font-headline text-muted-foreground mt-2 uppercase">Rendering Node Clusters...</p>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>
  );
}
