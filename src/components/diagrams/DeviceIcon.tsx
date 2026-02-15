import { Monitor, Server, Router, Wifi } from "lucide-react";

type DeviceType = "pc" | "server" | "switch" | "router";

interface DeviceIconProps {
  type: DeviceType;
  label: string;
  sublabel?: string;
  color?: "dhcp" | "dns" | "default";
  className?: string;
}

const iconMap = {
  pc: Monitor,
  server: Server,
  switch: Wifi,
  router: Router,
};

const colorMap = {
  dhcp: "bg-dhcp-light border-dhcp text-dhcp",
  dns: "bg-dns-light border-dns text-dns",
  default: "bg-muted border-border text-foreground",
};

export default function DeviceIcon({ type, label, sublabel, color = "default", className = "" }: DeviceIconProps) {
  const Icon = iconMap[type];
  const colors = colorMap[color];

  return (
    <div className={`device-card flex flex-col items-center gap-2 border-2 ${colors} ${className}`}>
      <div className="rounded-lg bg-surface-raised p-3 shadow-sm">
        <Icon className="h-8 w-8" />
      </div>
      <span className="font-semibold text-sm text-center">{label}</span>
      {sublabel && <span className="text-xs opacity-70 text-center">{sublabel}</span>}
    </div>
  );
}
