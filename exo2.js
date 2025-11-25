// 1. & 2. Création de la classe avec constructeur
class Livre {
    constructor(titre, auteur) {
        this.titre = titre;
        this.auteur = auteur;
    }
    
    // 3. Méthode pour afficher la description
    afficherDescription() {
        return `Le livre "${this.titre}" a été écrit par ${this.auteur}.`;
    }
}

// 4. Instances
// a. Première instance
const livre1 = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry");

// b. Deuxième instance
const livre2 = new Livre("1984", "George Orwell");

// 5. Test des méthodes
console.log(livre1.afficherDescription());
console.log(livre2.afficherDescription());