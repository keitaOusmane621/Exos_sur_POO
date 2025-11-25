// 1. & 2. Classe avec propriété privée
class CompteBancaire {
    #solde; // Propriété privée
    
    constructor() {
        this.#solde = 0; // Initialisation
    }
    
    // 3. Méthodes publiques
    deposer(montant) {
        if (montant > 0) {
            this.#solde += montant;
            console.log(`Dépôt de ${montant}GNF effectué.`);
        } else {
            console.log("Le montant doit être positif.");
        }
    }
    
    getSolde() {
        return this.#solde;
    }
}

// 4. Test
const monCompte = new CompteBancaire();

// a. & b. Dépôt
monCompte.deposer(150);

// c. Vérification du solde
console.log("Solde actuel:", monCompte.getSolde(), "GNF");

// d. Test d'encapsulation - Cette ligne générera une erreur si décommentée :
// console.log(monCompte.#solde); // Erreur: Private field '#solde' must be declared in an enclosing class