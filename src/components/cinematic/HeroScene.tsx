import { motion } from "framer-motion";
import { Network, Wifi, Server, Monitor, Globe, Shield, Zap } from "lucide-react";

const floatAnimation = {
  y: [0, -10, 0],
  transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
};

const glowPulse = {
  opacity: [0.3, 1, 0.3],
  scale: [0.95, 1.08, 0.95],
  transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
};

export default function HeroScene() {
  return (
    <div className="relative w-full min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[hsl(220,30%,4%)] via-[hsl(220,25%,8%)] to-[hsl(220,20%,6%)]">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(215,85%,50%,0.3) 1px, transparent 1px),
            linear-gradient(90deg, hsl(215,85%,50%,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Radial glow center */}
      <div className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, hsl(215,85%,50%,0.06), transparent)"
        }}
      />

      {/* Glow orbs */}
      <motion.div
        className="absolute top-[20%] left-[15%] w-80 h-80 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, hsl(215,85%,50%,0.25), transparent)" }}
        animate={glowPulse}
      />
      <motion.div
        className="absolute bottom-[20%] right-[15%] w-64 h-64 rounded-full blur-[100px]"
        style={{ background: "radial-gradient(circle, hsl(155,60%,42%,0.2), transparent)" }}
        animate={{ ...glowPulse, transition: { ...glowPulse.transition, delay: 1.2 } }}
      />
      <motion.div
        className="absolute top-[40%] right-[30%] w-48 h-48 rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, hsl(260,60%,50%,0.15), transparent)" }}
        animate={{ ...glowPulse, transition: { ...glowPulse.transition, delay: 0.6 } }}
      />

      {/* Floating network architecture */}
      <div className="relative z-10 flex items-end gap-6 md:gap-12 mb-12">
        {/* Client */}
        <motion.div animate={floatAnimation} className="flex flex-col items-center gap-3">
          <div className="relative">
            <div className="rounded-2xl bg-[hsl(215,85%,50%,0.12)] border border-[hsl(215,85%,50%,0.25)] p-5 backdrop-blur-md shadow-[0_0_40px_hsl(215,85%,50%,0.15),inset_0_1px_0_hsl(215,85%,50%,0.1)]">
              <Monitor className="h-10 w-10 text-dhcp" />
            </div>
            <motion.div
              className="absolute -inset-1 rounded-2xl border border-dhcp/20"
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
          <span className="text-[11px] font-semibold text-dhcp/70 tracking-wider uppercase">Client</span>
        </motion.div>

        <DataLine color="dhcp" delay={0} />

        {/* Switch */}
        <motion.div animate={{ ...floatAnimation, transition: { ...floatAnimation.transition, delay: 0.4 } }} className="flex flex-col items-center gap-3">
          <div className="rounded-2xl bg-[hsl(220,10%,20%,0.3)] border border-[hsl(220,10%,50%,0.15)] p-5 backdrop-blur-md shadow-[0_0_25px_hsl(220,10%,30%,0.1),inset_0_1px_0_hsl(220,10%,50%,0.08)]">
            <Wifi className="h-10 w-10 text-muted-foreground/70" />
          </div>
          <span className="text-[11px] font-semibold text-muted-foreground/50 tracking-wider uppercase">Switch</span>
        </motion.div>

        <DataLine color="dns" delay={0.3} />

        {/* Server */}
        <motion.div animate={{ ...floatAnimation, transition: { ...floatAnimation.transition, delay: 0.8 } }} className="flex flex-col items-center gap-3">
          <div className="relative">
            <div className="rounded-2xl bg-[hsl(155,60%,42%,0.12)] border border-[hsl(155,60%,42%,0.25)] p-5 backdrop-blur-md shadow-[0_0_40px_hsl(155,60%,42%,0.15),inset_0_1px_0_hsl(155,60%,42%,0.1)]">
              <Server className="h-10 w-10 text-dns" />
            </div>
            <motion.div
              className="absolute -inset-1 rounded-2xl border border-dns/20"
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
          </div>
          <span className="text-[11px] font-semibold text-dns/70 tracking-wider uppercase">Serveur</span>
        </motion.div>

        <DataLine color="dns" delay={0.6} />

        {/* Internet */}
        <motion.div animate={{ ...floatAnimation, transition: { ...floatAnimation.transition, delay: 1.2 } }} className="flex flex-col items-center gap-3">
          <div className="rounded-2xl bg-[hsl(260,60%,50%,0.1)] border border-[hsl(260,60%,50%,0.2)] p-5 backdrop-blur-md shadow-[0_0_35px_hsl(260,60%,50%,0.12),inset_0_1px_0_hsl(260,60%,50%,0.08)]">
            <Globe className="h-10 w-10 text-[hsl(260,60%,65%)]" />
          </div>
          <span className="text-[11px] font-semibold text-[hsl(260,60%,60%,0.7)] tracking-wider uppercase">Internet</span>
        </motion.div>
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-10 text-center"
      >
        <div className="flex items-center justify-center gap-4 mb-5">
          <motion.div
            className="rounded-xl bg-dhcp/15 border border-dhcp/25 p-2.5"
            animate={{ boxShadow: ["0 0 0px hsl(215,85%,50%,0)", "0 0 25px hsl(215,85%,50%,0.3)", "0 0 0px hsl(215,85%,50%,0)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Network className="h-7 w-7 text-dhcp" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
            <span className="text-dhcp drop-shadow-[0_0_20px_hsl(215,85%,50%,0.3)]">DHCP</span>
            <span className="text-muted-foreground/30 mx-3 font-light">&</span>
            <span className="text-dns drop-shadow-[0_0_20px_hsl(155,60%,42%,0.3)]">DNS</span>
          </h1>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-muted-foreground/60 text-sm md:text-base tracking-[0.3em] uppercase font-light"
        >
          Comprendre le réseau visuellement
        </motion.p>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-3 mt-6"
        >
          {[
            { icon: Zap, text: "Attribution IP", color: "dhcp" },
            { icon: Globe, text: "Résolution DNS", color: "dns" },
            { icon: Shield, text: "Diagnostic réseau", color: "error" },
          ].map((pill) => (
            <div
              key={pill.text}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium border backdrop-blur-sm ${
                pill.color === "dhcp" ? "border-dhcp/20 text-dhcp/70 bg-dhcp/5" :
                pill.color === "dns" ? "border-dns/20 text-dns/70 bg-dns/5" :
                "border-error/20 text-error/70 bg-error/5"
              }`}
            >
              <pill.icon className="h-3 w-3" />
              {pill.text}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

function DataLine({ color, delay }: { color: "dhcp" | "dns"; delay: number }) {
  const hue = color === "dhcp" ? "215,85%,50%" : "155,60%,42%";
  return (
    <div className="relative w-12 md:w-20 h-0.5 hidden md:block self-center">
      <div className="absolute inset-0 rounded-full" style={{ background: `hsl(${hue},0.15)` }} />
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
        style={{
          background: `radial-gradient(circle, hsl(${hue},0.9), hsl(${hue},0.2))`,
          boxShadow: `0 0 15px hsl(${hue},0.6)`,
        }}
        animate={{ x: [0, 56, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, delay, ease: "easeInOut" }}
      />
    </div>
  );
}
