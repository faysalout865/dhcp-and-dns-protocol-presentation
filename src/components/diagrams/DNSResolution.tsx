import { Monitor, Server, Globe, Database } from "lucide-react";
import StepBadge from "./StepBadge";

export default function DNSResolution() {
  return (
    <div className="flex flex-col gap-6">
      {/* Main flow */}
      <div className="device-card border border-border bg-card">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          {/* PC */}
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-xl bg-muted p-3">
              <Monitor className="h-8 w-8 text-foreground" />
            </div>
            <span className="text-xs font-semibold">PC Client</span>
            <span className="text-[10px] text-muted-foreground">google.com ?</span>
          </div>

          {/* Arrow 1 */}
          <div className="flex flex-col items-center gap-1">
            <StepBadge number={1} color="dns" />
            <div className="flex items-center gap-1">
              <div className="w-12 h-0.5 bg-dns rounded-full" />
              <span className="text-dns">▶</span>
            </div>
            <span className="text-[10px] text-dns font-medium">Requête DNS</span>
          </div>

          {/* DNS Server */}
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-xl bg-dns-light p-3">
              <Server className="h-8 w-8 text-dns" />
            </div>
            <span className="text-xs font-semibold">Serveur DNS</span>
            <span className="text-[10px] text-muted-foreground">192.168.1.1</span>
          </div>

          {/* Arrow 2 */}
          <div className="flex flex-col items-center gap-1">
            <StepBadge number={2} color="dns" />
            <div className="flex items-center gap-1">
              <span className="text-dns">◀</span>
              <div className="w-12 h-0.5 bg-dns rounded-full" />
            </div>
            <span className="text-[10px] text-dns font-medium">Réponse IP</span>
          </div>

          {/* PC with IP */}
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-xl bg-dns-light p-3">
              <Globe className="h-8 w-8 text-dns" />
            </div>
            <span className="text-xs font-semibold">142.250.x.x</span>
            <span className="text-[10px] text-muted-foreground">Connexion OK</span>
          </div>
        </div>
      </div>

      {/* Cache comparison */}
      <div className="grid grid-cols-2 gap-4">
        <div className="device-card border-2 border-dns bg-dns-light">
          <div className="flex items-center gap-2 mb-2">
            <Database className="h-5 w-5 text-dns" />
            <span className="font-bold text-dns text-sm">Cache ON</span>
          </div>
          <div className="text-xs text-foreground space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-dns">✓</span>
              <span>Réponse immédiate</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-dns">✓</span>
              <span>TTL respecté</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-dns">✓</span>
              <span>Query time: ~1ms</span>
            </div>
          </div>
        </div>

        <div className="device-card border-2 border-muted bg-muted">
          <div className="flex items-center gap-2 mb-2">
            <Database className="h-5 w-5 text-muted-foreground" />
            <span className="font-bold text-muted-foreground text-sm">Cache OFF</span>
          </div>
          <div className="text-xs text-foreground space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">→</span>
              <span>Requête upstream</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">→</span>
              <span>Résolution complète</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">→</span>
              <span>Query time: ~40ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
