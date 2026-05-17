const { Web3 } = require('web3');
const compiledContract = require('../Lab3/compile.js');

// Connexion a Ganache (ou votre reseau local)
const web3 = new Web3('http://127.0.0.1:8545');

async function interact() {
    try {
        // Recuperer les comptes
        const accounts = await web3.eth.getAccounts();
        console.log('Comptes disponibles:', accounts.length);
        console.log('Compte 1:', accounts[0]);
        
        // Extraire ABI et bytecode
        const contractData = compiledContract.contracts['greetings.sol']['Greetings'];
        const abi = contractData.abi;
        const bytecode = contractData.evm.bytecode.object;
        
        console.log('\n=== Deploiement du contrat ===');
        
        // Deployer le contrat
        const contract = await new web3.eth.Contract(abi)
            .deploy({
                data: '0x' + bytecode,
                arguments: ['Bonjour depuis Lab 4!']
            })
            .send({ 
                from: accounts[0], 
                gas: '1000000' 
            });
        
        console.log('Contrat deploye a:', contract.options.address);
        
        // Appeler getGreetings (lecture, gratuite)
        console.log('\n=== Lecture du message ===');
        const message = await contract.methods.getGreetings().call();
        console.log('Message actuel:', message);
        
        // Modifier le message (transaction, coute du gas)
        console.log('\n=== Modification du message ===');
        await contract.methods.setGreetings('Hello Lab 4!').send({
            from: accounts[0],
            gas: '100000'
        });
        console.log('Message modifie!');
        
        // Relire le nouveau message
        const newMessage = await contract.methods.getGreetings().call();
        console.log('Nouveau message:', newMessage);
        
        // Tester avec un autre compte
        if (accounts.length > 1) {
            console.log('\n=== Test avec compte 2 ===');
            await contract.methods.setGreetings('Message du compte 2').send({
                from: accounts[1],
                gas: '100000'
            });
            const msg2 = await contract.methods.getGreetings().call();
            console.log('Message par compte 2:', msg2);
        }
        
        console.log('\n=== Interaction terminee ===');
        
    } catch (error) {
        console.error('Erreur:', error.message);
        process.exit(1);
    }
}

interact();
