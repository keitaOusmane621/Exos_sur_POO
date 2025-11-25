// 1. Création de l'objet produit
const produit = {
    nom: "Clavier mécanique",
    prix: 85.50,
    disponible: true,
    
    // 2. Méthode pour calculer le prix TTC
    calculerPrixTTC: function() {
        return this.prix * 1.20; // TVA de 20%
    }
};

// 3. Inspection
// a. Afficher les clés
console.log("Clés de l'objet:", Object.keys(produit));

// b. Afficher les valeurs
console.log("Valeurs de l'objet:", Object.values(produit));

// 4. Test de la méthode
console.log("Prix TTC:", produit.calculerPrixTTC());