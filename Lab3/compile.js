const path = require('path');
const fs = require('fs');
const solc = require('solc');

// Chemin vers le fichier source
const greetingsPath = path.resolve(__dirname, "contracts", "greetings.sol");

// Configuration du compilateur
const compilerInput = {
    language: "Solidity",
    sources: {
        'greetings.sol': { 
            content: fs.readFileSync(greetingsPath, 'utf8') 
        }
    },
    settings: {
        outputSelection: {
            "*": {
                "*": ["abi", "evm.bytecode"]
            }
        }
    }
};

// Compiler
const output = JSON.parse(solc.compile(JSON.stringify(compilerInput)));

// Exporter pour les tests
module.exports = output;

// Afficher le resultat si execute directement
if (require.main === module) {
    console.log("=== Compilation reussie ===\n");
    
    const contract = output.contracts['greetings.sol']['Greetings'];
    
    console.log("ABI:");
    console.log(JSON.stringify(contract.abi, null, 2));
    
    console.log("\nBytecode (premiers 100 caracteres):");
    console.log(contract.evm.bytecode.object.substring(0, 100) + "...");
}
