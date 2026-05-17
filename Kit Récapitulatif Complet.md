# 🔗 Kit Récapitulatif Complet — Blockchain & DApps Ethereum

### Cours DA51 / DS55 — Du débutant au développeur DApp

> **À qui s'adresse ce guide ?** À toute personne qui suit les labs DA51/DS55 et veut comprendre la blockchain, Ethereum, les smart contracts et les DApps de A à Z, avec des exemples concrets et des explications simples.

---

## 📚 Table des matières

1. [Les Fondamentaux de la Blockchain](#1-les-fondamentaux-de-la-blockchain)
2. [Lab 1 — MultiChain : Créer sa première blockchain](#2-lab-1--multichain--cr%C3%A9er-sa-premi%C3%A8re-blockchain)
3. [Lab 2 — Ethereum avec Geth : Réseau privé & transactions](#3-lab-2--ethereum-avec-geth--r%C3%A9seau-priv%C3%A9--transactions)
4. [Lab 3 — Smart Contracts avec Solidity](#4-lab-3--smart-contracts-avec-solidity)
5. [Lab 5 — MetaMask : Votre portefeuille Ethereum](#5-lab-5--metamask--votre-portefeuille-ethereum)
6. [Lab 6 — Truffle Suite & DApps](#6-lab-6--truffle-suite--dapps)
7. [Lab 7 — DApp : Plateforme de prépublication scientifique](#7-lab-7--dapp--plateforme-de-pr%C3%A9publication-scientifique)
8. [Lab 8 — DApp : Application de Crowdfunding](#8-lab-8--dapp--application-de-crowdfunding)
9. [Glossaire complet](#9-glossaire-complet)
10. [Cheat Sheet — Commandes essentielles](#10-cheat-sheet--commandes-essentielles)

---

## 1. Les Fondamentaux de la Blockchain

### 🤔 C'est quoi une blockchain ?

Imagine un **cahier de comptes partagé** entre des milliers de personnes. Personne ne peut effacer une ligne une fois qu'elle est écrite. Chaque groupe de lignes (un **bloc**) est relié au précédent (une **chaîne**). Voilà une blockchain.

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Bloc  #1   │────▶│  Bloc  #2   │────▶│  Bloc  #3   │
│─────────────│     │─────────────│     │─────────────│
│ Hash: 0x1a2 │     │ Hash: 0x3f4 │     │ Hash: 0x9e1 │
│ Prev: 0x000 │     │ Prev: 0x1a2 │     │ Prev: 0x3f4 │
│ Data: ...   │     │ Data: ...   │     │ Data: ...   │
└─────────────┘     └─────────────┘     └─────────────┘
     Genèse              Bloc 2              Bloc 3
```

### 🔑 Propriétés fondamentales

| Propriété            | Signification simple                                 | Exemple                          |
| -------------------- | ---------------------------------------------------- | -------------------------------- |
| **Décentralisation** | Pas de serveur central, tous les nœuds ont une copie | Comme BitTorrent                 |
| **Immuabilité**      | Une fois écrit, impossible de modifier               | Comme une gravure dans la pierre |
| **Transparence**     | Toutes les transactions sont visibles                | Comme un registre public         |
| **Non-répudiation**  | On ne peut pas nier avoir signé                      | Comme une signature notariée     |
| **Intégrité**        | Les données ne sont pas altérées                     | Hash cryptographique             |

### 🏗️ Architecture d'un réseau blockchain

```
         ┌──────────┐
         │  Nœud 1  │◀──────────────────────┐
         └────┬─────┘                        │
              │  ←── Communication P2P ──→   │
         ┌────▼─────┐              ┌─────────▼──┐
         │  Nœud 2  │◀────────────▶│   Nœud 3   │
         └──────────┘              └────────────┘
   Chaque nœud possède une copie complète de la blockchain
```

### ⚙️ Types de consensus

- **Proof of Work (PoW)** : Les mineurs résolvent des puzzles mathématiques (Bitcoin, Ethereum avant 2022). Très gourmand en énergie.
- **Proof of Stake (PoS)** : Les validateurs sont choisis selon leur mise en garantie (Ethereum actuel). Plus écologique.
- **Proof of Authority (PoA)** : Des validateurs pré-approuvés créent les blocs (réseaux privés). Rapide et idéal pour les tests.

> 💡 **Astuce** : Dans les labs, on utilise **PoA (Clique)** pour nos réseaux privés car c'est beaucoup plus rapide et ne nécessite pas de puissance de calcul.

---

## 2. Lab 1 — MultiChain : Créer sa première blockchain

### 🎯 Objectif

Créer une blockchain privée basée sur Bitcoin, avec plusieurs nœuds, et effectuer des transactions.

### 🛠️ Outils

**MultiChain** est une plateforme open source pour créer des blockchains privées, basée sur le code source de Bitcoin.

- Site : [multichain.com](https://www.multichain.com/)
- 5 fichiers dans le zip : 4 exécutables + 1 README

### 📁 Structure des fichiers MultiChain

```
multichain/
├── multichain-util.exe   ← Crée une blockchain
├── multichaind.exe       ← Démarre le daemon (nœud)
├── multichain-cli.exe    ← Interface en ligne de commande
├── multichaind-cold.exe  ← Nœud hors-ligne
└── README.md
```

### 🚀 Mise en place étape par étape

#### Étape 1 : Créer la blockchain

```bash
# Crée une nouvelle blockchain appelée "myChain"
multichain-util create myChain

# Un fichier params.dat est créé dans ./multichain/myChain/
# Il contient tous les paramètres de la blockchain
```

#### Étape 2 : Démarrer le premier nœud

```bash
# -daemon = lance en arrière-plan
multichaind myChain -daemon

# Le feedback vous donne :
# ✅ Une adresse de nœud (format : chaîne@ip:port)
# ✅ Le genesis block (bloc #0) a été miné
# ✅ Votre adresse de wallet
```

> 💡 **Le genesis block** = le tout premier bloc de la blockchain. Il est créé une seule fois et sert de fondation à toute la chaîne.

#### Étape 3 : Ajouter un second nœud (sur la même machine)

```bash
# Créer un dossier séparé pour le 2e nœud
mkdir ~/.multichainother

# Connecter le 2e nœud au 1er (ip:port = adresse du nœud 1)
./multichaind -datadir=~/.multichainother -port=7730 -rpcport=7729 myChain@ip:port

# Le 2e nœud demande des permissions → accorder depuis le nœud 1 :
multichain-cli myChain grant WALLET_ID connect,send,receive

# Démarrer le 2e nœud
multichaind -datadir=~/.multichainother -port=7730 -rpcport=7729 myChain -daemon
```

#### Étape 4 : Vérifier que tout tourne

```bash
# Linux
ps aux | grep multichaind

# Windows
tasklist | findstr multichaind
```

### 📊 Commandes d'information utiles

```bash
# Infos générales sur la blockchain
multichain-cli myChain getinfo

# Paramètres de la blockchain
multichain-cli myChain getblockchainparams

# Voir les permissions accordées
multichain-cli myChain listpermissions

# Voir vos adresses de wallet
multichain-cli myChain getaddresses

# Voir les nœuds connectés (pairs)
multichain-cli myChain getpeerinfo
```

### 💸 Créer une crypto-monnaie et des transactions

```bash
# 1. Voir qui a le droit de créer des assets
multichain-cli myChain listpermissions issue

# 2. Créer un asset "myCryptoMoney" avec 500 unités (0.01 = unité minimale)
multichain-cli myChain issue ADRESSE_WALLET myCryptoMoney 500 0.01

# 3. Vérifier la création
multichain-cli myChain listassets
multichain-cli myChain gettotalbalances

# 4. Envoyer 50 unités au nœud 2
multichain-cli myChain sendasset ADRESSE_NOEUD2 myCryptoMoney 50

# 5. Vérifier le wallet du nœud 2
multichain-cli -datadir=~/.multichainother -port=7730 -rpcport=7729 myChain gettotalbalances
```

### ✅ Résumé Lab 1

```
multichain-util create myChain    → Créer
multichaind myChain -daemon        → Démarrer
multichain-cli myChain getinfo     → Interroger
multichain-cli myChain issue ...   → Créer un asset
multichain-cli myChain sendasset   → Transférer
```

---

## 3. Lab 2 — Ethereum avec Geth : Réseau privé & transactions

### 🎯 Objectif

Créer un réseau Ethereum privé avec deux nœuds, utiliser l'algorithme PoA Clique, et effectuer des transferts d'Ether.

### 🛠️ Outils nécessaires

- **Geth** : Client Ethereum écrit en Go
- **Bootnode** : Nœud d'amorçage (point d'entrée du réseau)
- **Brew** : Gestionnaire de paquets recommandé

```bash
# Installer via Brew
brew install ethereum

# Vérifier l'installation
geth --help
bootnode --help
```

### 📋 Le fichier genesis.json expliqué

Le genesis block est le tout premier bloc de votre blockchain. On le définit dans un fichier JSON.

```json
{
  "config": {
    "chainId": 1234567890,       ← ID unique de votre réseau (évite les conflits)
    "homesteadBlock": 0,          ← Active les améliorations dès le bloc 0
    "eip150Block": 0,
    "eip155Block": 0,
    "eip158Block": 0,
    "byzantiumBlock": 0,
    "constantinopleBlock": 0,
    "petersburgBlock": 0,
    "istanbulBlock": 0,
    "clique": {
      "period": 5,                ← Un bloc toutes les 5 secondes
      "epoch": 30000              ← Réinitialisation des votes tous les 30000 blocs
    }
  },
  "difficulty": "1",              ← Difficulté minimale (PoA, pas de mining)
  "gasLimit": "0x8000000",        ← Limite de gas par bloc
  "extradata": "0x0000...ADRESSE_VALIDATEUR...0000",  ← Validateur initial
  "alloc": {
    "ADRESSE_1": { "balance": "0x80000000" },   ← Compte pré-financé
    "ADRESSE_2": { "balance": "0x20000000" }
  }
}
```

#### 🔍 Le champ `extradata` en détail

```
extradata = "0x"
          + 32 bytes de zéros (vanity)
          + adresse(s) du/des validateur(s)
          + 65 bytes de zéros (signature)

Exemple :
"0x" + "0000...0000" (64 hex = 32 bytes)
     + "21DBE2dc90a7366a26A53850e27e93A8fbBC9C6E"
     + "0000...0000" (130 hex = 65 bytes)
```

> 💡 **Pourquoi PoA (Clique) ?** Dans un réseau privé de test, PoA est parfait : pas besoin de miner, les blocs sont créés régulièrement par des validateurs de confiance. C'est rapide et économique.

### 🚀 Mise en place étape par étape

#### Étape 1 : Créer les comptes et les répertoires

```bash
# Créer les répertoires de données
mkdir lab-session-2
cd lab-session-2
mkdir node1 node2

# Créer un compte pour node1
geth --datadir node1 account new
# → Mémoriser le mot de passe !
# → Retient l'adresse publique affichée (ex: 0x21DB...)

# Créer un compte pour node2
geth --datadir node2 account new
```

> 📁 **Où sont stockés les fichiers ?**
> 
> - `node1/keystore/` → Fichier chiffré de votre clé privée
> - `node1/geth/chaindata/` → La blockchain complète

#### Étape 2 : Initialiser la blockchain

```bash
# Éditer genesis.json avec vos adresses (sans le 0x dans alloc !)

# Initialiser node1
geth init --datadir node1 genesis.json

# Initialiser node2
geth init --datadir node2 genesis.json
```

#### Étape 3 : Créer et démarrer le bootnode

```bash
# Générer une clé pour le bootnode
bootnode -genkey boot.key

# Démarrer le bootnode (garder ce terminal ouvert !)
bootnode -nodekey boot.key -addr :30305

# → Le bootnode affiche son enode URL (commençant par enode://)
# → Copier cette URL pour les étapes suivantes
```

```
Architecture du réseau :

    [bootnode :30305]
          │
    ┌─────┴─────┐
    │           │
[node1 :30307] [node2 :30308]
```

#### Étape 4 : Démarrer les nœuds

```bash
# Créer un fichier password pour node1
echo "votre_mot_de_passe" > node1/password.txt

# Démarrer node1 (dans un nouveau terminal)
geth --datadir node1 \
     --port 30307 \
     --bootnodes enode://VOTRE_ENODE@127.0.0.1:0?discport=30305 \
     --networkid 1234567890 \
     --unlock ADRESSE_NODE1 \
     --password node1/password.txt \
     --authrpc.port 8551

# Démarrer node2 (dans un autre terminal)
geth --datadir node2 \
     --port 30308 \
     --bootnodes enode://VOTRE_ENODE@127.0.0.1:0?discport=30305 \
     --networkid 1234567890 \
     --unlock ADRESSE_NODE2 \
     --password node2/password.txt \
     --authrpc.port 8552
```

#### Étape 5 : Console JavaScript & transactions

```bash
# Connecter la console JS au node1
geth attach node1/geth.ipc
```

```javascript
// Dans la console Geth :

// Vérifier les pairs connectés
net.peerCount          // → doit retourner 1 (node2)
admin.peers            // → détails de node2

// Vérifier le solde
eth.getBalance(eth.accounts[0])   // en Wei

// Convertir en Ether
web3.fromWei(eth.getBalance(eth.accounts[0]), "ether")

// Envoyer 1 Ether de node1 vers node2
eth.sendTransaction({
    from: eth.accounts[0],
    to: 'ADRESSE_NODE2',
    value: web3.toWei(1, "ether")
})

// Vérifier le solde de node2
eth.getBalance('ADRESSE_NODE2')
```

### 💰 Unités Ethereum

```
1 Ether = 1,000,000,000,000,000,000 Wei (10^18)
1 Ether = 1,000,000,000 Gwei (10^9)
1 Gwei  = 1,000,000,000 Wei (10^9)

Pour convertir : web3.toWei(1, "ether")   → 1000000000000000000
                 web3.fromWei(1000, "ether") → "0.000000000000001"
```

---

## 4. Lab 3 — Smart Contracts avec Solidity

### 🎯 Objectif

Écrire un smart contract en Solidity, le compiler, le tester avec Mocha, et comprendre le cycle de vie complet.

### 🤔 C'est quoi un Smart Contract ?

Un smart contract est un **programme auto-exécutable** stocké sur la blockchain. Dès que les conditions sont remplies, il s'exécute automatiquement, sans intermédiaire.

```
Smart Contract = Code + Données, déployé sur la blockchain
                 → Immuable une fois déployé
                 → Exécution automatique
                 → Transparent et vérifiable
```

### 🛠️ Outils nécessaires

```bash
# Vérifier Node.js et npm
node -v    # → v18.x.x ou supérieur
npm -v     # → 9.x.x ou supérieur

# Installer le compilateur Solidity
sudo npm install solc -g
# ou via brew
brew install solidity

# Créer un projet
mkdir Lab3 && cd Lab3
npm init   # → Appuyer sur Entrée pour tout accepter
```

### 📝 Structure d'un projet

```
Lab3/
├── package.json          ← Descripteur du projet + dépendances
├── compile.js            ← Script de compilation
├── contracts/
│   └── greetings.sol     ← Votre smart contract
└── test/
    └── greetings.test.js ← Tests avec Mocha
```

### 💻 Votre premier Smart Contract (Solidity)

```solidity
// SPDX-License-Identifier: UTBM
pragma solidity >=0.8.0 <0.9.0;  // Version du compilateur requise

contract Greetings {
    // Variable d'état stockée sur la blockchain
    string message;

    // Constructeur : exécuté UNE SEULE FOIS lors du déploiement
    constructor(string memory initialMessage) {
        message = initialMessage;
    }

    // Fonction d'écriture (modifie l'état → coûte du gas)
    function setGreetings(string memory newMessage) public {
        message = newMessage;
    }

    // Fonction de lecture (ne modifie pas l'état → gratuit)
    function getGreetings() public view returns (string memory) {
        return message;
    }
}
```

#### 🔍 Explication ligne par ligne

| Ligne                     | Signification                                         |
| ------------------------- | ----------------------------------------------------- |
| `pragma solidity >=0.8.0` | Vérifie la version du compilateur                     |
| `contract Greetings {}`   | Définit un contrat (comme une classe)                 |
| `string message`          | Variable persistante sur la blockchain                |
| `constructor(...)`        | Exécuté au déploiement, une seule fois                |
| `public`                  | Accessible de l'extérieur du contrat                  |
| `view`                    | Ne modifie pas l'état (lecture seule, gratuit)        |
| `memory`                  | Variable temporaire (RAM, pas stockée sur blockchain) |
| `storage`                 | Variable permanente sur la blockchain                 |

### ⚡ Compiler avec solc

```bash
# Compilation basique
solc greetings.sol

# Avec output spécifié (ABI + bytecode + metadata)
solc --combined-json=abi,bin,metadata --output-dir . greetings.sol
```

#### 📤 Les 3 sorties importantes

```
1. ABI (Application Binary Interface)
   → Décrit les fonctions et paramètres du contrat
   → Utilisé par les clients pour interagir avec le contrat
   → Exemple : [{"name":"getGreetings","type":"function",...}]

2. BIN (Bytecode)
   → Code machine d'Ethereum (EVM bytecode)
   → C'est ce qui est réellement déployé sur la blockchain
   → Exemple : 608060405234801561001057600080...

3. Metadata
   → Informations sur le contrat (version Solidity, hash, etc.)
```

### 🔧 Script de compilation (compile.js)

```javascript
const path = require('path');           // Module Node pour les chemins
const fs = require('fs');               // Module Node pour les fichiers
const solc = require('solc');           // Compilateur Solidity

// Chemin vers le fichier source
const greetingsPath = path.resolve(__dirname, "contracts", "greetings.sol");

// Configuration du compilateur
const compilerInput = {
    language: "Solidity",
    sources: {
        'greetings': { content: fs.readFileSync(greetingsPath, 'utf8') }
    },
    settings: {
        outputSelection: {
            "*": {
                "*": ["abi", "evm.bytecode"]   // Ce qu'on veut en sortie
            }
        }
    }
};

// Exporter le résultat de la compilation (pour les tests)
module.exports = solc.compile(JSON.stringify(compilerInput));
```

### 🧪 Tests avec Mocha & Ganache

#### Installer les dépendances

```bash
npm install --save solc mocha ganache-cli web3
```

| Package       | Rôle                                                 |
| ------------- | ---------------------------------------------------- |
| `solc`        | Compilateur Solidity                                 |
| `mocha`       | Framework de test JavaScript                         |
| `ganache-cli` | Blockchain Ethereum locale (10 comptes avec 100 ETH) |
| `web3`        | API JavaScript pour interagir avec Ethereum          |

#### Configuration des tests (package.json)

```json
{
  "scripts": {
    "test": "mocha"
  },
  "dependencies": {
    "solc": "...",
    "mocha": "...",
    "ganache-cli": "...",
    "web3": "..."
  }
}
```

#### Fichier de test (greetings.test.js)

```javascript
const assert = require('assert');
const ganache = require('ganache-cli');
const Web3 = require('web3');

// Créer une instance web3 connectée à Ganache (réseau local)
const web3 = new Web3(ganache.provider());

let accounts;
let greetings;

// Exécuté AVANT chaque test
beforeEach(async () => {
    // Récupérer les 10 comptes Ganache
    accounts = await web3.eth.getAccounts();

    // Déployer le contrat pour chaque test
    // (voir Lab 6 pour le déploiement complet)
});

// Groupe de tests "greetings"
describe('greetings', () => {
    // Test 1 : Déploiement
    it('Deploy a contract', () => {
        console.log(accounts);   // Affiche les 10 adresses Ganache
    });

    // Test 2 : Vérifier le message initial
    it('has a default greeting', async () => {
        const message = await greetings.methods.getGreetings().call();
        assert.equal(message, 'Bonjour!');
    });
});
```

```bash
# Exécuter les tests
npm test
```

#### 📊 Résultat attendu

```
  greetings
    ✔ Deploy a contract
    ✔ has a default greeting

  2 passing (234ms)
```

---

## 5. Lab 5 — MetaMask : Votre portefeuille Ethereum

### 🎯 Objectif

Installer MetaMask, comprendre les seed phrases, et obtenir des ETH de test.

### 🦊 Qu'est-ce que MetaMask ?

MetaMask est un **portefeuille Ethereum** sous forme d'extension de navigateur (Chrome, Firefox). Il permet de :

- Gérer vos comptes Ethereum et vos clés
- Signer des transactions
- Interagir avec des DApps directement depuis votre navigateur

```
Navigateur + MetaMask
      │
      ▼
  DApp (site web)
      │
      ▼
  Blockchain Ethereum
```

### 🛡️ La Seed Phrase (Phrase de récupération)

Lors de la création de votre compte MetaMask, une **phrase de 12 mots** est générée. C'est votre clé maître.

```
Exemple (NE JAMAIS UTILISER CES MOTS RÉELS) :
"apple banana cherry ... wallet zombie"

⚠️ RÈGLES D'OR :
✅ Notez-la sur papier
✅ Rangez-la en lieu sûr
❌ Ne jamais la partager
❌ Ne jamais la taper sur un site non officiel
❌ Ne jamais la stocker en ligne
```

**Comment ça marche ?** La seed phrase génère deterministiquement toutes vos paires de clés (private key + public key = adresse Ethereum), selon le standard **BIP39**.

```
Seed Phrase (12 mots)
        │
        ▼ (algorithme BIP39)
   Clé privée 1 → Adresse 1 (Account 1)
   Clé privée 2 → Adresse 2 (Account 2)
   Clé privée 3 → Adresse 3 (Account 3)
   ...
```

### 🔄 Récupérer ses adresses

Si vous perdez vos clés, allez sur [iancoleman.io](https://iancoleman.io/) :

1. Section BIP39 Mnemonic → entrer vos 12 mots
2. Sélectionner "ETH - Ethereum" dans Coin
3. Section "Derived Addresses" → toutes vos adresses + clés privées

### 🌐 Les réseaux disponibles dans MetaMask

| Réseau           | Type         | Usage                             |
| ---------------- | ------------ | --------------------------------- |
| Ethereum Mainnet | Production   | Vrai argent, transactions réelles |
| Sepolia          | Testnet      | Développement, fausse ETH         |
| Goerli           | Testnet      | Développement, fausse ETH         |
| Localhost 8545   | Local        | Tests avec Ganache                |
| Custom RPC       | Personnalisé | Votre réseau privé Geth           |

> 💡 **Pour les labs** : Utilisez Localhost 8545 (Ganache) ou votre réseau privé Geth via Custom RPC.

### 🚰 Obtenir des ETH de test (Faucets)

Pour Sepolia testnet :

1. Aller sur [sepoliafaucet.com](https://sepoliafaucet.com/)
2. Créer un compte Alchemy (gratuit)
3. Coller votre adresse MetaMask
4. Recevoir des ETH de test gratuits

---

## 6. Lab 6 — Truffle Suite & DApps

### 🎯 Objectif

Maîtriser Truffle Suite pour développer, tester et déployer des smart contracts + créer un frontend.

### 🛠️ L'écosystème Truffle Suite

```
┌──────────────────────────────────────────────────────┐
│                  TRUFFLE SUITE                        │
│                                                       │
│  ┌────────────┐  ┌────────────┐  ┌────────────────┐  │
│  │  Truffle   │  │  Ganache   │  │    Drizzle     │  │
│  │ (CLI Tool) │  │ (Blockchain│  │  (React lib)   │  │
│  │            │  │  locale)   │  │                │  │
│  └────────────┘  └────────────┘  └────────────────┘  │
│  Compile, test,   10 comptes     Connecte React       │
│  déploie          100 ETH chacun  aux contrats        │
└──────────────────────────────────────────────────────┘
```

### 📦 Installation

```bash
# Vérifier Node.js et npm
node -v && npm -v

# Installer Truffle globalement
npm install -g truffle

# Vérifier
truffle version
# → Truffle v5.x.x (core: 5.x.x)
# → Solidity v0.x.x (solc-js)
# → Node v18.x.x
# → Web3.js v1.x.x
```

### 🏗️ Structure d'un projet Truffle

```bash
# Créer un projet (deux méthodes)
mkdir petshop && cd petshop

# Méthode 1 : Projet vide
truffle init

# Méthode 2 : Depuis un "Truffle Box" (boilerplate)
truffle unbox pet-shop
```

```
petshop/
├── contracts/              ← Smart contracts (.sol)
│   └── Migrations.sol      ← Contrat de migration (obligatoire)
├── migrations/             ← Scripts de déploiement
│   └── 1_initial_migration.js
├── test/                   ← Tests (JS ou Solidity)
├── src/                    ← Frontend (HTML/CSS/JS)
├── node_modules/           ← Dépendances Node.js
└── truffle-config.js       ← Configuration de Truffle
```

### ⚙️ truffle-config.js — La configuration essentielle

```javascript
module.exports = {
  networks: {
    // Réseau de développement (Ganache)
    development: {
      host: "127.0.0.1",
      port: 7545,          // Port de Ganache GUI
      network_id: "*"      // Accepte tous les IDs
    },
    // Réseau Ganache CLI
    ganache: {
      host: "127.0.0.1",
      port: 8545,          // Port de Ganache CLI
      network_id: "*"
    }
  },
  compilers: {
    solc: {
      version: "0.8.0"    // Version de Solidity
    }
  }
};
```

### 🔄 Workflow Truffle complet

```
1. Écrire le contrat (.sol)
        ↓
2. Compiler : truffle compile
        ↓
3. Créer le script de migration
        ↓
4. Déployer : truffle migrate --network ganache
        ↓
5. Tester : truffle test --network ganache
        ↓
6. Interagir : truffle console --network ganache
```

### 📝 Script de migration

```javascript
// migrations/2_deploy_greetings.js
const Greetings = artifacts.require("Greetings");

module.exports = function(deployer) {
    // Déployer avec "Bonjour!" comme message initial
    deployer.deploy(Greetings, "Bonjour!");
};
```

### 🧪 Tests Truffle (JavaScript)

```javascript
// test/greetings.test.js
const Greetings = artifacts.require("Greetings");

contract("Greetings", (accounts) => {
    let instance;

    beforeEach(async () => {
        // Déployer une nouvelle instance avant chaque test
        instance = await Greetings.new("Hello!");
    });

    it("should return the initial greeting", async () => {
        const msg = await instance.getGreetings();
        assert.equal(msg, "Hello!");
    });

    it("should update the greeting", async () => {
        await instance.setGreetings("Bonjour!");
        const msg = await instance.getGreetings();
        assert.equal(msg, "Bonjour!");
    });
});
```

```bash
# Lancer les tests
truffle test --network ganache
```

### 🎨 Frontend avec Drizzle (React)

```bash
# Installer Create React App
npm install -g create-react-app

# Créer l'application React dans un dossier "client"
create-react-app client
cd client

# Installer Drizzle (pont entre React et les smart contracts)
npm install @drizzle/react-plugin @drizzle/store --save

# Créer un lien symbolique vers les contrats compilés
cd src
ln -s ../../build/contracts contracts
cd ..

# Lancer l'application
npm start
```

#### Comment Drizzle connecte React aux contrats

```javascript
// client/src/App.js
import { Drizzle } from '@drizzle/store';
import { DrizzleProvider } from '@drizzle/react-plugin';
import Greetings from './contracts/Greetings.json';  // ABI du contrat

const drizzleOptions = {
    contracts: [Greetings]    // Contrats à charger
};

function App() {
    return (
        <DrizzleProvider options={drizzleOptions}>
            <MonComposant />
        </DrizzleProvider>
    );
}
```

### 💡 Le contrat Pet Shop (Adoption.sol)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract Adoption {
    // Tableau de 16 adresses Ethereum (une par animal)
    address[16] public adopters;

    // Adopter un animal (petId entre 0 et 15)
    function adopt(uint petId) public returns (uint) {
        require(petId >= 0 && petId <= 15, "Pet-ID out of range");
        adopters[petId] = msg.sender;  // msg.sender = adresse de l'appelant
        return petId;
    }

    // Voir tous les adoptants
    function getAdopters() public view returns (address[16] memory) {
        return adopters;
    }
}
```

---

## 7. Lab 7 — DApp : Plateforme de prépublication scientifique

### 🎯 Objectif

Créer une DApp qui permet à un chercheur de prouver qu'il a publié un document à une certaine date, de manière irréfutable.

### 🤔 Pourquoi la blockchain pour ça ?

```
Problème classique : Comment prouver qu'un document
existait AVANT une certaine date ?

Solution classique : Notaire (coûteux, centralisé)

Solution blockchain :
  1. Calculer le hash du document
  2. Stocker ce hash sur la blockchain (immuable + horodaté)
  3. N'importe qui peut vérifier l'existence du hash
     → Preuve irréfutable, décentralisée, pas chère
```

### 🏗️ Architecture de la DApp

```
┌─────────────────────────────────────────────────────┐
│                    UTILISATEUR                       │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│              FRONTEND (React / HTML)                 │
│  - Upload du document                                │
│  - Affichage du CID IPFS                            │
│  - Bouton "Publier sur blockchain"                   │
└──────┬───────────────────────────────┬──────────────┘
       │                               │
┌──────▼──────┐                ┌───────▼──────────────┐
│    IPFS     │                │  Smart Contract       │
│ (stockage   │                │  (Ethereum)           │
│  fichiers)  │                │  - Stocke le CID IPFS │
│ → retourne  │                │  - Horodatage         │
│   un CID    │                │  - Adresse auteur     │
└─────────────┘                └──────────────────────┘
```

### 🔗 IPFS : Le système de fichiers décentralisé

**IPFS (InterPlanetary File System)** stocke les fichiers de manière décentralisée. Chaque fichier reçoit un **CID** (Content Identifier) unique basé sur son contenu.

```
Fonctionnement :
  Document → [hachage cryptographique] → CID unique

Exemple de CID :
  QmZoiJNAvCffeEHBjk623Wh5btzfYeni9Z5XTqzZCamden

Avantage :
  Si le fichier change → Le CID change
  → Impossible de falsifier le contenu sans changer le CID
```

#### Alternatives à IPFS

| Solution     | Particularité                        |
| ------------ | ------------------------------------ |
| **Filecoin** | IPFS + incitations économiques       |
| **Storj**    | Chiffrement de bout en bout          |
| **Arweave**  | Stockage permanent (paiement unique) |
| **Sia**      | Contrats de stockage décentralisés   |

### 💻 Le Smart Contract (Publication.sol)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ScientificPublication {

    struct Publication {
        string ipfsCID;         // Identifiant IPFS du document
        address author;         // Adresse Ethereum de l'auteur
        uint256 timestamp;      // Horodatage blockchain
        string title;           // Titre du document
    }

    // Tableau de toutes les publications
    Publication[] public publications;

    // Événement déclenché lors d'une nouvelle publication
    event NewPublication(
        address indexed author,
        string ipfsCID,
        uint256 timestamp
    );

    // Publier un document
    function publish(string memory _cid, string memory _title) public {
        publications.push(Publication({
            ipfsCID: _cid,
            author: msg.sender,
            timestamp: block.timestamp,
            title: _title
        }));

        emit NewPublication(msg.sender, _cid, block.timestamp);
    }

    // Vérifier si un CID existe
    function verify(string memory _cid) public view returns (bool, uint256, address) {
        for (uint i = 0; i < publications.length; i++) {
            if (keccak256(bytes(publications[i].ipfsCID)) == keccak256(bytes(_cid))) {
                return (true, publications[i].timestamp, publications[i].author);
            }
        }
        return (false, 0, address(0));
    }

    // Nombre total de publications
    function getCount() public view returns (uint256) {
        return publications.length;
    }
}
```

### 🔧 Interaction React avec web3.js

```javascript
import Web3 from 'web3';
import { create } from 'ipfs-http-client';

// Connexion à MetaMask
const web3 = new Web3(window.ethereum);
await window.ethereum.request({ method: 'eth_requestAccounts' });

// Client IPFS
const ipfs = create({ host: 'ipfs.infura.io', port: 5001, protocol: 'https' });

// Uploader un fichier sur IPFS
const uploadToIPFS = async (file) => {
    const added = await ipfs.add(file);
    return added.path;  // Le CID
};

// Publier le CID sur la blockchain
const publishToBlockchain = async (cid, title) => {
    const accounts = await web3.eth.getAccounts();
    await contract.methods.publish(cid, title).send({
        from: accounts[0]
    });
};
```

---

## 8. Lab 8 — DApp : Application de Crowdfunding

### 🎯 Objectif

Développer une application de financement participatif décentralisée, avec gestion des délais et remboursement automatique.

### 🏗️ Architecture

```
┌───────────────────────────────────────────────────────┐
│                    CROWDFUNDING DAPP                   │
│                                                        │
│  Créateur de                                           │
│  campagne ──────▶ [Smart Contract] ◀────── Contributeurs
│                        │                              │
│                   Deadline ⏰                          │
│                        │                              │
│              ┌─────────┴─────────┐                    │
│              ▼                   ▼                    │
│         Objectif             Objectif                 │
│         atteint ✅           NON atteint ❌           │
│              │                   │                    │
│         Retrait                Remboursement          │
│         des fonds              automatique            │
└───────────────────────────────────────────────────────┘
```

### 💻 Le Smart Contract (Crowdfunding.sol)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Crowdfunding {

    address public creator;         // Créateur de la campagne
    uint256 public goal;            // Objectif en Wei
    uint256 public deadline;        // Timestamp de fin
    uint256 public totalFunds;      // Total collecté
    bool public goalReached;        // Objectif atteint ?
    bool public withdrawn;          // Fonds retirés ?

    // Contributions de chaque adresse
    mapping(address => uint256) public contributions;

    event ContributionReceived(address contributor, uint256 amount);
    event GoalReached(uint256 totalAmount);
    event RefundIssued(address contributor, uint256 amount);

    constructor(uint256 _goal, uint256 _durationDays) {
        creator = msg.sender;
        goal = _goal;
        deadline = block.timestamp + (_durationDays * 1 days);
    }

    // Contribuer à la campagne
    function contribute() public payable {
        require(block.timestamp < deadline, "Campaign ended");
        require(msg.value > 0, "Must send ETH");

        contributions[msg.sender] += msg.value;
        totalFunds += msg.value;

        emit ContributionReceived(msg.sender, msg.value);

        if (totalFunds >= goal) {
            goalReached = true;
            emit GoalReached(totalFunds);
        }
    }

    // Retirer les fonds (créateur uniquement, si objectif atteint)
    function withdraw() public {
        require(msg.sender == creator, "Only creator");
        require(goalReached, "Goal not reached");
        require(!withdrawn, "Already withdrawn");
        require(block.timestamp >= deadline, "Campaign not ended");

        withdrawn = true;
        payable(creator).transfer(totalFunds);
    }

    // Remboursement (si objectif non atteint)
    function refund() public {
        require(block.timestamp >= deadline, "Campaign not ended");
        require(!goalReached, "Goal was reached");
        require(contributions[msg.sender] > 0, "No contribution");

        uint256 amount = contributions[msg.sender];
        contributions[msg.sender] = 0;
        payable(msg.sender).transfer(amount);

        emit RefundIssued(msg.sender, amount);
    }

    // Voir le solde du contrat
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
}
```

### 🧪 Tests du Crowdfunding

```javascript
const Crowdfunding = artifacts.require("Crowdfunding");

contract("Crowdfunding", (accounts) => {
    const creator = accounts[0];
    const contributor1 = accounts[1];
    const contributor2 = accounts[2];

    let campaign;
    const goal = web3.utils.toWei("1", "ether");  // 1 ETH

    beforeEach(async () => {
        // Créer une campagne de 7 jours avec un objectif de 1 ETH
        campaign = await Crowdfunding.new(goal, 7, { from: creator });
    });

    it("accepts contributions", async () => {
        await campaign.contribute({
            from: contributor1,
            value: web3.utils.toWei("0.5", "ether")
        });
        const total = await campaign.totalFunds();
        assert.equal(total.toString(), web3.utils.toWei("0.5", "ether"));
    });

    it("detects goal reached", async () => {
        await campaign.contribute({
            from: contributor1,
            value: web3.utils.toWei("1", "ether")
        });
        const reached = await campaign.goalReached();
        assert.equal(reached, true);
    });
});
```

### 🎨 Frontend HTML/JS simple

```html
<!DOCTYPE html>
<html>
<head>
    <title>CrowdFunding DApp</title>
    <script src="https://cdn.jsdelivr.net/npm/web3/dist/web3.min.js"></script>
</head>
<body>
    <h1>🚀 Campagne de Crowdfunding</h1>

    <div id="info">
        <p>Objectif : <span id="goal">-</span> ETH</p>
        <p>Collecté : <span id="total">-</span> ETH</p>
        <p>Deadline : <span id="deadline">-</span></p>
    </div>

    <input type="number" id="amount" placeholder="Montant en ETH" step="0.01" />
    <button onclick="contribute()">Contribuer</button>
    <button onclick="refund()">Remboursement</button>

    <script>
        let web3, contract, accounts;

        // ABI et adresse du contrat déployé
        const contractABI = [/* ABI ici */];
        const contractAddress = "0x...";  // Adresse après déploiement

        async function init() {
            if (window.ethereum) {
                web3 = new Web3(window.ethereum);
                await window.ethereum.request({ method: 'eth_requestAccounts' });
                accounts = await web3.eth.getAccounts();
                contract = new web3.eth.Contract(contractABI, contractAddress);
                await updateInfo();
            }
        }

        async function updateInfo() {
            const goal = await contract.methods.goal().call();
            const total = await contract.methods.totalFunds().call();
            document.getElementById('goal').textContent =
                web3.utils.fromWei(goal, 'ether');
            document.getElementById('total').textContent =
                web3.utils.fromWei(total, 'ether');
        }

        async function contribute() {
            const amount = document.getElementById('amount').value;
            await contract.methods.contribute().send({
                from: accounts[0],
                value: web3.utils.toWei(amount, 'ether')
            });
            await updateInfo();
        }

        window.onload = init;
    </script>
</body>
</html>
```

---

## 9. Glossaire complet

| Terme              | Définition simple                                     |
| ------------------ | ----------------------------------------------------- |
| **Blockchain**     | Registre distribué, immuable et décentralisé          |
| **Block**          | Ensemble de transactions regroupées et validées       |
| **Hash**           | Empreinte numérique unique d'un fichier/bloc          |
| **Node (Nœud)**    | Participant au réseau qui stocke la blockchain        |
| **Genesis Block**  | Tout premier bloc de la blockchain (bloc #0)          |
| **Consensus**      | Accord entre les nœuds sur l'état valide de la chaîne |
| **PoW**            | Preuve de travail (mining, très gourmand en énergie)  |
| **PoA**            | Preuve d'autorité (validateurs de confiance, rapide)  |
| **PoS**            | Preuve de mise en jeu (Ethereum actuel)               |
| **Ether (ETH)**    | Cryptomonnaie native d'Ethereum                       |
| **Wei**            | Plus petite unité d'Ether (10^-18 ETH)                |
| **Gas**            | Coût d'exécution des opérations sur Ethereum          |
| **Smart Contract** | Programme auto-exécutable déployé sur blockchain      |
| **Solidity**       | Langage de programmation pour les smart contracts     |
| **ABI**            | Interface de description des fonctions d'un contrat   |
| **Bytecode**       | Code machine compilé pour l'EVM                       |
| **EVM**            | Machine virtuelle Ethereum (exécute les contrats)     |
| **DApp**           | Application décentralisée (backend sur blockchain)    |
| **Web3.js**        | Bibliothèque JS pour interagir avec Ethereum          |
| **MetaMask**       | Portefeuille Ethereum en extension de navigateur      |
| **Seed Phrase**    | 12 mots qui génèrent toutes vos clés Ethereum         |
| **Ganache**        | Blockchain Ethereum locale pour les tests             |
| **Truffle**        | Suite d'outils pour développer des DApps              |
| **Drizzle**        | Bibliothèque React pour les DApps avec Truffle        |
| **IPFS**           | Système de fichiers décentralisé peer-to-peer         |
| **CID**            | Identifiant unique de contenu sur IPFS                |
| **MultiChain**     | Plateforme de blockchain privée basée sur Bitcoin     |
| **Geth**           | Client Ethereum écrit en Go                           |
| **Bootnode**       | Nœud d'entrée pour bootstrapper un réseau Ethereum    |
| **Clique**         | Algorithme PoA d'Ethereum pour réseaux privés         |
| **Migration**      | Script de déploiement de contrats dans Truffle        |
| **msg.sender**     | Adresse Ethereum de l'appelant d'une fonction         |
| **mapping**        | Table de hachage en Solidity (clé → valeur)           |
| **event**          | Signal émis par un contrat (logs sur la blockchain)   |
| **Faucet**         | Service qui distribue des ETH de test gratuits        |
| **Testnet**        | Réseau Ethereum de test (Sepolia, Goerli)             |

---

## 10. Cheat Sheet — Commandes essentielles

### MultiChain

```bash
multichain-util create NOM          # Créer une blockchain
multichaind NOM -daemon             # Démarrer un nœud
multichain-cli NOM getinfo          # Infos générales
multichain-cli NOM getblockchainparams  # Paramètres
multichain-cli NOM listpermissions  # Permissions
multichain-cli NOM getaddresses     # Adresses wallet
multichain-cli NOM getpeerinfo      # Nœuds connectés
multichain-cli NOM issue ADDR ASSET QTTE 0.01  # Créer un asset
multichain-cli NOM sendasset ADDR ASSET QTTE   # Envoyer
multichain-cli NOM gettotalbalances # Solde total
multichain-cli NOM grant ADDR connect,send,receive  # Permissions
```

### Geth

```bash
geth --help                         # Aide
geth account new --datadir node1    # Créer un compte
geth init --datadir node1 genesis.json  # Initialiser
bootnode -genkey boot.key           # Clé bootnode
bootnode -nodekey boot.key -addr :30305  # Démarrer bootnode
geth --datadir node1 --port 30307 --bootnodes enode://... --networkid ID ...  # Démarrer nœud
geth attach node1/geth.ipc          # Console JS
```

### Console Geth (JavaScript)

```javascript
net.peerCount                       // Nb de pairs
admin.peers                         // Détails des pairs
eth.accounts                        // Comptes du nœud
eth.getBalance(eth.accounts[0])     // Solde en Wei
web3.fromWei(MONTANT, "ether")      // Wei → Ether
web3.toWei(1, "ether")              // Ether → Wei
eth.sendTransaction({from:A, to:B, value:V})  // Transaction
eth.blockNumber                     // Numéro du bloc actuel
```

### Solidity (bases)

```solidity
pragma solidity ^0.8.0;             // Version compilateur
contract MonContrat {}              // Définir un contrat
uint256 public maVar;               // Variable publique
string private monTexte;            // Variable privée
address public owner;               // Adresse Ethereum

// Constructeur
constructor(uint256 _val) { maVar = _val; }

// Fonction lecture (gratuite)
function get() public view returns (uint256) { return maVar; }

// Fonction écriture (coûte du gas)
function set(uint256 _val) public { maVar = _val; }

// Fonction payable (reçoit de l'ETH)
function pay() public payable { /* ... */ }

msg.sender    // Adresse de l'appelant
msg.value     // ETH envoyé avec la transaction (en Wei)
block.timestamp  // Timestamp actuel (en secondes Unix)
require(condition, "message")  // Vérification + revert si faux
```

### Truffle

```bash
truffle init                        # Nouveau projet
truffle unbox pet-shop              # Depuis un boilerplate
truffle compile                     # Compiler les contrats
truffle migrate --network ganache   # Déployer sur Ganache
truffle test --network ganache      # Lancer les tests
truffle console --network ganache   # Console interactive
truffle version                     # Versions
```

### npm / Node.js

```bash
npm init                            # Créer package.json
npm install --save PACKAGE          # Installer + sauver
npm install -g PACKAGE              # Installer globalement
npm test                            # Lancer les tests
npm start                           # Démarrer l'app
npm ls -gl                          # Lister les packages globaux
```

### Git des commandes pour le frontend

```bash
create-react-app client             # Créer une app React
cd client && npm start              # Démarrer React
npm install web3 --save             # Installer web3.js
npm install @drizzle/react-plugin @drizzle/store --save  # Drizzle
ln -s ../../build/contracts contracts  # Lien symbolique (Linux/Mac)
mklink /D contracts ..\..\build\contracts  # Lien symbolique (Windows)
```

---

## 📌 Conseils finaux pour réussir les labs

1. **Toujours noter vos clés et adresses** : À chaque création de compte, notez immédiatement l'adresse et conservez votre mot de passe.

2. **Utiliser des noms de réseaux uniques** : Choisissez un `chainId` unique pour votre réseau privé (ne pas utiliser 1 = Mainnet Ethereum).

3. **Garder les terminaux ouverts** : Le bootnode et les nœuds doivent rester actifs pendant toute la session.

4. **Compiler avant de déployer** : Toujours `truffle compile` puis `truffle migrate`.

5. **Ganache pour les tests** : Pour les labs, n'utilisez jamais le Mainnet (vrai argent !). Utilisez Ganache ou Sepolia testnet.

6. **Vérifier le gas** : Si une transaction échoue, c'est souvent un problème de gas ou de solde insuffisant.

7. **Lire les logs** : Les messages d'erreur de Geth et Truffle sont très informatifs. Prenez le temps de les lire.

8. **JSON Formatter** : Pour visualiser les outputs JSON complexes → [jsonformatter.curiousconcept.com](https://jsonformatter.curiousconcept.com)

---

*Guide réalisé à partir des labs DA51/DS55 — J. Gaber, UTBM* *Blockchain · Ethereum · Solidity · Truffle · DApps*






