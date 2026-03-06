"use client";

import { useState, useEffect } from "react";
import { MOCK_DEVICES } from "@/app/lib/mock-data";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Monitor, Terminal, Shield, MoreHorizontal, ShieldAlert, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function MonitoringPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredDevices = MOCK_DEVICES.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.ip_address.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline text-primary uppercase leading-none">Endpoint Monitoring</h2>
          <p className="text-xs font-code text-muted-foreground mt-1">TOTAL_NODES: {MOCK_DEVICES.length} | ACTIVE: {MOCK_DEVICES.filter(d => d.status === 'Online').length}</p>
        </div>
        <div className="relative w-full md:w-96">
          <Input 
            placeholder="Search device by name or IP..." 
            className="bg-card/50 border-border pl-10 focus:ring-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDevices.map((device, i) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <CyberCard 
              variant={device.risk_score > 70 ? 'danger' : device.risk_score > 40 ? 'accent' : 'default'}
              className="relative overflow-hidden group h-full flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center border",
                    device.risk_score > 70 ? "bg-destructive/10 border-destructive/20" : "bg-primary/10 border-primary/20"
                  )}>
                    <Monitor className={cn("w-6 h-6", device.risk_score > 70 ? "text-destructive" : "text-primary")} />
                  </div>
                  <div>
                    <h3 className="font-headline text-sm uppercase group-hover:text-primary transition-colors">{device.name}</h3>
                    <p className="text-[10px] font-code text-muted-foreground">{device.ip_address}</p>
                  </div>
                </div>
                <Badge variant={device.status === 'Online' ? 'outline' : 'secondary'} className={device.status === 'Online' ? 'border-accent text-accent' : ''}>
                  {device.status}
                </Badge>
              </div>

              <div className="space-y-4 mb-6 flex-1">
                <div className="flex items-center justify-between text-[10px] font-code">
                  <span className="text-muted-foreground uppercase">OS PLATFORM</span>
                  <span className="text-foreground">{device.os}</span>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-headline uppercase">
                    <span className="text-muted-foreground">Anomaly Risk Score</span>
                    <span className={cn(
                      device.risk_score > 70 ? "text-destructive" : device.risk_score > 40 ? "text-accent" : "text-primary"
                    )}>{device.risk_score}/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${device.risk_score}%` }}
                      className={cn(
                        "h-full rounded-full",
                        device.risk_score > 70 ? "bg-destructive" : device.risk_score > 40 ? "bg-accent" : "bg-primary"
                      )}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[10px] font-code text-muted-foreground">
                   <span className="flex items-center gap-1">
                     <Cpu className="w-3 h-3" /> 
                     CPU: {mounted ? Math.floor((i * 13) % 20) + 2 : "--"}%
                   </span>
                   <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> POLICY: {device.policy_id}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-auto">
                <Button variant="outline" size="sm" className="font-headline text-[10px] uppercase h-8">
                  <Terminal className="w-3 h-3 mr-2" /> Logs
                </Button>
                <Button variant="outline" size="sm" className="font-headline text-[10px] uppercase h-8 hover:bg-destructive hover:text-white">
                  <ShieldAlert className="w-3 h-3 mr-2" /> Isolate
                </Button>
              </div>
            </CyberCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}