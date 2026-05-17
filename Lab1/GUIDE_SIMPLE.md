# Lab 1 MultiChain - Guide Simplifié (Sans AppData)

## PRINCIPE
MultiChain gère automatiquement ses dossiers dans AppData. **Ne pas créer de dossiers manuellement.**

## Architecture

```
Terminal 1            Terminal 2            Terminal 3
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│ multichaind │      │ multichaind │      │ multichain- │
│ myChain     │◄────►│ myChain     │      │ cli         │
│ (port défaut)│     │ (port 7730) │      │ (commandes) │
└─────────────┘      └─────────────┘      └─────────────┘
       │                    │
       └────────────────────┘
              │
       AppData\MultiChain\ (géré automatiquement)
```

---

## ✅ ETAPE 1: Créer la blockchain

**Terminal 1** (unique, temporaire):

```cmd
cd Lab1
.\multichain\multichain-util.exe create myChain
```

**Résultat**: MultiChain crée la config dans AppData automatiquement.

---

## ✅ ETAPE 2: Démarrer le Nœud 1

**Terminal 2** (doit rester ouvert):

```cmd
cd Lab1
.\multichain\multichaind.exe myChain
```

**⚠️ Laissez ce terminal ouvert !**

Attendre 10 secondes que le nœud démarre.

---

## ✅ ETAPE 3: Vérifier et obtenir l'adresse

**Terminal 3** (commandes):

```cmd
cd Lab1

# Vérifier le nœud
.\multichain\multichain-cli.exe myChain getinfo

# Obtenir l'adresse du wallet
.\multichain\multichain-cli.exe myChain getaddresses
```

**Notez l'adresse** (ex: `1XXXXXXXX...`) pour l'étape suivante.

Notez aussi le `nodeaddress` (format: `myChain@IP:PORT`) pour le nœud 2.

---

## ✅ ETAPE 4: Créer la cryptomonnaie

**Terminal 3**:

```cmd
.\multichain\multichain-cli.exe myChain issue ADRESSE myCryptoMoney 500 0.01
```

Remplacez `ADRESSE` par celle notée à l'étape 3.

**Vérifier**:
```cmd
.\multichain\multichain-cli.exe myChain listassets
.\multichain\multichain-cli.exe myChain gettotalbalances
```

---

## ✅ ETAPE 5: Créer le Nœud 2 (OPTIONNEL)

### 5.1 Démarrer le nœud 2

**Terminal 4** (doit rester ouvert):

```cmd
cd Lab1
.\multichain\multichaind.exe myChain@IP:PORT -port=7730 -rpcport=7729
```

Remplacez `IP:PORT` par l'adresse du nœud 1 obtenue à l'étape 3.

**Exemple**:
```cmd
mkdir myChain_node2
.\multichain\multichaind.exe myChain@IP:PORT-datadir=myChain_node2 -port=7730 -rpcport=7729
```

**⚠️ Laissez ce terminal ouvert !**

### 5.2 Autoriser la connexion depuis le Nœud 1

**Terminal 3**:

```cmd
# Voir les demandes de connexion
.\multichain\multichain-cli.exe myChain getpeerinfo

# Autoriser le nœud 2 (remplacez ADRESSE_NOEUD2)
.\multichain\multichain-cli.exe myChain grant ADRESSE_NOEUD2 connect,send,receive
```

### 5.3 Redémarrer le Nœud 2

Dans **Terminal 4**, faites `Ctrl+C` pour arrêter, puis relancez:

```cmd
.\multichain\multichaind.exe myChain_node2 -port=7730 -rpcport=7729
```

**Pourquoi ?** Après l'autorisation, le nœud 2 peut se connecter sans l'adresse @IP:PORT.

---

## ✅ ETAPE 6: Transactions

### Voir les soldes

**Nœud 1** (Terminal 3):
```cmd
.\multichain\multichain-cli.exe myChain gettotalbalances
```

**Nœud 2** (Terminal 3, avec -rpcport pour cibler le nœud 2):
```cmd
.\multichain\multichain-cli.exe myChain -rpcport=7729 gettotalbalances
```

### Envoyer de l'argent

**Terminal 3**:
```cmd
# Obtenir l'adresse du nœud 2 d'abord
.\multichain\multichain-cli.exe myChain -rpcport=7729 getaddresses

# Envoyer (remplacez ADRESSE_NOEUD2)
.\multichain\multichain-cli.exe myChain sendasset ADRESSE_NOEUD2 myCryptoMoney 50
```

---

## 🛑 Arrêter proprement

Dans **Terminal 3**:
```cmd
# Arrêter nœud 1
.\multichain\multichain-cli.exe myChain stop

# Arrêter nœud 2
.\multichain\multichain-cli.exe myChain -rpcport=7729 stop
```

Ou tuer tous les processus (si bloqué):
```cmd
taskkill /F /IM multichaind.exe
```

---

## 🧹 Nettoyage (quand tout est terminé)

```cmd
rmdir /S /Q "%APPDATA%\MultiChain\myChain"
rmdir /S /Q "%APPDATA%\MultiChain\myChain.1" 2>nul
```

Ou nettoyage complet:
```cmd
rmdir /S /Q "%APPDATA%\MultiChain"
```

---

## 📋 Récapitulatif des commandes essentielles

| Action | Commande |
|--------|----------|
| Créer | `multichain-util create myChain` |
| Démarrer nœud 1 | `multichaind myChain` |
| Démarrer nœud 2 | `multichaind myChain@IP:PORT -port=7730 -rpcport=7729` |
| Info nœud 1 | `multichain-cli myChain getinfo` |
| Info nœud 2 | `multichain-cli myChain -rpcport=7729 getinfo` |
| Créer asset | `multichain-cli myChain issue ADRESSE NOM QTE PREC` |
| Envoyer | `multichain-cli myChain sendasset DEST NOM QTE` |
| Soldes nœud 1 | `multichain-cli myChain gettotalbalances` |
| Soldes nœud 2 | `multichain-cli myChain -rpcport=7729 gettotalbalances` |
| Arrêter nœud 1 | `multichain-cli myChain stop` |
| Arrêter nœud 2 | `multichain-cli myChain -rpcport=7729 stop` |

---

## 🔧 Si vous avez des problèmes

**"Blockchain already exists"** :
```cmd
rmdir /S /Q "%APPDATA%\MultiChain\myChain"
```

**"Cannot connect"** (nœud 2):
- Vérifiez le firewall Windows
- Vérifiez que le nœud 1 a autorisé le nœud 2 avec `grant`

**"Port already in use"** :
- Changez le port: `-port=7731` au lieu de 7730

**Voir les logs**:
Les logs sont dans AppData, mais vous n'avez pas besoin d'y aller. Utilisez `getinfo` pour le statut.
