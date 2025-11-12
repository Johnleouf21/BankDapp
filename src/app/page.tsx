import { BankDApp } from "@/components/BankDApp";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/layout/Hero";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* DApp Section */}
      <section id="dapp" className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Votre tableau de bord
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Connectez votre wallet pour accéder à toutes les fonctionnalités de la plateforme
            </p>
          </div>

          <BankDApp />
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Sécurité de niveau entreprise
              </h2>
              <p className="text-muted-foreground">
                Notre infrastructure repose sur les standards les plus élevés de l&apos;industrie blockchain
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border bg-card">
                <h3 className="font-semibold mb-2">Smart Contracts Audités</h3>
                <p className="text-sm text-muted-foreground">
                  Tous nos contrats intelligents sont vérifiés et audités par des experts en sécurité blockchain.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card">
                <h3 className="font-semibold mb-2">Code Open Source</h3>
                <p className="text-sm text-muted-foreground">
                  Notre code est entièrement open source et peut être vérifié par la communauté à tout moment.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card">
                <h3 className="font-semibold mb-2">Décentralisation</h3>
                <p className="text-sm text-muted-foreground">
                  Aucun point de défaillance unique. Vos fonds sont sur la blockchain, pas sur nos serveurs.
                </p>
              </div>

              <div className="p-6 rounded-xl border bg-card">
                <h3 className="font-semibold mb-2">Transparence Totale</h3>
                <p className="text-sm text-muted-foreground">
                  Toutes les transactions sont visibles sur Etherscan et peuvent être vérifiées en temps réel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à commencer ?
            </h2>
            <p className="text-muted-foreground mb-8">
              Connectez votre wallet et commencez à gérer vos ETH en quelques secondes
            </p>
            <a
              href="#dapp"
              className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Lancer l&apos;application
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
