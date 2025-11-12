'use client'

import { Shield, Zap, Lock, TrendingUp } from "lucide-react"

export function Hero() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Main Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-muted/50 text-sm font-medium mb-6">
            <Zap className="h-4 w-4 text-primary" />
            Banque décentralisée sur Ethereum
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Gérez vos <span className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">actifs crypto</span> en toute sécurité
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Déposez, retirez et suivez vos ETH avec une transparence totale grâce à la blockchain Ethereum.
            Sans intermédiaire, sans frais cachés.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#dapp"
              className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Commencer maintenant
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center h-11 px-8 rounded-md border bg-background font-medium hover:bg-accent transition-colors"
            >
              En savoir plus
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Feature 1 */}
          <div className="group relative overflow-hidden rounded-xl border bg-card p-6 hover:shadow-lg transition-all">
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-2">Sécurité maximale</h3>
            <p className="text-sm text-muted-foreground">
              Vos fonds sont protégés par des smart contracts audités et la puissance de la blockchain Ethereum.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group relative overflow-hidden rounded-xl border bg-card p-6 hover:shadow-lg transition-all">
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-green-500/10 text-green-600 dark:text-green-400">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-2">Non-custodial</h3>
            <p className="text-sm text-muted-foreground">
              Vous gardez le contrôle total de vos clés privées. Personne d&apos;autre n&apos;a accès à vos fonds.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group relative overflow-hidden rounded-xl border bg-card p-6 hover:shadow-lg transition-all">
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="font-semibold mb-2">Transparence totale</h3>
            <p className="text-sm text-muted-foreground">
              Toutes les transactions sont enregistrées sur la blockchain et peuvent être vérifiées publiquement.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
