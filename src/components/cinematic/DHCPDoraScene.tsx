import { motion } from "framer-motion";
import { Monitor, Server, Radio, ArrowRight, Info } from "lucide-react";

interface DoraFrame {
  step: number;
  name: string;
  description: string;
  cast: "Broadcast" | "Unicast";
  direction: "right" | "left";
  delay: number;
  detail: string;
}

const frames: DoraFrame[] = [
  {
    step: 1, name: "DISCOVER", description: "Qui peut me donner une IP ?",
    cast: "Broadcast", direction: "right", delay: 0,
    detail: "Le client envoie un paquet en broadcast (255.255.255.255) car il ne connaît pas encore le serveur DHCP."
  },
  {
    step: 2, name: "OFFER", description: "Voici une IP disponible",
    cast: "Unicast", direction: "left", delay: 0.15,
    detail: "Le serveur propose une adresse IP libre du pool (scope) avec masque, passerelle et durée du bail."
  },
  {
    step: 3, name: "REQUEST", description: "J'accepte cette offre",
    cast: "Broadcast", direction: "right", delay: 0.3,
    detail: "Le client confirme en broadcast pour informer tous les serveurs DHCP du réseau de son choix."
  },
  {
    step: 4, name: "ACK", description: "Configuration validée",
    cast: "Unicast", direction: "left", delay: 0.45,
    detail: "Le serveur confirme l'attribution. Le bail démarre et le client peut utiliser l'adresse IP."
  },
];

export default function DHCPDoraScene() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {frames.map((f) => (
          <motion.div
            key={f.step}
            initial={{ opacity: 0, scale: 0.93 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: f.delay }}
            className="relative rounded-2xl border border-dhcp/20 bg-[hsl(215,85%,50%,0.04)] p-5 overflow-hidden group hover:border-dhcp/40 transition-colors duration-300"
          >
            {/* Glow bg */}
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-[70px] bg-dhcp/8 group-hover:bg-dhcp/15 transition-all duration-500" />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center gap-2.5 mb-2">
                <span className="step-badge !w-8 !h-8 !min-w-[2rem] text-xs font-black bg-dhcp text-primary-foreground shadow-[0_0_15px_hsl(215,85%,50%,0.5)]">
                  {f.step}
                </span>
                <div className="flex-1">
                  <span className="font-bold text-dhcp text-sm tracking-wide">{f.name}</span>
                  <p className="text-[10px] text-muted-foreground leading-tight">{f.description}</p>
                </div>
                <span className="flex items-center gap-1 text-[9px] text-muted-foreground bg-muted/40 px-2 py-0.5 rounded-full border border-border/30">
                  {f.cast === "Broadcast" ? <Radio className="h-2.5 w-2.5" /> : <ArrowRight className="h-2.5 w-2.5" />}
                  {f.cast}
                </span>
              </div>

              {/* Visual */}
              <div className="flex items-center justify-between gap-2 my-3">
                <div className={`flex flex-col items-center gap-1 transition-opacity ${f.direction === "right" ? "opacity-100" : "opacity-35"}`}>
                  <div className="rounded-xl bg-dhcp/8 border border-dhcp/15 p-2.5 shadow-[inset_0_1px_0_hsl(215,85%,50%,0.08)]">
                    <Monitor className="h-5 w-5 text-dhcp" />
                  </div>
                  <span className="text-[8px] text-muted-foreground font-medium">Client</span>
                </div>

                <div className="flex-1 relative h-8 flex items-center">
                  <div className="absolute inset-x-0 top-1/2 h-px bg-dhcp/15" />
                  <motion.div
                    className="absolute w-5 h-1.5 rounded-full bg-dhcp"
                    style={{ boxShadow: "0 0 12px hsl(215,85%,50%,0.7)" }}
                    animate={{
                      x: f.direction === "right" ? [0, 80] : [80, 0],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: f.delay + 0.5 }}
                  />
                </div>

                <div className={`flex flex-col items-center gap-1 transition-opacity ${f.direction === "left" ? "opacity-100" : "opacity-35"}`}>
                  <div className="rounded-xl bg-dhcp/12 border border-dhcp/20 p-2.5 shadow-[inset_0_1px_0_hsl(215,85%,50%,0.08)]">
                    <Server className="h-5 w-5 text-dhcp" />
                  </div>
                  <span className="text-[8px] text-muted-foreground font-medium">Serveur</span>
                </div>
              </div>

              {/* Explanation */}
              <div className="flex items-start gap-2 rounded-lg bg-dhcp/5 border border-dhcp/10 p-2.5 mt-1">
                <Info className="h-3 w-3 text-dhcp flex-shrink-0 mt-0.5" />
                <p className="text-[10px] text-foreground/60 leading-relaxed">{f.detail}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lease timer */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="rounded-2xl border border-dhcp/20 bg-dhcp/5 p-4 flex items-center gap-4"
      >
        <div className="rounded-lg bg-dhcp/10 border border-dhcp/20 p-2">
          <motion.span
            className="text-lg"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            ⏱
          </motion.span>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-dhcp font-bold">Bail DHCP actif</span>
            <span className="text-[10px] text-muted-foreground font-mono">86 400 secondes (24h)</span>
          </div>
          <div className="h-2.5 rounded-full bg-dhcp/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-dhcp to-dhcp/60 rounded-full"
              style={{ boxShadow: "0 0 10px hsl(215,85%,50%,0.4)" }}
              initial={{ width: "0%" }}
              whileInView={{ width: "75%" }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, delay: 0.8, ease: "easeOut" }}
            />
          </div>
          <p className="text-[9px] text-muted-foreground mt-1">Le client doit renouveler avant expiration (T1=50%, T2=87.5%)</p>
        </div>
      </motion.div>
    </div>
  );
}
