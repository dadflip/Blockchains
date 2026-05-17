// Lab 6 - DApp Pet Adoption
// Interagit avec le contrat Adoption via MetaMask

const App = {
    web3: null,
    contract: null,
    account: null,
    contractAddress: null,
    
    // Donnees des animaux (correspondent au contrat)
    petsData: [
        { id: 0, name: "Fido", breed: "Golden Retriever", age: 3, location: "New York", emoji: "🐕" },
        { id: 1, name: "Whiskers", breed: "Siamese", age: 2, location: "Los Angeles", emoji: "🐱" },
        { id: 2, name: "Buddy", breed: "Labrador", age: 4, location: "Chicago", emoji: "🦮" },
        { id: 3, name: "Luna", breed: "Persian", age: 1, location: "Boston", emoji: "🐈" },
        { id: 4, name: "Max", breed: "German Shepherd", age: 5, location: "Seattle", emoji: "🐕‍🦺" },
        { id: 5, name: "Mittens", breed: "Tabby", age: 3, location: "Miami", emoji: "🐱" },
        { id: 6, name: "Bella", breed: "Beagle", age: 2, location: "Denver", emoji: "🐶" },
        { id: 7, name: "Simba", breed: "Maine Coon", age: 4, location: "Phoenix", emoji: "🦁" },
        { id: 8, name: "Rocky", breed: "Bulldog", age: 3, location: "Atlanta", emoji: "🐕" },
        { id: 9, name: "Coco", breed: "Poodle", age: 2, location: "Dallas", emoji: "🐩" },
        { id: 10, name: "Oreo", breed: "Tuxedo", age: 1, location: "Philadelphia", emoji: "🐱" },
        { id: 11, name: "Charlie", breed: "Pug", age: 5, location: "Houston", emoji: "🐶" },
        { id: 12, name: "Daisy", breed: "Cocker Spaniel", age: 3, location: "San Diego", emoji: "🐕" },
        { id: 13, name: "Shadow", breed: "Bombay", age: 2, location: "San Jose", emoji: "🐈‍⬛" },
        { id: 14, name: "Jack", breed: "Jack Russell", age: 4, location: "Austin", emoji: "🐕" },
        { id: 15, name: "Lily", breed: "Ragdoll", age: 1, location: "Jacksonville", emoji: "🐱" }
    ],
    
    // ABI du contrat (simplifie pour le frontend)
    contractABI: [
        {
            "inputs": [],
            "stateMutability": "nonpayable",
            "type": "constructor"
        },
        {
            "inputs": [{"internalType": "uint256", "name": "petId", "type": "uint256"}],
            "name": "adopt",
            "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
            "name": "adopters",
            "outputs": [{"internalType": "address", "name": "", "type": "address"}],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [],
            "name": "getAdopters",
            "outputs": [{"internalType": "address[16]", "name": "", "type": "address[16]"}],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [{"internalType": "uint256", "name": "petId", "type": "uint256"}],
            "name": "getPet",
            "outputs": [
                {"components": [{"internalType": "uint256", "name": "id", "type": "uint256"}, {"internalType": "string", "name": "name", "type": "string"}, {"internalType": "string", "name": "breed", "type": "string"}, {"internalType": "uint256", "name": "age", "type": "uint256"}, {"internalType": "string", "name": "location", "type": "string"}, {"internalType": "address", "name": "adopter", "type": "address"}], "internalType": "struct Adoption.Pet", "name": "", "type": "tuple"}
            ],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "inputs": [{"internalType": "uint256", "name": "petId", "type": "uint256"}],
            "name": "isAvailable",
            "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
            "stateMutability": "view",
            "type": "function"
        },
        {
            "anonymous": false,
            "inputs": [{"indexed": false, "internalType": "uint256", "name": "petId", "type": "uint256"}, {"indexed": false, "internalType": "address", "name": "adopter", "type": "address"}],
            "name": "PetAdopted",
            "type": "event"
        }
    ],

    // Initialisation
    init: async function() {
        // Verifier si MetaMask est installe
        if (typeof window.ethereum === 'undefined') {
            this.log('MetaMask non detecte. Veuillez installer MetaMask.', 'error');
            return;
        }
        
        this.log('MetaMask detecte. Cliquez sur "Connecter MetaMask" pour commencer.');
    },

    // Connexion a MetaMask
    connect: async function() {
        try {
            // Demander l'autorisation d'acceder aux comptes
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });
            
            this.account = accounts[0];
            document.getElementById('account').textContent = 
                this.account.substring(0, 6) + '...' + this.account.substring(38);
            
            // Initialiser Web3
            this.web3 = new Web3(window.ethereum);
            
            // Obtenir le reseau
            const chainId = await this.web3.eth.getChainId();
            const networkNames = {
                '1': 'Ethereum Mainnet',
                '11155111': 'Sepolia Testnet',
                '1337': 'Ganache Local',
                '1234567890': 'Geth Local'
            };
            document.getElementById('network').textContent = 
                networkNames[chainId] || 'Reseau inconnu (' + chainId + ')';
            
            this.log('Connecte avec succes: ' + this.account, 'success');
            
            // Afficher les sections
            document.getElementById('pets-section').style.display = 'block';
            document.getElementById('my-pets-section').style.display = 'block';
            
            // Charger le contrat
            await this.loadContract();
            
        } catch (error) {
            this.log('Erreur de connexion: ' + error.message, 'error');
            console.error(error);
        }
    },

    // Chargement du contrat
    loadContract: async function() {
        try {
            // Essayer de charger l'adresse depuis le fichier de build Truffle
            let contractAddress = localStorage.getItem('adoptionContractAddress');
            
            if (!contractAddress) {
                // Demander a l'utilisateur de saisir l'adresse
                contractAddress = prompt(
                    'Entrez l\'adresse du contrat Adoption deploye:\n\n' +
                    '(Vous pouvez la trouver avec: cd Lab6 && truffle networks)'
                );
                
                if (contractAddress) {
                    localStorage.setItem('adoptionContractAddress', contractAddress);
                }
            }
            
            if (!contractAddress) {
                this.log('Adresse du contrat non fournie', 'error');
                return;
            }
            
            this.contractAddress = contractAddress;
            document.getElementById('contract-address').textContent = 
                contractAddress.substring(0, 6) + '...' + contractAddress.substring(38);
            
            // Creer l'instance du contrat
            this.contract = new this.web3.eth.Contract(
                this.contractABI, 
                contractAddress
            );
            
            this.log('Contrat charge: ' + contractAddress, 'success');
            
            // Charger les donnees
            await this.loadPets();
            
            // Ecouter les evenements
            this.listenToEvents();
            
        } catch (error) {
            this.log('Erreur chargement contrat: ' + error.message, 'error');
            console.error(error);
        }
    },

    // Chargement des animaux
    loadPets: async function() {
        const petsGrid = document.getElementById('pets-grid');
        const myPetsDiv = document.getElementById('my-pets');
        
        petsGrid.innerHTML = '<p>Chargement...</p>';
        myPetsDiv.innerHTML = '';
        
        try {
            // Recuperer tous les adoptants
            const adopters = await this.contract.methods.getAdopters().call();
            let adoptedCount = 0;
            let myPets = [];
            
            // Generer les cartes
            let html = '';
            
            for (let i = 0; i < 16; i++) {
                const pet = this.petsData[i];
                const adopter = adopters[i];
                const isAdopted = adopter !== '0x0000000000000000000000000000000000000000';
                const isMine = adopter.toLowerCase() === this.account.toLowerCase();
                
                if (isAdopted) {
                    adoptedCount++;
                    if (isMine) {
                        myPets.push(pet);
                    }
                }
                
                html += this.createPetCard(pet, isAdopted, adopter, isMine);
            }
            
            petsGrid.innerHTML = html;
            document.getElementById('adopters-count').textContent = 
                adoptedCount + ' / 16';
            
            // Afficher mes animaux
            if (myPets.length > 0) {
                myPetsDiv.innerHTML = myPets.map(pet => `
                    <div class="pet-card">
                        <div class="pet-emoji">${pet.emoji}</div>
                        <div class="pet-name">${pet.name}</div>
                        <div class="pet-breed">${pet.breed}</div>
                        <div class="pet-info">${pet.age} an(s) - ${pet.location}</div>
                    </div>
                `).join('');
            } else {
                myPetsDiv.innerHTML = '<p>Vous n\'avez pas encore adopte d\'animal.</p>';
            }
            
            this.log(adoptedCount + ' animaux adoptes sur 16');
            
        } catch (error) {
            this.log('Erreur chargement animaux: ' + error.message, 'error');
            petsGrid.innerHTML = '<p>Erreur de chargement</p>';
        }
    },

    // Creation d'une carte animal
    createPetCard: function(pet, isAdopted, adopter, isMine) {
        const adoptedClass = isAdopted ? 'adopted' : '';
        const buttonText = isAdopted ? (isMine ? 'Votre animal' : 'Deja adopte') : 'Adopter';
        const buttonDisabled = isAdopted ? 'disabled' : '';
        const adopterInfo = isAdopted ? 
            `<div class="pet-adopter">Adopte par: ${adopter.substring(0, 6)}...</div>` : '';
        
        return `
            <div class="pet-card ${adoptedClass}">
                <div class="pet-emoji">${pet.emoji}</div>
                <div class="pet-name">${pet.name}</div>
                <div class="pet-breed">${pet.breed}</div>
                <div class="pet-info">${pet.age} an(s) - ${pet.location}</div>
                ${adopterInfo}
                <button class="adopt-btn ${adoptedClass}" 
                        onclick="App.handleAdopt(${pet.id})" 
                        ${buttonDisabled}>
                    ${buttonText}
                </button>
            </div>
        `;
    },

    // Gestion de l'adoption
    handleAdopt: async function(petId) {
        try {
            this.log('Adoption de l\'animal #' + petId + ' en cours...');
            
            // Envoyer la transaction
            const result = await this.contract.methods.adopt(petId).send({
                from: this.account,
                gas: 300000
            });
            
            this.log('Animal #' + petId + ' adopte avec succes!', 'success');
            console.log('Transaction:', result);
            
            // Recharger les animaux
            await this.loadPets();
            
        } catch (error) {
            this.log('Erreur adoption: ' + error.message, 'error');
            console.error(error);
        }
    },

    // Ecoute des evenements
    listenToEvents: function() {
        this.contract.events.PetAdopted({
            fromBlock: 'latest'
        })
        .on('data', (event) => {
            const { petId, adopter } = event.returnValues;
            this.log(`Evenement: Animal #${petId} adopte par ${adopter.substring(0, 6)}...`);
            this.loadPets(); // Rafraichir
        })
        .on('error', (error) => {
            console.error('Erreur evenement:', error);
        });
    },

    // Rafraichir les donnees
    refreshData: async function() {
        this.log('Rafraichissement des donnees...');
        await this.loadPets();
        this.log('Donnees rafraichies', 'success');
    },

    // Logging
    log: function(message, type = '') {
        const logDiv = document.getElementById('events-log');
        const timestamp = new Date().toLocaleTimeString();
        const item = document.createElement('div');
        item.className = 'event-item ' + type;
        item.textContent = `[${timestamp}] ${message}`;
        logDiv.insertBefore(item, logDiv.firstChild);
        
        // Garder seulement les 20 derniers messages
        while (logDiv.children.length > 20) {
            logDiv.removeChild(logDiv.lastChild);
        }
    }
};

// Initialisation au chargement de la page
window.addEventListener('load', () => {
    App.init();
});

// Ecouter les changements de compte MetaMask
if (window.ethereum) {
    window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
            App.account = accounts[0];
            document.getElementById('account').textContent = 
                accounts[0].substring(0, 6) + '...' + accounts[0].substring(38);
            App.log('Compte change: ' + accounts[0], 'success');
            App.loadPets();
        }
    });
    
    window.ethereum.on('chainChanged', (chainId) => {
        App.log('Reseau change. Rechargement...', 'success');
        window.location.reload();
    });
}
