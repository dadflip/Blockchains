// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "truffle/Assert.sol";
import "truffle/DeployedAddresses.sol";
import "../contracts/Adoption.sol";

contract TestAdoption {
    Adoption adoption = Adoption(DeployedAddresses.Adoption());
    
    // ID de l'animal a tester
    uint expectedPetId = 8;
    
    // Adresse attendue pour l'adoptant (ce contrat de test)
    address expectedAdopter = address(this);
    
    // Tester l'adoption d'un animal
    function testUserCanAdoptPet() public {
        uint returnedId = adoption.adopt(expectedPetId);
        
        Assert.equal(returnedId, expectedPetId, "Adoption of the expected pet should match what is returned");
    }
    
    // Tester la recuperation d'un adoptant
    function testGetAdopterAddressByPetId() public {
        address adopter = adoption.adopters(expectedPetId);
        
        Assert.equal(adopter, expectedAdopter, "Owner of the expected pet should be this contract");
    }
    
    // Tester la recuperation de tous les adoptants
    function testGetAdopterAddressByPetIdInArray() public {
        address[16] memory adopters = adoption.getAdopters();
        
        Assert.equal(adopters[expectedPetId], expectedAdopter, "Owner of the expected pet should be in the collection");
    }
}
