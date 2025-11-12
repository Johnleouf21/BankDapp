'use client'

import Link from 'next/link'
import { Github, Twitter, Mail, Shield, Lock, FileText } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Bank DApp</h3>
            <p className="text-sm text-muted-foreground">
              Votre banque décentralisée pour gérer vos actifs Ethereum en toute sécurité.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Github">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Produit */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Produit</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#features" className="hover:text-foreground transition-colors">Fonctionnalités</Link>
              </li>
              <li>
                <Link href="/#dapp" className="hover:text-foreground transition-colors">Application</Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors">Documentation</Link>
              </li>
              <li>
                <Link href="/#security" className="hover:text-foreground transition-colors">Sécurité</Link>
              </li>
            </ul>
          </div>

          {/* Ressources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Ressources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors">Guide</Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors">Tutoriels</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">À propos</Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Légal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/docs" className="hover:text-foreground transition-colors flex items-center gap-2">
                  <FileText className="h-3 w-3" />
                  Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-foreground transition-colors flex items-center gap-2">
                  <Shield className="h-3 w-3" />
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/#security" className="hover:text-foreground transition-colors flex items-center gap-2">
                  <Lock className="h-3 w-3" />
                  Sécurité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Bank DApp. Tous droits réservés.</p>
            <p className="flex items-center gap-2">
              Propulsé par
              <span className="font-semibold text-foreground">Ethereum</span>
              •
              <span className="font-semibold text-foreground">Wagmi</span>
              •
              <span className="font-semibold text-foreground">Next.js</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
