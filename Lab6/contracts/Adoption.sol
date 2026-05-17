// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Adoption {
    // Tableau des adresses des proprietaires (index = ID de l'animal)
    address[16] public adopters;
    
    // Informations sur les animaux
    struct Pet {
        uint id;
        string name;
        string breed;
        uint age;
        string location;
        address adopter;
    }
    
    // Liste des animaux disponibles
    Pet[16] public pets;
    
    // Evenements
    event PetAdopted(uint petId, address adopter);
    event PetReturned(uint petId, address previousAdopter);
    
    constructor() {
        // Initialiser quelques animaux de test
        pets[0] = Pet(0, "Fido", "Golden Retriever", 3, "New York", address(0));
        pets[1] = Pet(1, "Whiskers", "Siamese", 2, "Los Angeles", address(0));
        pets[2] = Pet(2, "Buddy", "Labrador", 4, "Chicago", address(0));
        pets[3] = Pet(3, "Luna", "Persian", 1, "Boston", address(0));
        pets[4] = Pet(4, "Max", "German Shepherd", 5, "Seattle", address(0));
        pets[5] = Pet(5, "Mittens", "Tabby", 3, "Miami", address(0));
    }
    
    // Adopter un animal
    function adopt(uint petId) public returns (uint) {
        require(petId >= 0 && petId <= 15, "Invalid pet ID");
        require(adopters[petId] == address(0), "Pet already adopted");
        
        adopters[petId] = msg.sender;
        pets[petId].adopter = msg.sender;
        
        emit PetAdopted(petId, msg.sender);
        return petId;
    }
    
    // Rendre un animal (option admin)
    function returnPet(uint petId) public {
        require(petId >= 0 && petId <= 15, "Invalid pet ID");
        require(adopters[petId] == msg.sender, "You don't own this pet");
        
        address previousAdopter = adopters[petId];
        adopters[petId] = address(0);
        pets[petId].adopter = address(0);
        
        emit PetReturned(petId, previousAdopter);
    }
    
    // Recuperer tous les adoptants
    function getAdopters() public view returns (address[16] memory) {
        return adopters;
    }
    
    // Recuperer les infos d'un animal
    function getPet(uint petId) public view returns (Pet memory) {
        require(petId >= 0 && petId <= 15, "Invalid pet ID");
        return pets[petId];
    }
    
    // Verifier si un animal est disponible
    function isAvailable(uint petId) public view returns (bool) {
        require(petId >= 0 && petId <= 15, "Invalid pet ID");
        return adopters[petId] == address(0);
    }
    
    // Ajouter un nouvel animal (admin)
    function addPet(uint petId, string memory name, string memory breed, uint age, string memory location) public {
        require(petId >= 0 && petId <= 15, "Invalid pet ID");
        require(pets[petId].id == 0, "Pet slot already taken");
        
        pets[petId] = Pet(petId, name, breed, age, location, address(0));
    }
}
