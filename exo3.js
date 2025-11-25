// 1. Classe Parent (reprise de l'exercice 2)
class Livre {
    constructor(titre, auteur) {
        this.titre = titre;
        this.auteur = auteur;
    }
    
    afficherDescription() {
        return `Le livre "${this.titre}" a été écrit par ${this.auteur}.`;
    }
}

// 2. & 3. Classe Enfant avec constructeur
class RomanPolicier extends Livre {
    constructor(titre, auteur, personnagePrincipal) {
        super(titre, auteur); // Appel du constructeur parent
        this.personnagePrincipal = personnagePrincipal;
    }
    
    // 4. Surcharge de méthode
    afficherGenre() {
        return `Ceci est un roman policier dont le héros est ${this.personnagePrincipal}.`;
    }
}

// 5. Instance et test
const roman1 = new RomanPolicier(
    "Le Crime de l'Orient-Express", 
    "Agatha Christie", 
    "Hercule Poirot"
);

console.log(roman1.afficherDescription()); // Méthode héritée
console.log(roman1.afficherGenre());       // Méthode spécifique