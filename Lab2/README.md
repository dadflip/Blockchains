# Lab 2 — Ethereum avec Geth : Réseau privé & transactions

## 🎯 Objectif
Créer un réseau Ethereum privé avec deux nœuds, utiliser l'algorithme PoA Clique, et effectuer des transferts d'Ether.

## 🛠️ Prérequis
- **Geth** (client Ethereum) version 1.17+ installé
- **Clef** (signer Ethereum) — inclus avec Geth

### Installation Geth sur Windows
Télécharger depuis : https://geth.ethereum.org/downloads

Vérifier l'installation :
```cmd
geth --version
clef --version
```

> **⚠️ Important** : Dans Geth 1.17+, le module `personal` et `--unlock` sont **dépréciés**. Les transactions doivent être signées avec **Clef**.

## 📁 Structure
```
Lab2/
├── genesis.json          ← Configuration du bloc genesis
├── node1/                ← Données du nœud 1
│   ├── keystore/         ← Clés chiffrées
│   └── geth/             ← Blockchain
├── node2/                ← Données du nœud 2
└── README.md             ← Ce fichier
```

## 🚀 Guide pas à pas

### ÉTAPE 1 : Créer les comptes

**Nœud 1** :
```cmd
cd Lab2
geth --datadir node1 account new
```
→ Notez l'adresse (ex: `0x7E1B88...`)
→ Définissez un mot de passe

**Nœud 2** :
```cmd
geth --datadir node2 account new
```
→ Notez l'adresse (ex: `0x987992...`)
→ Définissez un mot de passe

### ÉTAPE 2 : Configurer genesis.json

Éditer `genesis.json` et remplacer :
- `VALIDATOR_ADDRESS` → Adresse nœud 1 **sans le 0x**
- `NODE1_ADDRESS` → Adresse nœud 1 **sans le 0x**
- `NODE2_ADDRESS` → Adresse nœud 2 **sans le 0x**

### ÉTAPE 3 : Initialiser les nœuds

```cmd
geth init --datadir node1 genesis.json
geth init --datadir node2 genesis.json
```

### ÉTAPE 4 : Démarrer Node 1

**Terminal 1** — Nœud 1 (doit rester ouvert) :
```cmd
geth --datadir node1 --port 30307 --networkid 1234567890 --http --http.port 8545 --authrpc.port 8551 --http.api "eth,net,web3,admin"
```

> **Note** : Plus de `--unlock` — les comptes sont déverrouillés via Clef.

### ÉTAPE 5 : Démarrer Clef pour Node 1

**Terminal 2** — Clef Node 1 (doit rester ouvert) :
```cmd
cd Lab2
clef --keystore node1\keystore --configdir node1\clef --chainid 1234567890 --http --http.port 8550 --http.vhosts "*" --http.corsdomain "*"
```

→ Clef va demander d'initialiser le master seed (premier lancement). Suivez les instructions.

→ **Important** : Clef va générer un fichier `ruleset.js`. Pour ce lab, acceptez les règles par défaut.

### ÉTAPE 6 : Obtenir l'enode du Node 1

**Option A : Via les logs** (plus simple)
→ Cherchez dans les logs du Node 1 la ligne : `self=enode://...`

**Option B : Via IPC**
```cmd
geth attach \\.\pipe\geth.ipc --exec "admin.nodeInfo.enode"
```

**Option C : Console interactive**
```cmd
geth attach http://127.0.0.1:8545
```
Puis tapez : `admin.nodeInfo.enode`

→ Copiez l'URL complète (format: `enode://...@...:...`)

### ÉTAPE 7 : Démarrer Node 2

**Terminal 3** — Nœud 2 (doit rester ouvert) :
```cmd
geth --datadir node2 --port 30308 --ipcpath \\.\pipe\geth2.ipc --bootnodes "ENODE_DU_NODE1" --networkid 1234567890 --http --http.port 8546 --authrpc.port 8552 --http.api "eth,net,web3,admin"
```

Remplacez `ENODE_DU_NODE1` par l'URL copiée à l'étape 6.

### ÉTAPE 8 : Démarrer Clef pour Node 2

**Terminal 4** — Clef Node 2 (doit rester ouvert) :
```cmd
cd Lab2
clef --keystore node2\keystore --configdir node2\clef --chainid 1234567890 --http --http.port 8553 --http.vhosts "*" --http.corsdomain "*"
```

