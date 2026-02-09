let utilisateurs = [];

let formulaire = document.getElementById("formulaire-utilisateur");
let tableau = document.getElementById("tableau-utilisateurs");
let compteur = document.getElementById("compteur-total");

formulaire.onsubmit = function() {
  e.preventDefault();

  let nom = document.getElementById("nom").value;
  let age = document.getElementById("age").value;
  let email = document.getElementById("email").value;
  let identifiant = document.getElementById("identifiant").value;

  let utilisateur = {
    nom: nom,
    age: age,
    email: email,
    identifiant: identifiant
  };

  utilisateurs.push(utilisateur);
  compteur.textContent = utilisateurs.length;

  formulaire.reset();
};



function afficherUtilisateurs() {
  tableau.innerHTML = "";

  for (let i = 0; i < utilisateurs.length; i++) {
    let u = utilisateurs[i];

    let ligne = document.createElement("tr");

    ligne.innerHTML = `
      <td>${u.nom}</td>
      <td>${u.age}</td>
      <td>${u.email}</td>
      <td>${u.identifiant}</td>
      <td>
        <button onclick="supprimer(${i})">Effacer</button>
        <button onclick="editer(${i})">Éditer</button>
      </td>
    `;

    tableau.appendChild(ligne);
  }
}


