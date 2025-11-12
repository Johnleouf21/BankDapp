import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Shield, Lock, Eye, FileText } from "lucide-react"

export const metadata = {
  title: "Politique de Confidentialité - Bank DApp",
  description: "Notre politique de confidentialité et protection des données",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex p-3 bg-primary/10 rounded-lg mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Politique de Confidentialité
              </h1>
              <p className="text-xl text-muted-foreground">
                Votre vie privée est notre priorité. Découvrez comment nous protégeons vos données.
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Introduction */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Bank DApp est une application décentralisée qui respecte votre vie privée.
                    Cette politique explique comment nous traitons vos données lors de l&apos;utilisation
                    de notre plateforme.
                  </p>
                  <p>
                    En tant qu&apos;application décentralisée (DApp), nous ne collectons et ne stockons
                    aucune donnée personnelle sur nos serveurs. Toutes les interactions se font
                    directement avec la blockchain Ethereum via votre wallet.
                  </p>
                </div>
              </div>

              {/* Données Collectées */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Eye className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  Données Collectées
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Données On-Chain</h3>
                    <p>
                      Lorsque vous interagissez avec nos smart contracts, les informations suivantes
                      sont enregistrées sur la blockchain Ethereum:
                    </p>
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                      <li>Votre adresse de wallet publique</li>
                      <li>Les montants de vos dépôts et retraits</li>
                      <li>Les horodatages de vos transactions</li>
                    </ul>
                    <p className="mt-2">
                      Ces données sont publiques et immuables par nature de la blockchain.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Données Locales</h3>
                    <p>
                      Nous utilisons le stockage local de votre navigateur pour:
                    </p>
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                      <li>Sauvegarder vos préférences de thème (clair/sombre)</li>
                      <li>Améliorer votre expérience utilisateur</li>
                    </ul>
                    <p className="mt-2">
                      Ces données restent sur votre appareil et ne sont jamais transmises à nos serveurs.
                    </p>
                  </div>

                  <div className="mt-4 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                    <p className="text-sm">
                      <strong>Important:</strong> Nous ne collectons AUCUNE donnée personnelle identifiable,
                      AUCUNE information de contact, et AUCUNE donnée de navigation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Utilisation des Données */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  Utilisation des Données
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Les données enregistrées sur la blockchain sont utilisées uniquement pour:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Gérer vos dépôts et retraits d&apos;ETH</li>
                    <li>Afficher votre solde et votre historique de transactions</li>
                    <li>Assurer le bon fonctionnement des smart contracts</li>
                  </ul>
                  <p className="mt-4">
                    Nous n&apos;utilisons, ne vendons, ni ne partageons vos données avec des tiers.
                    Notre architecture décentralisée garantit que vous gardez le contrôle total
                    de vos informations.
                  </p>
                </div>
              </div>

              {/* Sécurité */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Lock className="h-6 w-6 text-green-600 dark:text-green-400" />
                  Sécurité
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    La sécurité de vos actifs est notre priorité absolue:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Nos smart contracts sont audités et vérifiés</li>
                    <li>Nous n&apos;avons jamais accès à vos clés privées</li>
                    <li>Toutes les transactions nécessitent votre approbation explicite</li>
                    <li>Le code est open source et peut être audité par la communauté</li>
                  </ul>

                  <div className="mt-4 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                    <p className="text-sm">
                      <strong>Rappel:</strong> Ne partagez jamais votre phrase de récupération (seed phrase)
                      ou vos clés privées. Bank DApp ne vous demandera JAMAIS ces informations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Cookies et Tracking */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4">Cookies et Tracking</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Bank DApp n&apos;utilise PAS de cookies de tracking ou d&apos;analyse. Nous ne suivons
                    pas votre comportement de navigation et n&apos;utilisons aucun outil d&apos;analyse tiers.
                  </p>
                  <p>
                    Le seul stockage local utilisé concerne vos préférences d&apos;interface (comme le thème),
                    qui restent sur votre appareil.
                  </p>
                </div>
              </div>

              {/* Vos Droits */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4">Vos Droits</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    En tant qu&apos;utilisateur de Bank DApp, vous avez le droit de:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Accéder à toutes vos données on-chain via les explorateurs de blockchain</li>
                    <li>Retirer tous vos fonds à tout moment</li>
                    <li>Cesser d&apos;utiliser le service sans aucune restriction</li>
                    <li>Vérifier le code source de l&apos;application</li>
                  </ul>
                </div>
              </div>

              {/* Contact */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4">Contact</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Pour toute question concernant cette politique de confidentialité, vous pouvez:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Ouvrir une issue sur notre GitHub</li>
                    <li>Rejoindre notre communauté Discord</li>
                    <li>Nous contacter via nos réseaux sociaux</li>
                  </ul>
                </div>
              </div>

              {/* Modifications */}
              <div className="glass rounded-2xl p-8 card-hover">
                <h2 className="text-2xl font-bold mb-4">Modifications de cette Politique</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Nous pouvons mettre à jour cette politique de confidentialité occasionnellement.
                    Les modifications seront publiées sur cette page avec une nouvelle date de mise à jour.
                  </p>
                  <p>
                    Nous vous encourageons à consulter régulièrement cette page pour rester informé
                    de la façon dont nous protégeons vos informations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
