module.exports = {
  networks: {
    // Reseau de developpement (Ganache)
    development: {
      host: "127.0.0.1",
      port: 7545,          // Port Ganache GUI
      network_id: "*",     // Accepte tous les IDs
      gas: 6721975,
      gasPrice: 20000000000
    },
    // Ganache CLI
    ganache: {
      host: "127.0.0.1",
      port: 8545,          // Port Ganache CLI
      network_id: "*",
      gas: 6721975
    },
    // Reseau local Geth (Lab 2)
    geth: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "1234567890",
      gas: 6721975,
      from: "0x7E1B88f1A644B99E1E0D5d2870C7367bBC46118a"  // Adresse du compte 1
    }
  },
  
  compilers: {
    solc: {
      version: "0.8.19",  // Version compatible Ganache
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  },
  
  // Configuration des tests
  mocha: {
    timeout: 100000
  }
};
