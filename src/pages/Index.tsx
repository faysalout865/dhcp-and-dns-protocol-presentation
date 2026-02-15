import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import HeroScene from "@/components/cinematic/HeroScene";
import TeamCredits from "@/components/cinematic/TeamCredits";
import SceneTimeline from "@/components/cinematic/SceneTimeline";
import DHCPDoraScene from "@/components/cinematic/DHCPDoraScene";
import DNSScene from "@/components/cinematic/DNSScene";
import FinalScene from "@/components/cinematic/FinalScene";
import TroubleshootScene from "@/components/cinematic/TroubleshootScene";
import ColorLegend from "@/components/cinematic/ColorLegend";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <HeroScene />

      {/* Team credits */}
      <TeamCredits />

      {/* Color Legend */}
      <ColorLegend />

      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 max-w-3xl text-center py-8"
      >
        <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto">
          Ce document présente les protocoles <span className="text-dhcp font-semibold">DHCP</span> et{" "}
          <span className="text-dns font-semibold">DNS</span> de manière visuelle et interactive. 
          Chaque section illustre une étape clé de la connexion réseau, de l'attribution d'adresse IP 
          jusqu'à la navigation web.
        </p>
      </motion.div>

      {/* Timeline scenes */}
      <main className="container mx-auto px-4 py-6 space-y-12 max-w-3xl">
        <SceneTimeline
          number={1}
          title="DHCP — Processus D.O.R.A"
          color="dhcp"
          microtext="Étape 1 · Attribution automatique d'adresse IP"
          notes={[
            "DHCP (Dynamic Host Configuration Protocol) est un protocole client-serveur qui attribue automatiquement les paramètres réseau.",
            "Le processus D.O.R.A se déroule en 4 échanges entre le client et le serveur DHCP via les ports UDP 67 (serveur) et 68 (client).",
            "Le bail (lease) a une durée limitée — le client doit le renouveler avant expiration pour conserver son IP.",
            "En cas d'échec, le système attribue une adresse APIPA (169.254.x.x) qui ne permet pas l'accès au réseau.",
          ]}
        >
          <DHCPDoraScene />
        </SceneTimeline>

        <SceneTimeline
          number={2}
          title="Résolution DNS"
          color="dns"
          microtext="Étape 2 · Traduction nom de domaine → adresse IP"
          notes={[
            "DNS (Domain Name System) traduit les noms de domaine lisibles (google.com) en adresses IP numériques (142.250.x.x).",
            "La résolution suit une hiérarchie : Serveur Récursif → Root (.) → TLD (.com) → Serveur Autoritaire.",
            "Le cache DNS stocke les réponses pour accélérer les requêtes futures. Le TTL contrôle la durée de validité du cache.",
            "La commande 'nslookup' permet une résolution simple, tandis que 'dig' fournit des détails techniques complets.",
          ]}
        >
          <DNSScene />
        </SceneTimeline>

        <SceneTimeline
          number={3}
          title="Scénario complet — De l'IP au Web"
          color="connection"
          microtext="Étape 3 · Flux intégral DHCP → DNS → Connexion"
          notes={[
            "Le flux complet : DHCP attribue l'IP et indique l'adresse du serveur DNS au client.",
            "Le client utilise ensuite le DNS pour résoudre le nom du site web en adresse IP.",
            "Une connexion TCP/HTTP est établie vers l'IP du serveur web distant pour charger la page.",
            "Tout ce processus prend généralement moins d'une seconde sur un réseau local bien configuré.",
          ]}
        >
          <FinalScene />
        </SceneTimeline>

        <SceneTimeline
          number={4}
          title="Diagnostic & Troubleshooting"
          color="error"
          microtext="Résolution des pannes réseau courantes"
          notes={[
            "Toujours commencer par vérifier la connectivité physique (câble, LED switch) avant le diagnostic logiciel.",
            "La commande 'ip a' (Linux) ou 'ipconfig' (Windows) permet de vérifier la configuration IP du client.",
            "Utiliser 'ping' pour tester la connectivité, et 'traceroute' pour identifier où le paquet est bloqué.",
          ]}
        >
          <TroubleshootScene />
        </SceneTimeline>
      </main>

      {/* CTA */}
      <section className="text-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-4">Passer à la pratique</p>
          <Link
            to="/tp"
            className="inline-flex items-center gap-3 rounded-2xl bg-dns px-10 py-5 text-lg font-bold text-primary-foreground shadow-[0_0_40px_hsl(155,60%,42%,0.25)] hover:shadow-[0_0_60px_hsl(155,60%,42%,0.4)] hover:scale-105 transition-all duration-300"
          >
            🧪 Réaliser les manips (TP)
            <ArrowRight className="h-5 w-5" />
          </Link>
          <p className="text-sm text-muted-foreground mt-4">Manipulations DHCP D.O.R.A + Résolution DNS</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-8 text-center">
        <p className="text-xs text-muted-foreground">Pack Visuel DHCP & DNS — Animations réseau pour formation</p>
        <p className="text-[10px] text-muted-foreground/50 mt-1">© 2025 — Projet de formation réseau</p>
      </footer>
    </div>
  );
};

export default Index;
