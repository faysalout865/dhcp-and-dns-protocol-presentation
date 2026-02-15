import { motion } from "framer-motion";

const items = [
  { label: "DHCP", color: "bg-dhcp", glow: "shadow-[0_0_8px_hsl(215,85%,50%,0.5)]" },
  { label: "DNS", color: "bg-dns", glow: "shadow-[0_0_8px_hsl(155,60%,42%,0.5)]" },
  { label: "Erreur", color: "bg-error", glow: "shadow-[0_0_8px_hsl(0,72%,55%,0.5)]" },
  { label: "Connexion", color: "bg-[hsl(260,60%,50%)]", glow: "shadow-[0_0_8px_hsl(260,60%,50%,0.5)]" },
];

export default function ColorLegend() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="flex flex-wrap justify-center gap-6 py-4"
    >
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${item.color} ${item.glow}`} />
          <span className="text-xs text-muted-foreground font-medium">{item.label}</span>
        </div>
      ))}
    </motion.div>
  );
}
