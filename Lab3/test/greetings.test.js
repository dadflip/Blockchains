const assert = require('assert');
const ganache = require('ganache');
const { Web3 } = require('web3');
const compiledContract = require('../compile.js');

// Creer une instance web3 connectee a Ganache
const web3 = new Web3(ganache.provider());

let accounts;
let greetings;
let contractAbi;
let contractBytecode;

before(async () => {
    // Recuperer les comptes Ganache
    accounts = await web3.eth.getAccounts();
    
    // Extraire ABI et bytecode du contrat compile
    const contractData = compiledContract.contracts['greetings.sol']['Greetings'];
    contractAbi = contractData.abi;
    contractBytecode = contractData.evm.bytecode.object;
});

// Executer AVANT chaque test
describe('Greetings Contract', () => {
    beforeEach(async () => {
        // Deployer le contrat pour chaque test
        greetings = await new web3.eth.Contract(contractAbi)
            .deploy({
                data: '0x' + contractBytecode,
                arguments: ['Bonjour UTBM!']
            })
            .send({ from: accounts[0], gas: '1000000' });
    });

    // Test 1 : Deploiement
    it('deploys a contract', () => {
        assert.ok(greetings.options.address);
        console.log('   → Adresse du contrat:', greetings.options.address);
    });

    // Test 2 : Verifier le message initial
    it('has a default greeting', async () => {
        const message = await greetings.methods.getGreetings().call();
        assert.equal(message, 'Bonjour UTBM!');
    });

    // Test 3 : Modifier le message
    it('can change the greeting', async () => {
        await greetings.methods.setGreetings('Hello World!').send({ 
            from: accounts[0],
            gas: '100000'
        });
        
        const message = await greetings.methods.getGreetings().call();
        assert.equal(message, 'Hello World!');
    });

    // Test 4 : Verifier que le message a change
    it('returns updated greeting', async () => {
        await greetings.methods.setGreetings('Salut Blockchain!').send({ 
            from: accounts[0],
            gas: '100000'
        });
        
        const message = await greetings.methods.getGreetings().call();
        assert.equal(message, 'Salut Blockchain!');
    });
});
