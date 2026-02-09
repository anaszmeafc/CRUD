var laListe = [];

// -1 veut dire qu'on ajoute. Sinon c'est le numéro de la ligne.
var pos = -1; 

// --- LES BOUTONS ET PAGES ---
var btn1 = document.getElementById("navDash");
var btn2 = document.getElementById("navForm");
var btn3 = document.getElementById("navListe");

var page1 = document.getElementById("pageDash");
var page2 = document.getElementById("pageForm");
var page3 = document.getElementById("pageListe");

// On récupère le bouton reset
var btnReset = document.getElementById("btnReset");

// --- NAVIGATION ---

btn1.addEventListener("click", function() {
    page1.style.display = "block";
    page2.style.display = "none";
    page3.style.display = "none";
    document.getElementById("leTotal").innerText = laListe.length;
});

btn2.addEventListener("click", function() {
    page1.style.display = "none";
    page2.style.display = "block";
    page3.style.display = "none";
    document.getElementById("titre").innerText = "Nouvel Élève";
});

btn3.addEventListener("click", function() {
    page1.style.display = "none";
    page2.style.display = "none";
    page3.style.display = "block";
    dessinerTableau();
});

// --- LOGIQUE DU BOUTON RESET ---
btnReset.addEventListener("click", function() {
    pos = -1; // On remet à zéro pour dire qu'on ajoute
    document.getElementById("titre").innerText = "Nouvel Élève";
    document.getElementById("btnOk").innerText = "Enregistrer";
});

// ---ON ENREGISTRE ,AJOUTE OU MODIFIE ---

var formulaire = document.getElementById("monForm");

formulaire.addEventListener("submit", function(e) {
    e.preventDefault();

    // On crée l'objet élève
    var eleve = {
        id: document.getElementById("monId").value,
        nom: document.getElementById("monNom").value,
        age: document.getElementById("monAge").value,
        mail: document.getElementById("monMail").value
    };

    if (pos == -1) {
        // C'est un nouvel élève
        laListe.push(eleve);
    } else {
        // On modifie l'élève qui était déjà là
        laListe[pos] = eleve;
        pos = -1; // On remet à zéro
        document.getElementById("btnOk").innerText = "Enregistrer";
    }

    formulaire.reset();
    btn3.click(); // On va directement voir la liste
});

// --- AFFICHER LA LISTE ---

function dessinerTableau() {
    var corps = document.getElementById("leTableau");
    corps.innerHTML = ""; 

    for (var i = 0; i < laListe.length; i++) {
        var unEleve = laListe[i];

        var ligne = "<tr>" +
            "<td>" + unEleve.id + "</td>" +
            "<td>" + unEleve.nom + "</td>" +
            "<td>" + unEleve.age + "</td>" +
            "<td>" + unEleve.mail + "</td>" +
            "<td>" +
                "<button class='btnModif' data-p='" + i + "'>Modifier</button> " +
                "<button class='btnSuppr' data-p='" + i + "'>Supprimer</button>" +
            "</td>" +
        "</tr>";
        
        corps.innerHTML += ligne;
    }

    ecouterClics();
}

// --- CLICS DANS LE TABLEAU ---

function ecouterClics() {
    // Boutons Supprimer
    var lesSuppr = document.querySelectorAll(".btnSuppr");
    for (var b of lesSuppr) {
        b.addEventListener("click", function() {
            var index = this.getAttribute("data-p");
            if (confirm("Tu veux vraiment supprimer ?")) {
                laListe.splice(index, 1);
                dessinerTableau();
            }
        });
    }

    // Boutons Modifier
    var lesModif = document.querySelectorAll(".btnModif");
    for (var b of lesModif) {
        b.addEventListener("click", function() {
            var index = this.getAttribute("data-p");
            var item = laListe[index];

            // On remplit les cases
            document.getElementById("monId").value = item.id;
            document.getElementById("monNom").value = item.nom;
            document.getElementById("monAge").value = item.age;
            document.getElementById("monMail").value = item.mail;

            // On prépare la modif
            pos = index;
            document.getElementById("titre").innerText = "Modifier l'élève";
            document.getElementById("btnOk").innerText = "Mettre à jour";
            
            btn2.click(); // On ouvre le formulaire
        });
    }
}