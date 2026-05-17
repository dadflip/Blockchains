const Adoption = artifacts.require("Adoption");

contract("Adoption", (accounts) => {
    let adoption;
    let expectedAdopter;
    
    before(async () => {
        adoption = await Adoption.deployed();
    });
    
    describe("Adoption d'un animal", () => {
        before(async () => {
            await adoption.adopt(8, { from: accounts[0] });
            expectedAdopter = accounts[0];
        });
        
        it("devrait permettre d'adopter un animal", async () => {
            const adopter = await adoption.adopters(8);
            assert.equal(adopter, expectedAdopter, "L'adoptant devrait etre le compte 0");
        });
        
        it("ne devrait pas permettre d'adopter un animal deja adopte", async () => {
            try {
                await adoption.adopt(8, { from: accounts[1] });
                assert.fail("L'adoption aurait du echouer");
            } catch (err) {
                assert.include(err.message, "Pet already adopted", "L'erreur devrait indiquer que l'animal est deja adopte");
            }
        });
        
        it("devrait retourner tous les adoptants", async () => {
            const adopters = await adoption.getAdopters();
            assert.equal(adopters[8], accounts[0], "Le compte 0 devrait etre dans la liste");
        });
        
        it("devrait verifier si un animal est disponible", async () => {
            const available = await adoption.isAvailable(9);
            assert.isTrue(available, "L'animal 9 devrait etre disponible");
            
            const notAvailable = await adoption.isAvailable(8);
            assert.isFalse(notAvailable, "L'animal 8 ne devrait pas etre disponible");
        });
        
        it("devrait permettre de rendre un animal", async () => {
            await adoption.returnPet(8, { from: accounts[0] });
            const adopter = await adoption.adopters(8);
            assert.equal(adopter, 0x0, "L'adoptant devrait etre reset");
        });
        
        it("devrait recuperer les infos d'un animal", async () => {
            const pet = await adoption.getPet(0);
            assert.equal(pet.name, "Fido", "Le nom devrait etre Fido");
            assert.equal(pet.breed, "Golden Retriever", "La race devrait etre Golden Retriever");
        });
    });
    
    describe("Gestion des animaux", () => {
        it("ne devrait pas permettre d'adopter un ID invalide", async () => {
            try {
                await adoption.adopt(20, { from: accounts[0] });
                assert.fail("L'adoption aurait du echouer");
            } catch (err) {
                assert.include(err.message, "Invalid pet ID", "L'erreur devrait indiquer un ID invalide");
            }
        });
    });
});
