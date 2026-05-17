# Lab 3 — Smart Contracts avec Solidity

## 🎯 Objectif
Écrire un smart contract en Solidity, le compiler, le tester avec Mocha, et comprendre le cycle de vie complet.

## 🤔 C'est quoi un Smart Contract ?

Un smart contract est un **programme auto-executable** stocke sur la blockchain.

```
Smart Contract = Code + Donnees, deploye sur la blockchain
                 → Immuable une fois deploye
                 → Execution automatique
                 → Transparent et verifiable
```

## 🛠️ Prérequis

- **Node.js** version 18+ : https://nodejs.org
- **npm** (inclus avec Node.js)

Verifier l'installation :
```cmd
node -v
npm -v
```

## 📁 Structure du projet

```
Lab3/
├── contracts/
│   └── greetings.sol       ← Smart contract Solidity
├── test/
│   └── greetings.test.js  ← Tests avec Mocha
├── compile.js             ← Script de compilation
├── package.json           ← Dependances npm
└── README.md              ← Ce fichier
```

## 🚀 Guide pas à pas

### ÉTAPE 1 : Initialiser le projet

```cmd
cd Lab3
npm install
```

→ Cela installe : `solc`, `mocha`, `ganache`, `web3`

### ÉTAPE 2 : Examiner le contrat

Ouvrir `contracts/greetings.sol` :

```solidity
contract Greetings {
    string message;

    constructor(string memory initialMessage) {
        message = initialMessage;
    }

    function setGreetings(string memory newMessage) public {
        message = newMessage;
    }

    function getGreetings() public view returns (string memory) {
        return message;
    }
}
```

#### 🔍 Explications

| Element | Signification |
|---------|---------------|
| `contract` | Definit un contrat (comme une classe) |
| `string message` | Variable persistante sur la blockchain |
| `constructor` | Execute au deploiement, une seule fois |
| `public` | Accessible de l'exterieur |
| `view` | Ne modifie pas l'etat (gratuit) |
| `memory` | Variable temporaire (RAM) |

### ÉTAPE 3 : Compiler le contrat

```cmd
npm run compile
```

ou

```cmd
node compile.js
```

→ Affiche l'**ABI** et le **Bytecode**

### ÉTAPE 4 : Executer les tests

```cmd
npm test
```

#### Resultat attendu :
```
  Greetings Contract
    ✔ deploys a contract
    ✔ has a default greeting
    ✔ can change the greeting
    ✔ returns updated greeting

  4 passing (XXXms)
```

## 📋 Commandes essentielles

| Action | Commande |
|--------|----------|
| Installer deps | `npm install` |
| Compiler | `npm run compile` |
| Tester | `npm test` |

## 🔧 Dépannage

**"Cannot find module 'solc'"** : Lancez `npm install`

**"Compilation failed"** : Verifiez la syntaxe Solidity

**"No tests found"** : Verifiez que `test/greetings.test.js` existe

---

## 📝 Glossaire Solidity

| Terme | Definition |
|-------|------------|
| **Contract** | Programme deploye sur la blockchain |
| **ABI** | Interface pour interagir avec le contrat |
| **Bytecode** | Code machine executable par l'EVM |
| **Gas** | Cout de l'execution sur la blockchain |
| **View** | Fonction de lecture seule (gratuite) |
| **Transaction** | Modification de l'etat (payante) |
