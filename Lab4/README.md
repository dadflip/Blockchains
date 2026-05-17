# Lab 4 — Interaction avec Smart Contract via Web3.js

## 🎯 Objectif
Interagir avec le smart contract Greetings (créé dans le Lab 3) via un script Node.js utilisant Web3.js.

## 🤔 Pourquoi ce Lab ?

Après avoir compilé et testé un contrat, il faut savoir **interagir avec lui** en conditions réelles :
- Déployer sur un vrai réseau (ou Ganache)
- Appeler des fonctions de lecture
- Envoyer des transactions de modification
- Gérer plusieurs comptes

## 🛠️ Prérequis

- Node.js et npm
- Le Lab 3 doit être compilé (`../Lab3/compile.js` doit exister)
- Ganache ou un réseau Ethereum local accessible sur `http://127.0.0.1:8545`

## 📁 Structure

```
Lab4/
├── interact.js      ← Script d'interaction
├── package.json    ← Dépendances
└── README.md       ← Ce fichier
```

## 🚀 Guide pas à pas

### ÉTAPE 1 : Installer les dépendances

```cmd
cd Lab4
npm install
```

### ÉTAPE 2 : S'assurer que Ganache tourne

Si vous utilisez Ganache CLI (du Lab 3) :
```cmd
cd Lab3
npx ganache --server.port 8545
```

Ou vérifiez que votre réseau local Geth (Lab 2) est démarré avec `--http` sur le port 8545.

### ÉTAPE 3 : Exécuter le script

```cmd
cd Lab4
npm start
```

#### Résultat attendu :
```
Comptes disponibles: 10
Compte 1: 0x...

=== Déploiement du contrat ===
Contrat déployé à: 0x...

=== Lecture du message ===
Message actuel: Bonjour depuis Lab 4!

=== Modification du message ===
Message modifié!
Nouveau message: Hello Lab 4!

=== Test avec compte 2 ===
Message par compte 2: Message du compte 2

=== Interaction terminée ===
```

## 📋 Ce que fait le script

| Étape | Action | Méthode Web3.js |
|-------|--------|-----------------|
| 1 | Connexion | `new Web3('http://...')` |
| 2 | Déploiement | `contract.deploy().send()` |
| 3 | Lecture | `contract.methods.getGreetings().call()` |
| 4 | Écriture | `contract.methods.setGreetings().send()` |

## 🔧 Dépannage

**"Cannot find module '../Lab3/compile.js'"** : Allez dans le Lab 3 et compilez d'abord : `npm run compile`

**"Connection refused"** : Vérifiez que Ganache ou Geth tourne sur le port 8545

**"Insufficient funds"** : Le compte n'a pas assez d'ETH. Sur Ganache, les comptes ont 1000 ETH par défaut.

## 📝 Concepts clés

| Concept | Explication |
|---------|-------------|
| **call()** | Lecture seule, gratuite, immédiate |
| **send()** | Transaction, coûte du gas, minée dans un bloc |
| **ABI** | Interface du contrat (fournie par compile.js) |
| **gas** | Limite de coût pour la transaction |
