interface StepBadgeProps {
  number: number;
  color?: "dhcp" | "dns" | "error";
  size?: "sm" | "lg";
}

const colorMap = {
  dhcp: "bg-dhcp text-primary-foreground",
  dns: "bg-dns text-secondary-foreground",
  error: "bg-error text-destructive-foreground",
};

export default function StepBadge({ number, color = "dhcp", size = "sm" }: StepBadgeProps) {
  return (
    <span className={`step-badge ${colorMap[color]} ${size === "lg" ? "!w-10 !h-10 !min-w-[2.5rem] text-lg" : ""} shadow-md`}>
      {number}
    </span>
  );
}
