import { motion } from "framer-motion";
import { Monitor, Server, Globe, CheckCircle, Info } from "lucide-react";

export default function FinalScene() {
  const steps = [
    {
      num: 1,
      label: "DHCP",
      desc: "Attribution IP",
      color: "dhcp",
      hue: "215,85%,50%",
      icon: Server,
      detail: "Le serveur DHCP attribue IP, masque, passerelle et adresse DNS au client.",
    },
    {
      num: 2,
      label: "DNS",
      desc: "Résolution nom",
      color: "dns",
      hue: "155,60%,42%",
      icon: Server,
      detail: "Le client interroge le DNS pour traduire google.com en 142.250.x.x.",
    },
    {
      num: 3,
      label: "HTTP",
      desc: "Connexion web",
      color: "connection",
      hue: "260,60%,50%",
      icon: Globe,
      detail: "Le navigateur établit une connexion TCP/HTTP vers l'IP résolue.",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Flow visual */}
      <div className="rounded-2xl border border-[hsl(260,60%,50%,0.15)] bg-[hsl(260,60%,50%,0.02)] p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[100px] bg-[hsl(260,60%,50%,0.06)]" />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full blur-[80px] bg-dhcp/5" />

        <div className="relative z-10">
          {/* PC config display */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="rounded-xl bg-dhcp/8 border border-dhcp/20 p-3 shadow-[inset_0_1px_0_hsl(215,85%,50%,0.06)]">
              <Monitor className="h-8 w-8 text-dhcp" />
            </div>
            <div className="rounded-xl bg-muted/20 border border-border/20 p-3 font-mono text-[10px] space-y-0.5">
              <div><span className="text-muted-foreground">IP:</span> <span className="text-dhcp font-bold">192.168.1.15</span></div>
              <div><span className="text-muted-foreground">Masque:</span> <span className="text-foreground/60">255.255.255.0</span></div>
              <div><span className="text-muted-foreground">Gateway:</span> <span className="text-foreground/60">192.168.1.1</span></div>
              <div><span className="text-muted-foreground">DNS:</span> <span className="text-dns font-bold">192.168.1.1</span></div>
            </div>
          </motion.div>

          {/* 3-step flow */}
          <div className="space-y-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex items-center gap-3"
              >
                <span
                  className="step-badge !w-8 !h-8 !min-w-[2rem] text-xs font-black text-primary-foreground shadow-lg"
                  style={{ background: `hsl(${s.hue})`, boxShadow: `0 0 15px hsl(${s.hue},0.4)` }}
                >
                  {s.num}
                </span>

                <div className="flex-1 flex items-center gap-3">
                  {/* Beam */}
                  <div className="relative w-12 h-0.5 hidden sm:block">
                    <div className="absolute inset-0 rounded-full" style={{ background: `hsl(${s.hue},0.15)` }} />
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-1 rounded-full"
                      style={{ background: `hsl(${s.hue})`, boxShadow: `0 0 8px hsl(${s.hue},0.5)` }}
                      animate={{ x: [0, 36], opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                    />
                  </div>

                  <div className="rounded-lg p-2 border" style={{ borderColor: `hsl(${s.hue},0.15)`, background: `hsl(${s.hue},0.05)` }}>
                    <s.icon className="h-4 w-4" style={{ color: `hsl(${s.hue})` }} />
                  </div>

                  <div className="flex-1">
                    <span className="text-xs font-bold" style={{ color: `hsl(${s.hue})` }}>{s.label} — {s.desc}</span>
                    <p className="text-[9px] text-muted-foreground leading-relaxed">{s.detail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Connected badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, type: "spring" }}
        className="flex justify-center"
      >
        <div className="inline-flex items-center gap-3 rounded-2xl bg-dns/8 border border-dns/25 px-8 py-4 shadow-[0_0_40px_hsl(155,60%,42%,0.12)]">
          <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>
            <CheckCircle className="h-6 w-6 text-dns" />
          </motion.div>
          <div>
            <span className="font-black text-dns text-base tracking-wide block">CONNECTED ✅</span>
            <span className="text-[10px] text-muted-foreground">Navigation web fonctionnelle</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
