// ===== 1. Les éléments de la page =====
const resultatEl   = document.getElementById("resultat");
const historiqueEl = document.getElementById("historique");

// ===== 2. L'état de la calculatrice =====
let valeurCourante   = "0";   // le nombre qu'on tape
let valeurPrecedente = "";    // le 1er nombre
let operateur        = null;  // + - * /
let nouveauNombre    = false; // vrai juste après un opérateur ou "="

// ===== 3. Affichage =====
function symbole(op) {
  return { "*": "×", "/": "÷", "-": "−", "+": "+" }[op];
}

function afficher() {
  resultatEl.textContent = valeurCourante;

  historiqueEl.textContent = operateur
    ? `${valeurPrecedente} ${symbole(operateur)}`
    : "";

  // Réduire la taille si le nombre est long
  const n = valeurCourante.length;
  resultatEl.style.fontSize =
    n > 14 ? "1.4rem" : n > 10 ? "1.8rem" : n > 7 ? "2.2rem" : "2.6rem";
}

// ===== 4. Actions =====
function ajouterNombre(n) {
  if (valeurCourante === "Erreur") toutEffacer();
  if (nouveauNombre) {
    valeurCourante = "0";
    nouveauNombre = false;
  }
  valeurCourante = valeurCourante === "0" ? n : valeurCourante + n;
  afficher();
}

function ajouterDecimal() {
  if (valeurCourante === "Erreur") toutEffacer();
  if (nouveauNombre) {
    valeurCourante = "0";
    nouveauNombre = false;
  }
  if (!valeurCourante.includes(".")) valeurCourante += ".";
  afficher();
}

function choisirOperateur(op) {
  if (valeurCourante === "Erreur") return;
  // Enchaîner : 2 + 3 + 4
  if (operateur && !nouveauNombre) calculer();
  valeurPrecedente = valeurCourante;
  operateur = op;
  nouveauNombre = true;
  afficher();
}

function calculer() {
  if (!operateur) return;

  const a = parseFloat(valeurPrecedente);
  const b = parseFloat(valeurCourante);
  let res;

  switch (operateur) {
    case "+": res = a + b; break;
    case "-": res = a - b; break;
    case "*": res = a * b; break;
    case "/":
      if (b === 0) {
        valeurCourante = "Erreur";
        operateur = null;
        nouveauNombre = true;
        afficher();
        return;
      }
      res = a / b;
      break;
  }

  // Évite 0.1 + 0.2 = 0.30000000000000004
  valeurCourante = String(parseFloat(res.toFixed(10)));
  operateur = null;
  nouveauNombre = true;
  afficher();
}

function toutEffacer() {
  valeurCourante   = "0";
  valeurPrecedente = "";
  operateur        = null;
  nouveauNombre    = false;
  afficher();
}

function supprimer() {
  if (nouveauNombre || valeurCourante === "Erreur") {
    toutEffacer();
    return;
  }
  valeurCourante =
    valeurCourante.length > 1 ? valeurCourante.slice(0, -1) : "0";
  afficher();
}

function pourcentage() {
  if (valeurCourante === "Erreur") return;
  valeurCourante = String(parseFloat(valeurCourante) / 100);
  afficher();
}

// ===== 5. Clics sur les boutons =====
document.querySelector(".touches").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.nombre)    ajouterNombre(btn.dataset.nombre);
  if (btn.dataset.operateur) choisirOperateur(btn.dataset.operateur);

  switch (btn.dataset.action) {
    case "decimal": ajouterDecimal(); break;
    case "equals":  calculer();       break;
    case "clear":   toutEffacer();    break;
    case "delete":  supprimer();      break;
    case "percent": pourcentage();    break;
  }
});

// ===== 6. Clavier =====
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    ajouterNombre(e.key);
  } else if (["+", "-", "*", "/"].includes(e.key)) {
    choisirOperateur(e.key);
  } else if (e.key === "." || e.key === ",") {
    ajouterDecimal();
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    calculer();
  } else if (e.key === "Backspace") {
    supprimer();
  } else if (e.key === "Escape") {
    toutEffacer();
  }
});

// ===== 7. Premier affichage =====
afficher();