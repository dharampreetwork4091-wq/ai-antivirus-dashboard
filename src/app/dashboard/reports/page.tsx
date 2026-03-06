"use client";

import { useState, useEffect } from "react";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Button } from "@/components/ui/button";
import { Download, FileText, Filter, TrendingUp, AlertTriangle, ShieldCheck } from "lucide-react";
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip,
  BarChart as RechartsBarChart, Bar as RechartsBar, XAxis, YAxis, CartesianGrid, AreaChart, Area
} from "recharts";

const MONTHLY_STATS = [
  { month: 'Jan', detections: 45, resolved: 42 },
  { month: 'Feb', detections: 52, resolved: 50 },
  { month: 'Mar', detections: 38, resolved: 38 },
  { month: 'Apr', detections: 65, resolved: 60 },
  { month: 'May', detections: 48, resolved: 48 },
  { month: 'Jun', detections: 72, resolved: 68 },
];

const SEVERITY_DATA = [
  { name: 'Critical', value: 15, color: '#ff3d5a' },
  { name: 'Suspicious', value: 35, color: '#9ef01a' },
  { name: 'Low Risk', value: 50, color: '#00f5d4' },
];

export default function ReportsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-headline text-primary uppercase leading-none">Security Reports</h2>
          <p className="text-xs font-code text-muted-foreground mt-1">
            PERIOD: LAST 30 DAYS | GENERATED: {mounted ? new Date().toLocaleDateString() : "--/--/----"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="font-headline text-[10px] uppercase">
            <Filter className="w-3 h-3 mr-2" /> Filter
          </Button>
          <Button className="bg-primary text-background hover:bg-primary/90 font-headline text-[10px] uppercase">
            <Download className="w-3 h-3 mr-2" /> Export PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CyberCard variant="primary" title="Detection Efficiency">
          <div className="text-center py-4">
            <TrendingUp className="w-12 h-12 text-primary mx-auto mb-2" />
            <p className="text-3xl font-headline tracking-tighter">98.2%</p>
            <p className="text-[10px] font-code text-muted-foreground uppercase">Threat Block Rate</p>
          </div>
        </CyberCard>
        <CyberCard variant="danger" title="Avg. Response Time">
          <div className="text-center py-4">
            <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-2" />
            <p className="text-3xl font-headline tracking-tighter">4.2m</p>
            <p className="text-[10px] font-code text-muted-foreground uppercase">Mean Time To Remediate</p>
          </div>
        </CyberCard>
        <CyberCard variant="accent" title="Compliance Score">
          <div className="text-center py-4">
            <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-2" />
            <p className="text-3xl font-headline tracking-tighter">A+</p>
            <p className="text-[10px] font-code text-muted-foreground uppercase">Security Posture Grade</p>
          </div>
        </CyberCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CyberCard title="Monthly Detection vs Resolution">
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="month" stroke="#8b949e" fontSize={10} fontStyle="italic" />
                <YAxis stroke="#8b949e" fontSize={10} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#111927', borderColor: '#00f5d4' }} />
                <Area type="monotone" dataKey="detections" stroke="#ff3d5a" fill="#ff3d5a" fillOpacity={0.1} />
                <Area type="monotone" dataKey="resolved" stroke="#00f5d4" fill="#00f5d4" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CyberCard>

        <CyberCard title="Threat Severity Mix">
          <div className="h-[300px] w-full flex flex-col md:flex-row items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SEVERITY_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {SEVERITY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 w-full md:w-1/3 p-4">
              {SEVERITY_DATA.map(item => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] font-headline uppercase text-muted-foreground">{item.name}</span>
                  <span className="text-xs font-code ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </CyberCard>
      </div>

      <CyberCard title="Recent Incident Summaries" subtitle="AI-Generated executive overviews">
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-4 bg-muted/30 border border-border/50 rounded-lg flex gap-4">
              <FileText className="w-6 h-6 text-primary shrink-0" />
              <div>
                <h4 className="text-xs font-headline uppercase text-foreground mb-1">INCIDENT_REPORT_2024_0{i}</h4>
                <p className="text-[11px] text-muted-foreground font-code line-clamp-2">
                  Summary analysis of detected brute force attempts targeting sales terminal nodes. Threat was neutralized within 120 seconds of detection. AI classified as High Confidence anomaly.
                </p>
              </div>
              <Button variant="link" className="text-primary text-[10px] font-headline uppercase ml-auto">View Full</Button>
            </div>
          ))}
        </div>
      </CyberCard>
    </div>
  );
}