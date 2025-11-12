import type { Metadata } from "next";


import { headers } from 'next/headers' // added
import './globals.css';
import ContextProvider from '@/context'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://bank-dapp-orpin.vercel.app/'),
  title: {
    default: "Bank DApp - Banque Décentralisée sur Ethereum",
    template: "%s | Bank DApp"
  },
  description: "Gérez vos actifs crypto en toute sécurité avec Bank DApp. Déposez, retirez et suivez vos ETH grâce à la blockchain Ethereum. Sans intermédiaire, sans frais cachés.",
  keywords: [
    "Ethereum",
    "DApp",
    "Crypto",
    "Blockchain",
    "DeFi",
    "Banque décentralisée",
    "Smart Contract",
    "Web3",
    "Wallet",
    "ETH"
  ],
  authors: [{ name: "Bank DApp Team" }],
  creator: "Bank DApp",
  publisher: "Bank DApp",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: '/',
    title: 'Bank DApp - Banque Décentralisée sur Ethereum',
    description: 'Gérez vos actifs crypto en toute sécurité. Déposez, retirez et suivez vos ETH sur la blockchain Ethereum.',
    siteName: 'Bank DApp',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Bank DApp - Banque Décentralisée',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bank DApp - Banque Décentralisée sur Ethereum',
    description: 'Gérez vos actifs crypto en toute sécurité. Déposez, retirez et suivez vos ETH sur la blockchain Ethereum.',
    images: ['/opengraph-image'],
    creator: '@BankDApp',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  manifest: '/manifest.json',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersData = await headers();
  const cookies = headersData.get('cookie');

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="system" storageKey="bank-dapp-theme">
          <ContextProvider cookies={cookies}>{children}</ContextProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
