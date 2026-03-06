"use client";

import { useState, useEffect } from "react";
import { MOCK_INCIDENTS } from "@/app/lib/mock-data";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, FileText, CheckCircle, ExternalLink, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { generateIncidentSummary } from "@/ai/flows/incident-summary-flow";
import { cn } from "@/lib/utils";

export default function IncidentsPage() {
  const [incidents] = useState(MOCK_INCIDENTS);
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleGenerateSummary = async (incident: typeof MOCK_INCIDENTS[0]) => {
    if (summaries[incident.incident_id]) return;
    setGeneratingId(incident.incident_id);
    try {
      const result = await generateIncidentSummary({
        incident_id: incident.incident_id,
        device_id: incident.device_id,
        threat_type: incident.threat_type,
        severity: incident.severity,
        detection_time: incident.detection_time,
        response_action: incident.response_action,
        analyst_notes: incident.analyst_notes,
        telemetry_logs: "Critical process 'ransom.exe' attempted to encrypt user directory. Node isolated by policy p1.",
        anomaly_details: "Unusual high-frequency file modification pattern matched known ransomware signature."
      });
      setSummaries(prev => ({ ...prev, [incident.incident_id]: result.summary }));
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingId(null);
    }
  };

  if (!mounted) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-headline text-primary uppercase leading-none">Incident History</h2>
          <p className="text-xs font-code text-muted-foreground mt-1">TOTAL_INCIDENTS: {incidents.length} | UNRESOLVED: {incidents.filter(i => i.status !== 'Resolved').length}</p>
        </div>
      </div>

      <div className="space-y-4">
        {incidents.map((incident, i) => (
          <motion.div
            key={incident.incident_id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <CyberCard variant={incident.severity === 'Critical Malware' ? 'danger' : 'default'} className="p-6">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="font-code text-[10px] border-primary/20 text-primary">
                      {incident.incident_id}
                    </Badge>
                    <span className="text-[10px] font-code text-muted-foreground uppercase">
                      {new Date(incident.detection_time).toLocaleString()}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-headline uppercase mb-1">{incident.threat_type}</h3>
                    <div className="flex items-center gap-2">
                      <ShieldAlert className={cn("w-4 h-4", incident.severity === 'Critical Malware' ? "text-destructive" : "text-accent")} />
                      <span className={cn("text-xs font-headline uppercase", incident.severity === 'Critical Malware' ? "text-destructive" : "text-accent")}>
                        {incident.severity}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3 bg-muted/50 rounded-lg border border-border/50">
                      <p className="text-[10px] font-headline text-muted-foreground uppercase mb-1">Impacted Device</p>
                      <p className="text-xs font-code text-foreground">{incident.device_id}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg border border-border/50">
                      <p className="text-[10px] font-headline text-muted-foreground uppercase mb-1">Response Action</p>
                      <p className="text-xs font-code text-foreground">{incident.response_action}</p>
                    </div>
                  </div>

                  {incident.analyst_notes && (
                    <div className="bg-primary/5 p-3 rounded-lg border border-primary/20 italic">
                      <p className="text-[10px] font-headline text-primary uppercase mb-1">Analyst Notes</p>
                      <p className="text-xs text-muted-foreground">{incident.analyst_notes}</p>
                    </div>
                  )}

                  {summaries[incident.incident_id] ? (
                    <div className="bg-accent/5 p-4 rounded-lg border border-accent/20 space-y-2">
                      <div className="flex items-center gap-2 text-accent">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-[10px] font-headline uppercase tracking-widest">AI Executive Summary</span>
                      </div>
                      <p className="text-xs text-foreground leading-relaxed">{summaries[incident.incident_id]}</p>
                    </div>
                  ) : (
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="w-full md:w-auto h-8 text-[10px] font-headline uppercase"
                      onClick={() => handleGenerateSummary(incident)}
                      disabled={generatingId === incident.incident_id}
                    >
                      {generatingId === incident.incident_id ? "Synthesizing Summary..." : "Generate AI Summary"}
                    </Button>
                  )}
                </div>

                <div className="md:w-48 flex flex-col gap-2 justify-start items-stretch">
                  <div className={cn(
                    "p-4 rounded-lg border text-center space-y-1 mb-2",
                    incident.status === 'Under Investigation' ? "bg-accent/10 border-accent/20 text-accent" : "bg-muted border-border text-muted-foreground"
                  )}>
                    <p className="text-[9px] font-headline uppercase">Current Status</p>
                    <p className="text-sm font-headline uppercase">{incident.status}</p>
                  </div>
                  <Button variant="outline" size="sm" className="font-headline text-[10px] uppercase h-9">
                    <FileText className="w-3 h-3 mr-2" /> Full Report
                  </Button>
                  <Button variant="outline" size="sm" className="font-headline text-[10px] uppercase h-9">
                    <CheckCircle className="w-3 h-3 mr-2" /> Mark Resolved
                  </Button>
                  <Button variant="link" size="sm" className="font-headline text-[10px] uppercase h-9 text-muted-foreground">
                    <ExternalLink className="w-3 h-3 mr-2" /> View Logs
                  </Button>
                </div>
              </div>
            </CyberCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
