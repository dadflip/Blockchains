# Lab 5 — MetaMask : Votre portefeuille Ethereum

## 🎯 Objectif
Installer et configurer MetaMask pour interagir avec la blockchain Ethereum et votre réseau local.

## 🦊 Qu'est-ce que MetaMask ?

MetaMask est un **portefeuille Ethereum** sous forme d'extension de navigateur qui permet de :
- Gérer vos comptes Ethereum et clés privées
- Signer des transactions
- Interagir avec des DApps directement depuis le navigateur

```
Navigateur + MetaMask
      │
      ▼
  DApp (site web)
      │
      ▼
  Blockchain Ethereum
```

## 🛠️ Installation

### ÉTAPE 1 : Installer l'extension

1. Allez sur : https://metamask.io/download/
2. Choisissez votre navigateur (Chrome, Firefox, Edge)
3. Cliquez sur "Install"

### ÉTAPE 2 : Créer un nouveau wallet

1. Ouvrez l'extension MetaMask (icône renard 🦊)
2. Cliquez sur "Create a new wallet"
3. Acceptez les conditions d'utilisation
4. Créez un mot de passe (minimum 8 caractères)

### ÉTAPE 3 : Sauvegarder la Seed Phrase

⚠️ **ÉTAPE CRITIQUE** ⚠️

MetaMask affiche **12 mots** (phrase de récupération). C'est votre clé maître.

```
RÈGLES D'OR :
✅ Notez-la sur papier
✅ Rangez-la en lieu sûr (coffre-fort, etc.)
❌ Ne jamais la partager
❌ Ne jamais la taper sur un site non officiel
❌ Ne jamais la stocker en ligne (cloud, email, etc.)
❌ Ne jamais la photographier sur téléphone
```

Pour vérifier que vous l'avez bien notée, MetaMask vous demandera de compléter certains mots.

## 🔧 Configuration pour le Lab

### ÉTAPE 4 : Ajouter le réseau local

Par défaut, MetaMask est sur **Ethereum Mainnet**. Pour les labs, ajoutez votre réseau local :

1. Cliquez sur le réseau en haut ("Ethereum Mainnet")
2. Sélectionnez "Add network"
3. Cliquez "Add a network manually"
4. Remplissez :

| Paramètre | Valeur |
|-----------|--------|
| Network name | `Ganache Local` (ou `Geth Local`) |
| RPC URL | `http://127.0.0.1:8545` |
| Chain ID | `1337` (pour Ganache) ou `1234567890` (pour votre Geth) |
| Currency symbol | `ETH` |

5. Cliquez "Save"

### ÉTAPE 5 : Importer un compte Ganache/Geth

Pour interagir avec vos comptes existants :

**Option A : Depuis Ganache (detaillé)**

1. **Lancer Ganache** (si ce n'est pas déjà fait) :
   ```cmd
   cd Lab3
   npx ganache --server.port 8545
   ```

2. **Copier la clé privée** depuis les logs Ganache :
   ```
   Private Keys
   ==================
   (0) 0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d
   ```
   
   > ⚠️ **C'est une clé de test sur Ganache locale. Ne l'utilisez jamais sur Mainnet !**

3. **Importer dans MetaMask** :
   - Cliquez sur votre compte actuel (nom + avatar en haut)
   - Sélectionnez **"Import account"** (Importer un compte)
   - Type : **"Private Key"** (Clé privée)
   - Collez la clé : `0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d`
   - Cliquez **"Import"**

4. **Vérifier** :
   - Le compte s'affiche avec le nom "Account 2"
   - L'adresse correspond à Ganache (ex: `0x7E1B88...`)
   - Solde : **1000 ETH** (fournis par Ganache)

**Option B : Depuis Geth (Lab 2)**
1. Exportez la clé privée depuis le keystore :
   ```cmd
   geth account extract --datadir node1
   ```
2. Saisissez le mot de passe du compte
3. Copiez la clé privée affichée
4. Importez dans MetaMask comme pour l'Option A

#### ❓ Faut-il ajouter tous les comptes ?

**Non**, vous n'avez pas besoin d'ajouter tous les comptes. Ajoutez seulement :
- **1 compte** pour tester les lectures (gratuites)
- **1-2 comptes** pour tester les transactions entre comptes

En général, **2 comptes suffisent** pour la plupart des labs :
- Compte A : pour envoyer des transactions
- Compte B : pour recevoir et vérifier

Les 10 comptes Ganache servent uniquement si vous testez des scénarios multi-utilisateurs.

## 🚰 Obtenir des ETH de test (Faucets)

Pour Sepolia testnet :

1. Allez sur : https://sepoliafaucet.com/
2. Créez un compte Alchemy (gratuit)
3. Collez votre adresse MetaMask
4. Recevez des ETH de test gratuits

## 🔐 Récupération des clés

Si vous perdez vos clés, vous pouvez les récupérer avec la seed phrase :

1. Allez sur : https://iancoleman.io/bip39/
2. Section "BIP39 Mnemonic" → entrez vos 12 mots
3. Sélectionnez "ETH - Ethereum" dans Coin
4. Section "Derived Addresses" → toutes vos adresses + clés privées

⚠️ **Faites ceci hors ligne pour plus de sécurité !**

## 🎯 Prochaine étape

Une fois MetaMask configuré :
- **Lab 6** : Créer une DApp avec interface web qui utilise MetaMask pour interagir avec le contrat Greetings

## 📋 Récapitulatif des réseaux

| Réseau | Chain ID | Usage |
|--------|----------|-------|
| Ethereum Mainnet | 1 | Vrai argent, production |
| Sepolia | 11155111 | Testnet public, ETH gratuits |
| Ganache Local | 1337 | Tests locaux |
| Geth Local (Lab 2) | 1234567890 | Votre réseau privé |

## 🔧 Dépannage

**"Cannot connect to network"** : Vérifiez que Ganache ou Geth tourne sur le port 8545

**"Invalid chain ID"** : Utilisez 1337 pour Ganache, ou votre chainId personnalisé pour Geth

**"Insufficient funds"** : Sur un testnet, utilisez un faucet. En local, les comptes ont des ETH automatiquement.
