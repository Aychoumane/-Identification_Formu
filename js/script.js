//Liste d'user
let users = [
    { login: "admin", password: "admin123" }
];

//Fonction qui reset les champs, et le message
function resetForm() {
    document.getElementById("login").value = "";
    document.getElementById("password").value = "";
    showMessage("", "");
}

//Fonction de connexion, vérifie si le user est dans la liste d'user
function login() {
    const login = document.getElementById("login").value;
    const password = document.getElementById("password").value;

    const user = users.find(
        u => u.login === login && u.password === password
    );

    //Reset des champs 
    resetForm();

    //Message
    if (user) {
        showMessage("Vous êtes connecté", "success");
    } else {
        showMessage("Erreur ! Recommencez", "error");
    }
}

function addAccount() {
    const login = document.getElementById("login").value.trim();
    const password = document.getElementById("password").value.trim();

    // Vérification champs vides
    if (!login || !password) {
        showMessage("Veuillez remplir tous les champs", "error");
        return;
    }

    // Vérification longueur mot de passe
    if (password.length < 8) {
        showMessage("Le mot de passe doit contenir au moins 8 caractères", "error");
        return;
    }

    // Liste de 10 caractères spéciaux autorisés
    const specialChars = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')'];
    const hasSpecialChar = specialChars.some(char => password.includes(char));

    if (!hasSpecialChar) {
        showMessage(
            "Le mot de passe doit contenir au moins un caractère spécial : " + specialChars.join(" "),
            "error"
        );
        return;
    }

    // Vérification si l'identifiant existe déjà
    const exists = users.some(user => user.login === login);

    if (exists) {
        showMessage("Identifiant déjà existant", "error");
        return;
    }

    // Ajout du compte
    users.push({ login, password });
    showMessage("Compte ajouté avec succès", "success");

    // Reset des champs
    document.getElementById("login").value = "";
    document.getElementById("password").value = "";
}


function showMessage(text, type) {
    const messageDiv = document.getElementById("message");
    messageDiv.textContent = text;
    messageDiv.className = "message " + type;
}
