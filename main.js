let historique = [];
const MAX_HISTORIQUE = 10;

function verifierTemperature(event) {
  event.preventDefault();

  const tempInput = document.getElementById("temperature");
  const temp = parseInt(tempInput.value);
  const resultatDiv = document.getElementById("resultat");

  let message = "";

  if (isNaN(temp) || tempInput.value.trim() === "") {
    message = "❌ Veuillez entrer une température valide.";
    resultatDiv.textContent = message;
    return;
  }

  if (temp < 10) {
    message = "❄️ Il fait très froid.";
  } else if (temp >= 10 && temp <= 20) {
    message = "🧊 Il fait froid.";
  } else if (temp >= 21 && temp <= 30) {
    message = "☀️ Il fait chaud.";
  } else if (temp > 30) {
    message = "🔥 Il fait très chaud.";
  }

  resultatDiv.textContent = message;

  // Ajouter à l'historique
  const entree = `${new Date().toLocaleTimeString()} - ${temp}°C : ${message}`;
  historique.unshift(entree);

  // Limiter l'historique à MAX_HISTORIQUE entrées
  if (historique.length > MAX_HISTORIQUE) {
    historique.pop();
  }

  afficherHistorique();
  tempInput.value = "";
  tempInput.focus();
}

function afficherHistorique() {
  const liste = document.getElementById("listeHistorique");
  liste.innerHTML = "";

  if (historique.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Aucune vérification effectuée";
    li.className = "message-vide";
    liste.appendChild(li);
  } else {
    historique.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      liste.appendChild(li);
    });
  }
}

function effacerHistorique() {
  if (historique.length === 0) {
    alert("L'historique est déjà vide.");
    return;
  }

  if (confirm("Êtes-vous sûr de vouloir effacer tout l'historique ?")) {
    historique = [];
    afficherHistorique();
    document.getElementById("resultat").textContent = "";
  }
}

// Initialiser l'affichage
afficherHistorique();
