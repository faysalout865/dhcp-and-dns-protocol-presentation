interface ArrowProps {
  direction: "right" | "down" | "left" | "up";
  label?: string;
  color?: "dhcp" | "dns" | "error" | "default";
  animated?: boolean;
  className?: string;
}

const colorStyles = {
  dhcp: "text-dhcp",
  dns: "text-dns",
  error: "text-error",
  default: "text-flux",
};

const bgStyles = {
  dhcp: "bg-dhcp",
  dns: "bg-dns",
  error: "bg-error",
  default: "bg-flux",
};

export default function Arrow({ direction, label, color = "default", animated = false, className = "" }: ArrowProps) {
  const isHorizontal = direction === "right" || direction === "left";
  const isReverse = direction === "left" || direction === "up";

  return (
    <div className={`flex ${isHorizontal ? "flex-row" : "flex-col"} items-center gap-1 ${className}`}>
      {isReverse && (
        <div className={`${colorStyles[color]} text-lg`}>
          {isHorizontal ? "◀" : "▲"}
        </div>
      )}
      <div className={`${isHorizontal ? "h-0.5 w-12" : "w-0.5 h-12"} ${bgStyles[color]} ${animated ? (isHorizontal ? "animate-pulse-glow" : "animate-pulse-glow") : ""} rounded-full`} />
      {label && (
        <span className={`text-[10px] font-medium ${colorStyles[color]} whitespace-nowrap absolute -top-4 left-1/2 -translate-x-1/2`}>
          {label}
        </span>
      )}
      {!isReverse && (
        <div className={`${colorStyles[color]} text-lg`}>
          {isHorizontal ? "▶" : "▼"}
        </div>
      )}
    </div>
  );
}
