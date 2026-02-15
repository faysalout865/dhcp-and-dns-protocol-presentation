import { XCircle, CheckCircle, Monitor, Server, Globe } from "lucide-react";

interface TroubleCase {
  title: string;
  symptom: string;
  icon: React.ReactNode;
  errorDetail: string;
  fix: string;
}

const cases: TroubleCase[] = [
  {
    title: "DHCP KO",
    symptom: "IP 169.254.x.x (APIPA)",
    icon: <Monitor className="h-6 w-6" />,
    errorDetail: "Aucun serveur DHCP trouvé",
    fix: "Vérifier service DHCP + câble",
  },
  {
    title: "DNS mal configuré",
    symptom: "nslookup échoue",
    icon: <Server className="h-6 w-6" />,
    errorDetail: "Timeout ou refus de connexion",
    fix: "Corriger /etc/resolv.conf",
  },
  {
    title: "NXDOMAIN",
    symptom: "Domaine inexistant",
    icon: <Globe className="h-6 w-6" />,
    errorDetail: "Aucun enregistrement A trouvé",
    fix: "Vérifier orthographe du domaine",
  },
];

export default function Troubleshooting() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cases.map((c, i) => (
        <div key={i} className="device-card border-2 border-error bg-error-light flex flex-col gap-3">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="font-bold text-error text-sm">{c.title}</span>
            <XCircle className="h-5 w-5 text-error" />
          </div>

          {/* Icon + error */}
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-surface-raised p-2 shadow-sm relative">
              {c.icon}
              <XCircle className="h-3.5 w-3.5 text-error absolute -top-1 -right-1 bg-surface-raised rounded-full" />
            </div>
            <div>
              <div className="text-xs font-semibold text-foreground">{c.symptom}</div>
              <div className="text-[10px] text-muted-foreground">{c.errorDetail}</div>
            </div>
          </div>

          {/* Fix */}
          <div className="flex items-center gap-2 rounded-lg bg-dns-light p-2 border border-dns/30">
            <CheckCircle className="h-4 w-4 text-dns flex-shrink-0" />
            <span className="text-xs font-medium text-foreground">{c.fix}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
