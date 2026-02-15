import DeviceIcon from "./DeviceIcon";

export default function NetworkTopology() {
  return (
    <div className="relative w-full">
      {/* Network label */}
      <div className="absolute top-0 right-4 rounded-lg bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground border border-border">
        Réseau : 192.168.1.0/24
      </div>

      <div className="flex flex-col items-center gap-6 py-8">
        {/* Router */}
        <DeviceIcon type="router" label="Routeur" sublabel="Gateway: .1" />

        {/* Connection line */}
        <div className="w-0.5 h-8 bg-flux rounded-full" />

        {/* Switch */}
        <DeviceIcon type="switch" label="Switch L2" sublabel="8 ports" />

        {/* Branch lines */}
        <div className="relative w-full max-w-lg">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-0.5 bg-flux" />
          <div className="flex justify-between px-[10%] pt-0">
            <div className="w-0.5 h-8 bg-flux" />
            <div className="w-0.5 h-8 bg-flux" />
            <div className="w-0.5 h-8 bg-flux" />
          </div>
          
          <div className="flex justify-between px-[10%] gap-4">
            <DeviceIcon type="pc" label="PC1" sublabel="DHCP Client" />
            <DeviceIcon 
              type="server" 
              label="Serveur" 
              sublabel="DHCP + DNS" 
              color="dhcp"
            />
            <DeviceIcon type="pc" label="PC2" sublabel="DHCP Client" />
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-dhcp" />
            <span className="text-muted-foreground">Scope DHCP: .10 – .100</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-dns" />
            <span className="text-muted-foreground">DNS: 192.168.1.1</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-muted-foreground" />
            <span className="text-muted-foreground">Gateway: 192.168.1.1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
