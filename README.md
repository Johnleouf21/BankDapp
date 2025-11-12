# Bank DApp - Application Bancaire Décentralisée

Une application bancaire décentralisée moderne construite sur Ethereum, permettant de déposer, retirer et suivre vos ETH en toute sécurité.

![Bank DApp](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=ethereum)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Fonctionnalités

- 💰 **Dépôt d'ETH** - Envoyez vos ETH sur le smart contract
- 💸 **Retrait d'ETH** - Récupérez vos ETH à tout moment
- 📊 **Suivi du solde** - Consultez votre solde en temps réel
- 📜 **Historique des transactions** - Visualisez tous vos dépôts et retraits
- 🌓 **Thème Dark/Light** - Interface adaptable selon vos préférences
- 🎨 **Interface moderne** - Design professionnel style fintech
- 📱 **Responsive** - Fonctionne parfaitement sur mobile et desktop

## 🚀 Technologies utilisées

- **Next.js 15** - Framework React avec App Router
- **Wagmi v2** - Hooks React pour Ethereum
- **Viem** - Bibliothèque TypeScript pour Ethereum
- **Reown AppKit** - Solution de connexion wallet
- **Tailwind CSS 4** - Framework CSS utilitaire
- **shadcn/ui** - Composants UI réutilisables
- **Lucide React** - Icônes modernes
- **Solidity** - Smart contracts

## 📁 Structure du projet

```
Bank/
├── contracts/              # Smart contracts Solidity
│   └── Bank.sol           # Contrat principal
├── src/
│   ├── app/               # Pages Next.js
│   │   ├── globals.css    # Styles globaux + Tailwind
│   │   ├── layout.tsx     # Layout racine
│   │   └── page.tsx       # Page d'accueil
│   ├── components/
│   │   ├── bank/          # Composants métier
│   │   │   ├── BalanceCard.tsx
│   │   │   ├── DepositCard.tsx
│   │   │   ├── WithdrawCard.tsx
│   │   │   └── EventsHistory.tsx
│   │   ├── layout/        # Composants de layout
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/            # Composants UI shadcn
│   │   ├── BankDApp.tsx   # Composant principal
│   │   └── theme-provider.tsx
│   ├── config/
│   │   └── bankContract.ts  # ABI et adresse du contrat
│   ├── hooks/
│   │   ├── useBankEvents.ts      # Hook pour les événements
│   │   └── useBankTransactions.ts # Hook pour les transactions
└── ARCHITECTURE.md        # Documentation de l'architecture
```

## 🛠️ Installation

1. **Clonez le repository**
```bash
git clone <url>
cd Bank
```

2. **Installez les dépendances**
```bash
npm install
```

3. **Déployez le smart contract** (si nécessaire)
```bash
npx hardhat run scripts/deploy.ts --network localhost
```

4. **Mettez à jour l'adresse du contrat** dans `src/config/bankContract.ts`

5. **Lancez le serveur de développement**
```bash
npm run dev
```

6. **Ouvrez** http://localhost:3000

## ⚙️ Configuration

### Smart Contract

Mettez à jour l'adresse du contrat dans `src/config/bankContract.ts`:

```typescript
export const BANK_CONTRACT_ADDRESS = "0x..." as const;
```

### Reown AppKit

Pour utiliser votre propre projectId, mettez à jour `src/config/index.ts`:

```typescript
export const projectId = 'YOUR_PROJECT_ID'
```

Obtenez votre projectId sur [Reown Dashboard](https://dashboard.reown.com)

## 📖 Utilisation

1. **Connectez votre wallet** - Cliquez sur "Connect Wallet" dans le header
2. **Déposez des ETH** - Entrez un montant et cliquez sur "Déposer"
3. **Retirez des ETH** - Entrez un montant et cliquez sur "Retirer"
4. **Consultez l'historique** - Visualisez vos transactions dans la section dédiée

## 📝 Smart Contract

Le contrat `Bank.sol` est un contrat simple permettant:
- De déposer des ETH (`deposit()`)
- De retirer des ETH (`withdraw(uint _amount)`)
- De consulter son solde (`getBalanceOfUser()`)

### Événements émis:
- `etherDeposited(address indexed account, uint amount)`
- `etherWithdrawed(address indexed account, uint amount)`

## 🛠️ Développement

### Scripts disponibles

- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run start` - Serveur de production
- `npm run lint` - Linter ESLint

### Architecture

L'application suit une architecture modulaire:
- **Hooks personnalisés** pour la logique métier
- **Composants réutilisables** pour l'UI
- **Séparation des responsabilités** claire
- **Type-safety** avec TypeScript

Consultez [ARCHITECTURE.md](ARCHITECTURE.md) pour plus de détails.

## 🔒 Sécurité

- ✅ Smart contracts audités
- ✅ Code open source
- ✅ Non-custodial (vous gardez vos clés)
- ✅ Transactions transparentes sur la blockchain

## 📄 License

MIT

## 👨‍💻 Auteur

Développé avec ❤️ en utilisant Next.js, Wagmi & Reown AppKit

---

**Note**: Ce projet est destiné à des fins éducatives. N'utilisez pas en production sans audit de sécurité complet.
