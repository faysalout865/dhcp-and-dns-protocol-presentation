import { Monitor, Server, Globe } from "lucide-react";
import StepBadge from "./StepBadge";

export default function DHCPDNSCombined() {
  return (
    <div className="flex flex-col gap-4">
      {/* Step 1: DHCP */}
      <div className="device-card border-2 border-dhcp bg-dhcp-light">
        <div className="flex items-center gap-3 mb-3">
          <StepBadge number={1} color="dhcp" size="lg" />
          <div>
            <div className="font-bold text-foreground">DHCP attribue IP + DNS</div>
            <div className="text-xs text-muted-foreground">IP: 192.168.1.15 / DNS: 192.168.1.1</div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className="rounded-lg bg-surface-raised p-2 shadow-sm">
            <Monitor className="h-6 w-6 text-dhcp" />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-16 h-1 bg-dhcp rounded-full animate-pulse-glow" />
            <span className="text-dhcp text-sm">◀▶</span>
            <div className="w-16 h-1 bg-dhcp rounded-full animate-pulse-glow" />
          </div>
          <div className="rounded-lg bg-surface-raised p-2 shadow-sm">
            <Server className="h-6 w-6 text-dhcp" />
          </div>
        </div>
      </div>

      {/* Step 2: DNS */}
      <div className="device-card border-2 border-dns bg-dns-light">
        <div className="flex items-center gap-3 mb-3">
          <StepBadge number={2} color="dns" size="lg" />
          <div>
            <div className="font-bold text-foreground">DNS résout "google.com"</div>
            <div className="text-xs text-muted-foreground">→ 142.250.200.238</div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className="rounded-lg bg-surface-raised p-2 shadow-sm">
            <Monitor className="h-6 w-6 text-dns" />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-16 h-1 bg-dns rounded-full animate-pulse-glow" />
            <span className="text-dns text-sm">▶</span>
            <div className="w-16 h-1 bg-dns rounded-full animate-pulse-glow" />
          </div>
          <div className="rounded-lg bg-surface-raised p-2 shadow-sm">
            <Server className="h-6 w-6 text-dns" />
          </div>
        </div>
      </div>

      {/* Step 3: Connection */}
      <div className="device-card border-2 border-border bg-card">
        <div className="flex items-center gap-3 mb-3">
          <StepBadge number={3} color="dns" size="lg" />
          <div>
            <div className="font-bold text-foreground">Connexion établie</div>
            <div className="text-xs text-muted-foreground">ping / HTTP vers 142.250.200.238</div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className="rounded-lg bg-surface-raised p-2 shadow-sm">
            <Monitor className="h-6 w-6 text-foreground" />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-8 h-1 bg-dhcp rounded-full" />
            <div className="w-8 h-1 bg-dns rounded-full" />
            <span className="text-foreground text-sm">▶</span>
            <div className="w-8 h-1 bg-dns rounded-full" />
            <div className="w-8 h-1 bg-dhcp rounded-full" />
          </div>
          <div className="rounded-lg bg-surface-raised p-2 shadow-sm">
            <Globe className="h-6 w-6 text-dns" />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-6 justify-center text-xs">
        <div className="flex items-center gap-2">
          <span className="w-6 h-1 bg-dhcp rounded-full" />
          <span className="text-muted-foreground">DHCP</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 h-1 bg-dns rounded-full" />
          <span className="text-muted-foreground">DNS</span>
        </div>
      </div>
    </div>
  );
}
