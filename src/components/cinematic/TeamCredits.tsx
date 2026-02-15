import { motion } from "framer-motion";

const members = [
  "Fayssal Outlahyante",
  "Imad Baoud",
  "Hassna Salbi",
  "Mariam Bouassasse",
  "Younes Ouba",
  "Asmaa Rabhi",
];

export default function TeamCredits() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="text-center py-4"
    >
      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
        Présentation réalisée par
      </p>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
        {members.map((name, i) => (
          <motion.span
            key={name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.1 }}
            className="text-xs font-medium text-foreground/80"
          >
            {name}
            {i < members.length - 1 && <span className="text-muted-foreground ml-3">·</span>}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
