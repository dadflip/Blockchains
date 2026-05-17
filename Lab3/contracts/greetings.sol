// SPDX-License-Identifier: UTBM
pragma solidity ^0.8.19;

contract Greetings {
    // Variable d'etat stockee sur la blockchain
    string message;

    // Constructeur : execute UNE SEULE FOIS lors du deploiement
    constructor(string memory initialMessage) {
        message = initialMessage;
    }

    // Fonction d'ecriture (modifie l'etat → coute du gas)
    function setGreetings(string memory newMessage) public {
        message = newMessage;
    }

    // Fonction de lecture (ne modifie pas l'etat → gratuit)
    function getGreetings() public view returns (string memory) {
        return message;
    }
}
