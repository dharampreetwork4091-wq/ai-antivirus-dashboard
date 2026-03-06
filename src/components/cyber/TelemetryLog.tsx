
"use client";

import { useEffect, useState, useRef } from "react";
import { TelemetryEvent } from "@/app/lib/types";
import { generateTelemetry } from "@/app/lib/mock-data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export function TelemetryLog({ deviceId }: { deviceId?: string }) {
  const [logs, setLogs] = useState<TelemetryEvent[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = generateTelemetry(deviceId || "global");
      setLogs((prev) => [newLog, ...prev].slice(0, 50));
    }, 2000);

    return () => clearInterval(interval);
  }, [deviceId]);

  return (
    <div className="cyber-panel bg-black/90 h-[400px] flex flex-col font-code text-[11px] leading-tight">
      <div className="bg-muted px-3 py-1 flex items-center justify-between border-b border-border/50">
        <span className="text-muted-foreground uppercase text-[10px] font-headline">Live Telemetry Stream</span>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-accent" />
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
      </div>
      <ScrollArea className="flex-1 p-2">
        <div className="space-y-1">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-2 group hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-primary pl-1">
              <span className="text-muted-foreground shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
              <span className={cn("shrink-0 uppercase", 
                log.threat_status === 'Malware' ? 'text-destructive font-bold' : 
                log.threat_status === 'Suspicious' ? 'text-accent' : 'text-primary'
              )}>
                {log.threat_status}
              </span>
              <span className="text-foreground shrink-0">[{log.process_name}]</span>
              <span className="text-muted-foreground truncate">{log.file_activity} | {log.network_activity}</span>
              <span className="ml-auto text-primary/50 shrink-0">SCORE: {log.anomaly_score}</span>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="text-muted-foreground animate-pulse italic">Establishing secure uplink to endpoint...</div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
