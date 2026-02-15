import { motion } from "framer-motion";
import { Monitor, Server, Database, Building2, Globe, Info, Clock } from "lucide-react";

export default function DNSScene() {
  const towers = [
    { label: "Root Server", icon: Building2, sublabel: ".", note: "13 serveurs racine mondiaux" },
    { label: "TLD Server", icon: Server, sublabel: ".com", note: "Gère les domaines .com, .net…" },
    { label: "Authoritative", icon: Database, sublabel: "google.com", note: "Détient l'enregistrement A final" },
  ];

  return (
    <div className="space-y-4">
      {/* DNS resolution path */}
      <div className="rounded-2xl border border-dns/20 bg-dns/4 p-6 overflow-hidden relative">
        <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full blur-[100px] bg-dns/8" />
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[80px] bg-dns/5" />

        {/* Label */}
        <div className="relative z-10 text-center mb-5">
          <span className="text-[10px] text-dns/60 font-semibold uppercase tracking-[0.2em]">Hiérarchie de résolution</span>
        </div>

        <div className="relative z-10 flex items-start justify-between gap-2 flex-wrap">
          {/* Client */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-2"
          >
            <div className="rounded-xl bg-dns/8 border border-dns/20 p-3 shadow-[inset_0_1px_0_hsl(155,60%,42%,0.08)]">
              <Monitor className="h-7 w-7 text-dns" />
            </div>
            <span className="text-[10px] text-muted-foreground font-medium">Client</span>
            <motion.span
              className="text-[9px] bg-dns/10 text-dns px-2.5 py-1 rounded-full font-mono border border-dns/15"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              "google.com"
            </motion.span>
          </motion.div>

          <AnimatedBeam color="dns" delay={0} />

          {/* DNS hierarchy towers */}
          {towers.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.2 }}
              className="flex flex-col items-center gap-1.5"
            >
              <div className="rounded-xl bg-dns/8 border border-dns/15 p-3 relative shadow-[inset_0_1px_0_hsl(155,60%,42%,0.06)]">
                <t.icon className="h-6 w-6 text-dns" />
                <motion.div
                  className="absolute -inset-1 rounded-xl border border-dns/25"
                  animate={{ opacity: [0, 0.5, 0], scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5 }}
                />
              </div>
              <span className="text-[10px] font-bold text-dns/80">{t.label}</span>
              <span className="text-[9px] text-muted-foreground font-mono">{t.sublabel}</span>
              <span className="text-[8px] text-muted-foreground/60 text-center max-w-[80px] leading-tight">{t.note}</span>
            </motion.div>
          ))}

          <AnimatedBeam color="dns" delay={0.8} reverse />

          {/* Result */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="rounded-xl bg-dns/12 border border-dns/25 p-3 shadow-[0_0_25px_hsl(155,60%,42%,0.12)]">
              <Globe className="h-7 w-7 text-dns" />
            </div>
            <span className="text-[10px] text-muted-foreground font-medium">Résolu ✓</span>
            <span className="text-[9px] bg-dns/12 text-dns px-2.5 py-1 rounded-full font-mono font-bold border border-dns/20">
              142.250.x.x
            </span>
          </motion.div>
        </div>
      </div>

      {/* Types d'enregistrements */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-dns/15 bg-dns/3 p-4"
      >
        <span className="text-[10px] font-bold text-dns uppercase tracking-wider mb-3 block">Types d'enregistrements DNS</span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { type: "A", desc: "Nom → IPv4" },
            { type: "AAAA", desc: "Nom → IPv6" },
            { type: "CNAME", desc: "Alias → Nom" },
            { type: "MX", desc: "Mail serveur" },
          ].map((rec) => (
            <div key={rec.type} className="rounded-lg bg-dns/5 border border-dns/10 p-2.5 text-center">
              <span className="text-sm font-black text-dns">{rec.type}</span>
              <p className="text-[9px] text-muted-foreground mt-0.5">{rec.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Cache box with TTL */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-dns/20 bg-dns/4 p-5"
      >
        <div className="flex items-start gap-4">
          <motion.div
            className="rounded-xl bg-dns/12 border border-dns/25 p-3 flex-shrink-0"
            animate={{ boxShadow: ["0 0 0px hsl(155,60%,42%,0)", "0 0 25px hsl(155,60%,42%,0.35)", "0 0 0px hsl(155,60%,42%,0)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Database className="h-6 w-6 text-dns" />
          </motion.div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-bold text-dns">Cache DNS (TTL)</span>
              <Clock className="h-3.5 w-3.5 text-dns/50" />
            </div>
            <p className="text-[11px] text-foreground/50 leading-relaxed mb-3">
              Les réponses DNS sont stockées en cache local. Le TTL (Time To Live) définit la durée de validité.
              Un cache actif réduit le temps de réponse de ~40ms à ~1ms.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-dns/8 border border-dns/15 p-2.5">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-dns shadow-[0_0_6px_hsl(155,60%,42%,0.5)]" />
                  <span className="text-[10px] font-bold text-dns">Cache ON</span>
                </div>
                <p className="text-[9px] text-muted-foreground">Réponse: ~1ms</p>
              </div>
              <div className="rounded-lg bg-muted/20 border border-border/20 p-2.5">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                  <span className="text-[10px] font-bold text-muted-foreground">Cache OFF</span>
                </div>
                <p className="text-[9px] text-muted-foreground">Réponse: ~40ms</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-[9px] text-dns/60 font-medium">TTL restant</span>
              <div className="flex-1 h-2 rounded-full bg-dns/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-dns to-dns/50 rounded-full"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 10, repeat: Infinity }}
                />
              </div>
              <span className="text-[9px] text-muted-foreground font-mono">300s</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function AnimatedBeam({ color, delay, reverse }: { color: "dns" | "dhcp"; delay: number; reverse?: boolean }) {
  const hue = color === "dns" ? "155,60%,42%" : "215,85%,50%";
  return (
    <div className="relative w-6 h-1 hidden sm:block self-center mt-6">
      <div className="absolute inset-0 rounded-full" style={{ background: `hsl(${hue},0.12)` }} />
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full"
        style={{ background: `hsl(${hue})`, boxShadow: `0 0 10px hsl(${hue},0.6)` }}
        animate={{ x: reverse ? [16, 0] : [0, 16], opacity: [0, 1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay, ease: "easeInOut" }}
      />
    </div>
  );
}