### ÉTAPE 9 : Console et transactions

**Console nœud 1** :
```cmd
geth attach \\.\pipe\geth.ipc
```

**Console nœud 2** :
```cmd
geth attach \\.\pipe\geth2.ipc
```

#### Vérifier la connexion
```javascript
// Vérifier les pairs
net.peerCount
admin.peers

// Vérifier le solde (en Wei)
eth.getBalance(eth.accounts[0])

// Convertir en Ether
web3.fromWei(eth.getBalance(eth.accounts[0]), "ether")
```

#### Envoyer une transaction (via Clef)

**Méthode 1 : Script avec Clef**

Créez un fichier `send_tx.js` :
```javascript
// send_tx.js
const tx = {
    from: "0xADRESSE_NODE1",
    to: "0xADRESSE_NODE2",
    value: "0xDE0B6B3A7640000",  // 1 ETH en hex (10^18)
    gas: 21000,
    gasPrice: "0x1"
};

// Signer avec Clef
const signed = clef.signTransaction(tx);
eth.sendRawTransaction(signed.raw);
```

**Méthode 2 : RPC avec Clef**

Utilisez `curl` pour appeler Clef et signer la transaction :
```cmd
curl -X POST http://127.0.0.1:8550 \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"account_signTransaction","params":[{"from":"0xADRESSE_NODE1","to":"0xADRESSE_NODE2","value":"0xDE0B6B3A7640000","gas":"0x5208","gasPrice":"0x1","nonce":"0x0"}],"id":1}'
```

**Méthode 3 : Geth + Clef intégré**

Redémarrez Geth avec l'option `--signer` :
```cmd
geth --datadir node1 --port 30307 --networkid 1234567890 --signer http://127.0.0.1:8550 --http --http.port 8545 --authrpc.port 8551 --http.api "eth,net,web3,admin"
```

Puis dans la console :
```javascript
eth.sendTransaction({
    from: eth.accounts[0],
    to: '0xADRESSE_NODE2',
    value: web3.toWei(1, "ether")
})
```
→ Clef va demander confirmation dans son terminal.

## 📋 Commandes essentielles

| Action | Commande |
|--------|----------|
| Créer compte | `geth --datadir node1 account new` |
| Initialiser | `geth init --datadir node1 genesis.json` |
| Démarrer nœud | `geth --datadir node1 --port 30307 ...` |
| Démarrer Clef | `clef --keystore node1\keystore --chainid 1234567890 --http` |
| Console | `geth attach \\.\pipe\geth.ipc` |
| Voir pairs | `net.peerCount` / `admin.peers` |
| Solde | `eth.getBalance(eth.accounts[0])` |

## 💰 Unités Ethereum

- 1 Ether = 10^18 Wei
- 1 Ether = 10^9 Gwei

Conversions :
```javascript
web3.toWei(1, "ether")          // → 1000000000000000000
web3.fromWei(1000, "ether")     // → "0.000000000000001"
```

## 🔧 Dépannage

**"Could not connect"** : Vérifiez que les nœuds tournent et que le `--bootnodes` est correct.

**"Clef: account not found"** : Vérifiez le `--keystore` pointe vers le bon dossier.

**"Different chain ID"** : Vérifiez `--networkid 1234567890` sur tous les nœuds et Clef.

**"personal is not defined"** : Le module `personal` n'existe plus dans Geth 1.17+. Utilisez Clef.

**"authentication needed"** : Le compte n'est pas déverrouillé. Redémarrez Geth avec `--signer http://127.0.0.1:8550`.

---

## 📝 Changements Geth 1.17+

| Ancien (Geth < 1.17) | Nouveau (Geth 1.17+) |
|---------------------|---------------------|
| `--unlock` | ❌ Supprimé — utiliser Clef |
| `--password` | ❌ Supprimé — utiliser Clef |
| `personal.unlockAccount()` | ❌ Supprimé — utiliser Clef |
| `personal` module | ❌ Supprimé — utiliser Clef |
| `--allow-insecure-unlock` | ❌ Déprécié |
| Clef externe | ✅ Recommandé |
| `--signer` | ✅ Nouvelle option |
