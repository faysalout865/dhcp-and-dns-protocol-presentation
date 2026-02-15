import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

interface SceneProps {
  number: number;
  title: string;
  color: "dhcp" | "dns" | "error" | "connection";
  children: React.ReactNode;
  microtext: string;
  notes?: string[];
}

const colorConfig = {
  dhcp: {
    border: "border-dhcp/30",
    glow: "shadow-[0_0_50px_hsl(215,85%,50%,0.08)]",
    badge: "bg-dhcp text-primary-foreground shadow-[0_0_25px_hsl(215,85%,50%,0.5)]",
    line: "bg-dhcp/20",
    noteBg: "bg-dhcp/5 border-dhcp/15",
    noteIcon: "text-dhcp",
    gradientFrom: "from-dhcp/10",
  },
  dns: {
    border: "border-dns/30",
    glow: "shadow-[0_0_50px_hsl(155,60%,42%,0.08)]",
    badge: "bg-dns text-primary-foreground shadow-[0_0_25px_hsl(155,60%,42%,0.5)]",
    line: "bg-dns/20",
    noteBg: "bg-dns/5 border-dns/15",
    noteIcon: "text-dns",
    gradientFrom: "from-dns/10",
  },
  error: {
    border: "border-error/30",
    glow: "shadow-[0_0_50px_hsl(0,72%,55%,0.08)]",
    badge: "bg-error text-destructive-foreground shadow-[0_0_25px_hsl(0,72%,55%,0.5)]",
    line: "bg-error/20",
    noteBg: "bg-error/5 border-error/15",
    noteIcon: "text-error",
    gradientFrom: "from-error/10",
  },
  connection: {
    border: "border-[hsl(260,60%,50%,0.3)]",
    glow: "shadow-[0_0_50px_hsl(260,60%,50%,0.08)]",
    badge: "bg-[hsl(260,60%,50%)] text-primary-foreground shadow-[0_0_25px_hsl(260,60%,50%,0.5)]",
    line: "bg-[hsl(260,60%,50%,0.2)]",
    noteBg: "bg-[hsl(260,60%,50%,0.05)] border-[hsl(260,60%,50%,0.15)]",
    noteIcon: "text-[hsl(260,60%,60%)]",
    gradientFrom: "from-[hsl(260,60%,50%,0.1)]",
  },
};

export default function SceneTimeline({ number, title, color, children, microtext, notes }: SceneProps) {
  const c = colorConfig[color];

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative"
    >
      {/* Timeline connector */}
      <div className="absolute left-7 top-0 bottom-0 w-px hidden md:block">
        <div className={`w-full h-full ${c.line}`} />
        <motion.div
          className={`absolute top-0 left-0 w-full ${c.line}`}
          style={{ height: "30px", filter: "blur(4px)" }}
          animate={{ top: ["0%", "100%"], opacity: [0, 0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="flex gap-6 items-start">
        {/* Step badge */}
        <div className="relative z-10 flex-shrink-0 hidden md:flex flex-col items-center">
          <motion.div
            className={`step-badge !w-14 !h-14 !min-w-[3.5rem] text-xl font-black ${c.badge}`}
            whileInView={{ scale: [0.8, 1.05, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {number}
          </motion.div>
        </div>

        {/* Content card */}
        <div className={`flex-1 rounded-2xl border ${c.border} bg-card/40 backdrop-blur-md p-6 md:p-8 ${c.glow} relative overflow-hidden`}>
          {/* Subtle gradient overlay */}
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${c.gradientFrom} to-transparent rounded-t-2xl`} />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className={`step-badge !w-9 !h-9 text-sm font-bold md:hidden ${c.badge}`}>
                {number}
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">{title}</h2>
                <p className="text-xs text-muted-foreground uppercase tracking-[0.15em] mt-0.5">{microtext}</p>
              </div>
            </div>

            <div className="mt-5">{children}</div>

            {/* Notes section */}
            {notes && notes.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className={`mt-5 rounded-xl border ${c.noteBg} p-4`}
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <BookOpen className={`h-4 w-4 ${c.noteIcon}`} />
                  <span className={`text-xs font-bold ${c.noteIcon} uppercase tracking-wider`}>Notes</span>
                </div>
                <ul className="space-y-1.5">
                  {notes.map((note, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-foreground/70 leading-relaxed">
                      <span className={`${c.noteIcon} mt-0.5 text-[10px]`}>▸</span>
                      {note}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
