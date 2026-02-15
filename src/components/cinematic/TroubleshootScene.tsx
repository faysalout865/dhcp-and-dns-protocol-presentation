import { motion } from "framer-motion";
import { XCircle, CheckCircle, Monitor, Server, Globe, AlertTriangle, Info } from "lucide-react";

const cases = [
  {
    title: "DHCP KO — APIPA",
    symptom: "169.254.x.x",
    icon: Monitor,
    cause: "Le client n'a reçu aucune réponse DHCP. Windows/Linux attribue une adresse APIPA (169.254.x.x) par défaut.",
    fixes: ["Vérifier que le service DHCP est démarré", "Contrôler la connectivité réseau (câble/switch)", "Vérifier le scope DHCP (pool épuisé ?)"],
    command: "sudo systemctl status isc-dhcp-server",
  },
  {
    title: "DNS mal configuré",
    symptom: "nslookup timeout",
    icon: Server,
    cause: "Le serveur DNS configuré dans resolv.conf est injoignable ou ne répond pas aux requêtes.",
    fixes: ["Vérifier /etc/resolv.conf", "Tester avec un DNS public (8.8.8.8)", "Contrôler le firewall (port 53 UDP)"],
    command: "nslookup google.com 8.8.8.8",
  },
  {
    title: "NXDOMAIN",
    symptom: "Domaine inexistant",
    icon: Globe,
    cause: "Le DNS a bien répondu, mais le domaine demandé n'existe dans aucune zone. Erreur de frappe fréquente.",
    fixes: ["Vérifier l'orthographe du domaine", "Tester avec dig pour voir le status", "Vérifier la zone DNS si domaine interne"],
    command: "dig domaine.test +short",
  },
];

export default function TroubleshootScene() {
  return (
    <div className="space-y-3">
      {cases.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          className="rounded-2xl border border-error/20 bg-error/3 p-5 relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] bg-error/6" />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                className="rounded-xl bg-error/10 border border-error/20 p-2"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              >
                <AlertTriangle className="h-5 w-5 text-error" />
              </motion.div>
              <div className="flex-1">
                <span className="font-bold text-error text-sm">{c.title}</span>
                <p className="text-[10px] text-muted-foreground font-mono">{c.symptom}</p>
              </div>
              <XCircle className="h-5 w-5 text-error/50" />
            </div>

            {/* Cause */}
            <div className="rounded-xl bg-error/5 border border-error/10 p-3 mb-3">
              <div className="flex items-start gap-2">
                <Info className="h-3.5 w-3.5 text-error/60 flex-shrink-0 mt-0.5" />
                <p className="text-[10px] text-foreground/60 leading-relaxed">{c.cause}</p>
              </div>
            </div>

            {/* Command */}
            <div className="rounded-lg bg-[hsl(220,20%,8%)] border border-border/20 px-3 py-2 mb-3 font-mono">
              <span className="text-[9px] text-muted-foreground">$ </span>
              <span className="text-[10px] text-dns/80">{c.command}</span>
            </div>

            {/* Fixes */}
            <div className="rounded-xl bg-dns/5 border border-dns/15 p-3">
              <span className="text-[9px] text-dns font-bold uppercase tracking-wider mb-2 block">Solutions</span>
              <ul className="space-y-1">
                {c.fixes.map((fix, j) => (
                  <li key={j} className="flex items-start gap-2 text-[10px] text-foreground/60">
                    <CheckCircle className="h-3 w-3 text-dns flex-shrink-0 mt-0.5" />
                    {fix}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
