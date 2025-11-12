import Link from "next/link"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Shield, Users, Target, Zap } from "lucide-react"

export const metadata = {
  title: "À propos - Bank DApp",
  description: "Découvrez notre mission et notre vision pour la finance décentralisée",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
                À propos de{" "}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Bank DApp
                </span>
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in">
                Nous révolutionnons la façon dont vous gérez vos actifs crypto avec transparence,
                sécurité et simplicité.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Notre Mission</h2>
                  <p className="text-muted-foreground mb-4">
                    Bank DApp est né de la conviction que la finance décentralisée doit être
                    accessible à tous. Nous créons des outils qui simplifient l&apos;interaction avec
                    la blockchain Ethereum tout en maintenant les plus hauts standards de sécurité.
                  </p>
                  <p className="text-muted-foreground">
                    Notre objectif est de démocratiser l&apos;accès aux services financiers
                    décentralisés et de donner à chacun le contrôle total de ses actifs numériques.
                  </p>
                </div>
                <div className="glass rounded-2xl p-8">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-500/10 rounded-lg">
                        <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Sécurité</h3>
                        <p className="text-sm text-muted-foreground">
                          Protection maximale de vos fonds
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-green-500/10 rounded-lg">
                        <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Accessibilité</h3>
                        <p className="text-sm text-muted-foreground">
                          Interface simple pour tous
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-purple-500/10 rounded-lg">
                        <Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Transparence</h3>
                        <p className="text-sm text-muted-foreground">
                          Code open source vérifié
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Nos Valeurs</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center card-hover p-6 rounded-xl border bg-card">
                  <div className="inline-flex p-4 bg-blue-500/10 rounded-full mb-4">
                    <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold mb-2">Décentralisation</h3>
                  <p className="text-sm text-muted-foreground">
                    Aucun point central de contrôle. Vos fonds, vos règles.
                  </p>
                </div>
                <div className="text-center card-hover p-6 rounded-xl border bg-card">
                  <div className="inline-flex p-4 bg-green-500/10 rounded-full mb-4">
                    <Zap className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="font-semibold mb-2">Innovation</h3>
                  <p className="text-sm text-muted-foreground">
                    Technologies de pointe pour une expérience optimale.
                  </p>
                </div>
                <div className="text-center card-hover p-6 rounded-xl border bg-card">
                  <div className="inline-flex p-4 bg-purple-500/10 rounded-full mb-4">
                    <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="font-semibold mb-2">Communauté</h3>
                  <p className="text-sm text-muted-foreground">
                    Construire ensemble l&apos;avenir de la finance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Rejoignez la Révolution DeFi</h2>
              <p className="text-muted-foreground mb-8">
                Commencez dès aujourd&apos;hui à gérer vos ETH de manière décentralisée
              </p>
              <Link
                href="/"
                className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Retour à l&apos;accueil
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
