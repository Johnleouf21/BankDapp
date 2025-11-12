import Link from "next/link"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { BookOpen, Code, Wallet, ArrowRight } from "lucide-react"

export const metadata = {
  title: "Documentation - Bank DApp",
  description: "Guide complet pour utiliser Bank DApp",
}

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex p-3 bg-primary/10 rounded-lg mb-6">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Documentation
              </h1>
              <p className="text-xl text-muted-foreground">
                Tout ce que vous devez savoir pour utiliser Bank DApp
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Getting Started */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Wallet className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  Premiers Pas
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">1. Connectez votre wallet</h3>
                    <p>Cliquez sur le bouton &quot;Connect Wallet&quot; dans le header et sélectionnez votre wallet (MetaMask, WalletConnect, etc.)</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">2. Assurez-vous d&apos;être sur le bon réseau</h3>
                    <p>Bank DApp fonctionne sur Ethereum Mainnet et Sepolia Testnet</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">3. Commencez à utiliser</h3>
                    <p>Une fois connecté, vous pouvez déposer, retirer et consulter votre solde</p>
                  </div>
                </div>
              </div>

              {/* Deposit */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4">Déposer des ETH</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Pour déposer des ETH sur le contrat:</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>Entrez le montant souhaité dans le champ &quot;Montant (ETH)&quot;</li>
                    <li>Cliquez sur le bouton &quot;Déposer&quot;</li>
                    <li>Confirmez la transaction dans votre wallet</li>
                    <li>Attendez la confirmation sur la blockchain</li>
                  </ol>
                  <div className="mt-4 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <p className="text-sm"><strong>Note:</strong> Les frais de gas sont à votre charge et varient selon la congestion du réseau.</p>
                  </div>
                </div>
              </div>

              {/* Withdraw */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4">Retirer des ETH</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Pour retirer vos ETH du contrat:</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>Vérifiez votre solde disponible</li>
                    <li>Entrez le montant à retirer (doit être ≤ à votre solde)</li>
                    <li>Cliquez sur &quot;Retirer&quot;</li>
                    <li>Confirmez la transaction</li>
                  </ol>
                  <div className="mt-4 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                    <p className="text-sm"><strong>Attention:</strong> Assurez-vous d&apos;avoir assez d&apos;ETH pour les frais de gas.</p>
                  </div>
                </div>
              </div>

              {/* Smart Contract */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Code className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  Smart Contract
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Le contrat Bank.sol est déployé sur Ethereum et offre trois fonctions principales:</p>
                  <div className="space-y-3 font-mono text-sm bg-black/5 dark:bg-white/5 p-4 rounded-lg">
                    <div>
                      <code className="text-green-600 dark:text-green-400">deposit()</code>
                      <span className="text-muted-foreground"> - Déposer des ETH</span>
                    </div>
                    <div>
                      <code className="text-blue-600 dark:text-blue-400">withdraw(uint _amount)</code>
                      <span className="text-muted-foreground"> - Retirer des ETH</span>
                    </div>
                    <div>
                      <code className="text-purple-600 dark:text-purple-400">getBalanceOfUser()</code>
                      <span className="text-muted-foreground"> - Consulter son solde</span>
                    </div>
                  </div>
                  <p className="mt-4">Le contrat est open source et peut être vérifié sur Etherscan.</p>
                </div>
              </div>

              {/* FAQ */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-6">Questions Fréquentes</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Mes fonds sont-ils en sécurité?</h3>
                    <p className="text-muted-foreground">Oui, vos fonds sont stockés dans un smart contract audité sur la blockchain Ethereum. Vous seul avez accès à vos fonds via votre wallet.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Puis-je perdre mes fonds?</h3>
                    <p className="text-muted-foreground">Tant que vous gardez vos clés privées sécurisées, vos fonds sont en sécurité. Ne partagez jamais votre phrase de récupération.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Quels sont les frais?</h3>
                    <p className="text-muted-foreground">Bank DApp ne prend aucun frais. Vous payez uniquement les frais de gas Ethereum standard pour vos transactions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Prêt à commencer?</h2>
              <p className="text-muted-foreground mb-8">
                Connectez votre wallet et commencez à utiliser Bank DApp
              </p>
              <Link
                href="/"
                className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors gap-2"
              >
                Lancer l&apos;application
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
