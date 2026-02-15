interface SectionTitleProps {
  number: number;
  title: string;
  color?: "dhcp" | "dns" | "error";
}

const colorMap = {
  dhcp: "bg-dhcp text-primary-foreground",
  dns: "bg-dns text-secondary-foreground",
  error: "bg-error text-destructive-foreground",
};

const accentMap = {
  dhcp: "border-dhcp",
  dns: "border-dns",
  error: "border-error",
};

export default function SectionTitle({ number, title, color = "dhcp" }: SectionTitleProps) {
  return (
    <div className={`flex items-center gap-3 border-l-4 ${accentMap[color]} pl-4 py-2`}>
      <span className={`step-badge ${colorMap[color]} !w-8 !h-8 shadow-md text-sm`}>{number}</span>
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
    </div>
  );
}
