import { Link } from "react-router-dom";
import { ArrowLeft, Network, Terminal, Search } from "lucide-react";

const TP = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-surface-raised sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-4 px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-muted px-4 py-2 text-sm font-medium text-foreground hover:bg-accent transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Présentation
          </Link>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-dhcp p-2">
              <Network className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-foreground text-lg leading-tight">Travaux Pratiques</h1>
              <p className="text-xs text-muted-foreground">DHCP & DNS</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-12 max-w-3xl">
        {/* MANIPULATION 1 */}
        <section>
          <div className="flex items-center gap-3 border-l-4 border-dhcp pl-4 py-2 mb-6">
            <Terminal className="h-6 w-6 text-dhcp" />
            <div>
              <h2 className="text-xl font-bold text-foreground">Manipulation N°1 : Analyse du Protocole DHCP</h2>
              <p className="text-sm text-muted-foreground">Capturer et analyser le processus D.O.R.A</p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 mb-4">
            <p className="text-sm text-foreground">
              <strong>Objectif :</strong> Capturer et analyser le processus D.O.R.A (Discover, Offer, Request, Acknowledge) lors de l'attribution d'une adresse IP sur l'interface Wi-Fi (wlan0).
            </p>
          </div>

          {/* Étape 1 */}
          <TPStep
            number={1}
            title="Vérification de l'état initial"
            command="ip -c address show wlan0"
            result={`3: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 ...
    inet 192.168.1.15/24 brd 192.168.1.255 scope global dynamic wlan0
       valid_lft 86056sec preferred_lft 86056sec`}
            analysis="L'interface possède actuellement l'IP 192.168.1.15."
            color="dhcp"
          />

          {/* Étape 2 */}
          <TPStep
            number={2}
            title="Libération de l'adresse IP (Release)"
            command="sudo dhclient -r -v wlan0"
            result={`Listening on LPF/wlan0/00:e0:4c:68:00:01
Sending on   LPF/wlan0/00:e0:4c:68:00:01
Sending on   Socket/fallback
DHCPRELEASE of 192.168.1.15 on wlan0 to 192.168.1.1 port 67`}
            analysis="Le paquet DHCPRELEASE est envoyé. La machine n'a plus d'IP internet."
            color="dhcp"
          />

          {/* Étape 3 */}
          <TPStep
            number={3}
            title="Renouvellement et Processus D.O.R.A"
            command="sudo dhclient -v wlan0"
            result={`Listening on LPF/wlan0/00:e0:4c:68:00:01
Sending on   LPF/wlan0/00:e0:4c:68:00:01

DHCPDISCOVER on wlan0 to 255.255.255.255 port 67 interval 3 
DHCPOFFER of 192.168.1.15 from 192.168.1.1
DHCPREQUEST for 192.168.1.15 on wlan0 to 255.255.255.255 port 67
DHCPACK of 192.168.1.15 from 192.168.1.1

bound to 192.168.1.15 -- renewal in 4135 seconds.`}
            analysis=""
            color="dhcp"
          />

          {/* DORA bullets */}
          <div className="rounded-xl border border-dhcp/30 bg-dhcp-light p-4 mb-8 ml-12">
            <h4 className="font-semibold text-sm text-foreground mb-2">Explication technique :</h4>
            <ul className="space-y-1 text-sm text-foreground">
              <li className="flex items-start gap-2">
                <span className="step-badge bg-dhcp text-primary-foreground !w-5 !h-5 !min-w-[1.25rem] text-[10px] mt-0.5">D</span>
                <span><strong>DHCPDISCOVER</strong> : broadcast pour trouver un serveur</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="step-badge bg-dhcp text-primary-foreground !w-5 !h-5 !min-w-[1.25rem] text-[10px] mt-0.5">O</span>
                <span><strong>DHCPOFFER</strong> : proposition IP par 192.168.1.1</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="step-badge bg-dhcp text-primary-foreground !w-5 !h-5 !min-w-[1.25rem] text-[10px] mt-0.5">R</span>
                <span><strong>DHCPREQUEST</strong> : acceptation officielle</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="step-badge bg-dhcp text-primary-foreground !w-5 !h-5 !min-w-[1.25rem] text-[10px] mt-0.5">A</span>
                <span><strong>DHCPACK</strong> : validation + démarrage du bail</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Divider */}
        <hr className="border-border" />

        {/* MANIPULATION 2 */}
        <section>
          <div className="flex items-center gap-3 border-l-4 border-dns pl-4 py-2 mb-6">
            <Search className="h-6 w-6 text-dns" />
            <div>
              <h2 className="text-xl font-bold text-foreground">Manipulation N°2 : Résolution DNS</h2>
              <p className="text-sm text-muted-foreground">Interroger les serveurs DNS</p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 mb-4">
            <p className="text-sm text-foreground">
              <strong>Objectif :</strong> Interroger les serveurs DNS pour comprendre la traduction d'un nom de domaine (google.com) en adresse IP et analyser la hiérarchie.
            </p>
          </div>

          {/* Étape 1 */}
          <TPStep
            number={1}
            title="Identification du Serveur DNS (Resolver)"
            command="cat /etc/resolv.conf"
            result={`# This file is managed by man:systemd-resolved
nameserver 192.168.1.1
nameserver 8.8.8.8`}
            analysis="La machine interroge d'abord 192.168.1.1 ou 8.8.8.8."
            color="dns"
          />

          {/* Étape 2 */}
          <TPStep
            number={2}
            title="Résolution simple (nslookup)"
            command="nslookup google.com"
            result={`Server:		192.168.1.1
Address:	192.168.1.1#53

Non-authoritative answer:
Name:	google.com
Address: 142.250.200.238
Address: 2a00:1450:4003:803::200e`}
            analysis=""
            color="dns"
          />

          {/* Étape 3 */}
          <TPStep
            number={3}
            title="Résolution détaillée (dig)"
            command="dig google.com"
            result={`; <<>> DiG 9.18.1-1ubuntu1-Ubuntu <<>> google.com
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 4521

;; QUESTION SECTION:
;google.com.			IN	A

;; ANSWER SECTION:
google.com.		196	IN	A	142.250.74.206

;; Query time: 43 msec
;; SERVER: 192.168.1.1#53(192.168.1.1) (UDP)`}
            analysis=""
            color="dns"
          />

          {/* dig bullets */}
          <div className="rounded-xl border border-dns/30 bg-dns-light p-4 mb-8 ml-12">
            <h4 className="font-semibold text-sm text-foreground mb-2">Explication technique :</h4>
            <ul className="space-y-1 text-sm text-foreground">
              <li className="flex items-start gap-2">
                <span className="text-dns font-bold">•</span>
                <span><strong>QUESTION SECTION</strong> : demande d'un enregistrement A</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-dns font-bold">•</span>
                <span><strong>ANSWER SECTION</strong> : IP retournée</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-dns font-bold">•</span>
                <span><strong>Query time</strong> : latence de réponse</span>
              </li>
            </ul>
          </div>

          {/* Étape 4 */}
          <TPStep
            number={4}
            title="Simulation d'erreur (NXDOMAIN)"
            command="dig domaine.inexistant.test"
            result={`;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 1234
;; QUESTION SECTION:
;domaine.inexistant.test. IN	A`}
            analysis="NXDOMAIN = domaine inexistant (DNS a cherché, aucune correspondance)."
            color="dns"
          />
        </section>

        {/* Back button */}
        <section className="text-center py-8">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-2xl bg-dhcp px-8 py-4 text-lg font-bold text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <ArrowLeft className="h-5 w-5" />
            Retour aux schémas
          </Link>
        </section>
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        TP DHCP & DNS — Manipulations pratiques réseau
      </footer>
    </div>
  );
};

interface TPStepProps {
  number: number;
  title: string;
  command: string;
  result: string;
  analysis: string;
  color: "dhcp" | "dns";
}

function TPStep({ number, title, command, result, analysis, color }: TPStepProps) {
  const badgeColor = color === "dhcp" ? "bg-dhcp text-primary-foreground" : "bg-dns text-secondary-foreground";
  const borderColor = color === "dhcp" ? "border-dhcp/20" : "border-dns/20";

  return (
    <div className="mb-6 ml-4">
      <div className="flex items-center gap-3 mb-3">
        <span className={`step-badge ${badgeColor} shadow-sm`}>{number}</span>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>

      <div className={`ml-8 space-y-3 rounded-xl border ${borderColor} bg-card p-4`}>
        <div>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Commande</span>
          <div className="code-block mt-1">
            <span className="text-primary-foreground">$ </span>{command}
          </div>
        </div>

        <div>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Résultat attendu</span>
          <pre className="code-block mt-1 text-xs leading-relaxed whitespace-pre-wrap">{result}</pre>
        </div>

        {analysis && (
          <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
            <span className="text-xs font-medium text-muted-foreground">📝</span>
            <span className="text-xs text-foreground">{analysis}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default TP;
