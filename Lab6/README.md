# Lab 6 — Truffle Suite & DApp Complete

## 🎯 Objectif
Maîtriser Truffle Suite pour développer, tester et déployer des smart contracts, puis créer un frontend web qui interagit avec MetaMask.

## 🛠️ L'écosystème Truffle Suite

```
┌──────────────────────────────────────────────────────┐
│                  TRUFFLE SUITE                        │
│                                                       │
│  ┌────────────┐  ┌────────────┐  ┌────────────────┐  │
│  │  Truffle   │  │  Ganache   │  │    MetaMask    │  │
│  │ (CLI Tool) │  │ (Blockchain│  │  (Portefeuille │  │
│  │            │  │  locale)   │  │   Navigateur)  │  │
│  └────────────┘  └────────────┘  └────────────────┘  │
│  Compile, test,   10 comptes     Signe transactions  │
│  déploie          1000 ETH       pour la DApp        │
└──────────────────────────────────────────────────────┘
```

## 📁 Structure du projet

```
Lab6/
├── contracts/              ← Smart contracts Solidity
│   ├── Migrations.sol      ← Contrat de migration
│   └── Adoption.sol        ← Contrat principal (16 animaux)
├── migrations/             ← Scripts de déploiement
│   ├── 1_initial_migration.js
│   └── 2_deploy_contracts.js
├── test/                   ← Tests Truffle
│   ├── TestAdoption.sol    ← Tests Solidity
│   └── adoption.test.js    ← Tests JavaScript
├── src/                    ← Frontend DApp
│   ├── index.html          ← Interface web
│   ├── style.css           ← Styles
│   └── app.js              ← Logique JavaScript
├── truffle-config.js       ← Configuration Truffle
├── package.json            ← Dépendances
└── README.md               ← Ce fichier
```

## 🚀 Guide pas à pas

### ÉTAPE 0 : Prérequis

- Node.js et npm
- MetaMask installé (Lab 5)
- Ganache CLI (installé avec le Lab 3)

### ÉTAPE 1 : Installer les dépendances

```cmd
cd Lab6
npm install
```

### ÉTAPE 2 : Lancer Ganache

**Terminal 1** — Laissez tourner :
```cmd
cd Lab6
npx ganache --server.port 8545 --logging.verbose
```

### ÉTAPE 3 : Compiler les contrats

**Terminal 2** :
```cmd
cd Lab6
npm run compile
```

### ÉTAPE 4 : Exécuter les tests

```cmd
npm test
```

Résultat attendu :
```
  Contract: Adoption
    ✓ devrait permettre d'adopter un animal
    ✓ ne devrait pas permettre d'adopter un animal deja adopte
    ✓ devrait retourner tous les adoptants
    ✓ devrait verifier si un animal est disponible
    ✓ devrait permettre de rendre un animal
    ✓ devrait recuperer les infos d'un animal
    ✓ ne devrait pas permettre d'adopter un ID invalide

  7 passing (XXXms)
```

### ÉTAPE 5 : Déployer le contrat

```cmd
npm run migrate
```

→ Copiez l'**adresse du contrat** affichée (ex: `0x1234...`)

### ÉTAPE 6 : Lancer le frontend

```cmd
npm run serve
```

→ Ouvre automatiquement http://localhost:3000

### ÉTAPE 7 : Interagir avec la DApp

1. **Ouvrez** http://localhost:3000 dans votre navigateur
2. **Connectez MetaMask** :
   - Cliquez "Connecter MetaMask"
   - Acceptez la connexion dans MetaMask
   - Assurez-vous d'être sur le réseau "Ganache Local" (Chain ID: 1337)
3. **Saisissez l'adresse du contrat** quand demandé
4. **Adoptez des animaux** en cliquant sur les boutons "Adopter"

## 📋 Commandes disponibles

| Commande | Action |
|----------|--------|
| `npm install` | Installer les dépendances |
| `npm run compile` | Compiler les contrats |
| `npm test` | Exécuter les tests |
| `npm run migrate` | Déployer sur Ganache |
| `npm run migrate:reset` | Redéployer (reset) |
| `npm run serve` | Lancer le serveur web |

## 🔧 Dépannage

**"Could not connect to network"** : Vérifiez que Ganache tourne sur le port 8545

**"MetaMask not detected"** : Installez l'extension MetaMask (Lab 5)

**"Contract address required"** : Déployez d'abord avec `npm run migrate` et copiez l'adresse

**"Invalid chain ID"** : Dans MetaMask, ajoutez le réseau avec Chain ID `1337`

## 📝 Concepts appris

| Concept | Description |
|---------|-------------|
| **Truffle** | Framework de développement Ethereum |
| **Migrations** | Scripts de déploiement versionnés |
| **Artifacts** | JSON contenant ABI + bytecode |
| `window.ethereum` | API MetaMask injectée dans le navigateur |
| `eth_requestAccounts` | Demande de connexion MetaMask |
| **Events** | Notifications de la blockchain en temps réel |

## 🎯 Prochaine étape

Le Lab 6 complète votre formation avec une **DApp complète** utilisant :
- ✅ Smart contract Solidity
- ✅ Tests automatisés
- ✅ Déploiement via Truffle
- ✅ Frontend HTML/CSS/JS
- ✅ Intégration MetaMask
- ✅ Événements temps réel

**Vous êtes maintenant prêt à développer vos propres DApps !** 🎉
