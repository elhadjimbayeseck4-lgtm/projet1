// Sélection des boutons de navigation
const btnBienvenue = document.getElementById('btnBienvenue');
const btnCarte = document.getElementById('btnCarte');

// Sélection des sections
const Bienvenue = document.getElementById('Bienvenue');
const Carte = document.getElementById('Carte');

function afficherSection(section) {
  // Cacher toutes les sections
  Bienvenue.classList.remove('active');
  Carte.classList.remove('active');

  btnBienvenue.classList.remove('active');
  btnCarte.classList.remove('active');

  // Afficher la section souhaitée
  section.classList.add('active');

  // Activer le bouton correspondant
  if (section === Bienvenue) btnBienvenue.classList.add('active');
  else if (section === Carte) btnCarte.classList.add('active');
}

// Ajouter les écouteurs d’événements sur les boutons
btnBienvenue.addEventListener('click', () => afficherSection(Bienvenue));
btnCarte.addEventListener('click', () => afficherSection(Carte));

// Par défaut : afficher la section "Bienvenue"
afficherSection(Bienvenue);