import { Monitor, Server } from "lucide-react";
import StepBadge from "./StepBadge";

interface DoraStepProps {
  step: number;
  title: string;
  subtitle: string;
  direction: "right" | "left";
  castType: string;
}

function DoraStep({ step, title, subtitle, direction, castType }: DoraStepProps) {
  const isRight = direction === "right";

  return (
    <div className="device-card border border-border bg-card flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <StepBadge number={step} color="dhcp" size="lg" />
        <div>
          <div className="font-bold text-foreground">{title}</div>
          <div className="text-xs text-muted-foreground">{subtitle}</div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-4">
        <div className={`flex flex-col items-center gap-1 ${isRight ? "opacity-100" : "opacity-40"}`}>
          <div className="rounded-lg bg-muted p-2">
            <Monitor className="h-6 w-6 text-foreground" />
          </div>
          <span className="text-[10px] font-medium text-muted-foreground">Client</span>
        </div>

        <div className="flex-1 flex flex-col items-center gap-1 relative">
          <span className="text-[10px] font-semibold text-dhcp bg-dhcp-light px-2 py-0.5 rounded-full">
            {castType}
          </span>
          <div className="w-full h-0.5 bg-dhcp rounded-full relative">
            <div className={`absolute top-1/2 -translate-y-1/2 ${isRight ? "right-0" : "left-0"} text-dhcp`}>
              {isRight ? "▶" : "◀"}
            </div>
          </div>
        </div>

        <div className={`flex flex-col items-center gap-1 ${!isRight ? "opacity-100" : "opacity-40"}`}>
          <div className="rounded-lg bg-dhcp-light p-2">
            <Server className="h-6 w-6 text-dhcp" />
          </div>
          <span className="text-[10px] font-medium text-muted-foreground">Serveur</span>
        </div>
      </div>
    </div>
  );
}

export default function DHCPDora() {
  const steps: DoraStepProps[] = [
    { step: 1, title: "DISCOVER", subtitle: "Qui peut me donner une IP ?", direction: "right", castType: "Broadcast" },
    { step: 2, title: "OFFER", subtitle: "Voici 192.168.1.15", direction: "left", castType: "Unicast" },
    { step: 3, title: "REQUEST", subtitle: "J'accepte cette IP", direction: "right", castType: "Broadcast" },
    { step: 4, title: "ACK", subtitle: "IP confirmée, bail démarré", direction: "left", castType: "Unicast" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {steps.map((s) => (
        <DoraStep key={s.step} {...s} />
      ))}
    </div>
  );
}
