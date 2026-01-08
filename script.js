const quoteBox = document.getElementById('quote-box');
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteButton = document.getElementById('new-quote-button');

let citations = [];

function elementsPresent() {
  const missing = [];
  if (!quoteBox) missing.push('#quote-box');
  if (!quoteText) missing.push('#quote-text');
  if (!quoteAuthor) missing.push('#quote-author');
  if (!newQuoteButton) missing.push('#new-quote-button');
  if (missing.length) {
    console.error('Éléments manquants dans le HTML:', missing.join(', '));
    return false;
  }
  return true;
}

async function chargerCitations() {
  const res = await fetch('citations.json');
  if (!res.ok) throw new Error('Impossible de charger citations.json');
  const data = await res.json();
  return Array.isArray(data.citations) ? data.citations : [];
}

function afficherCitationAleatoire() {
  if (!citations.length) {
    quoteText.textContent = "Aucune citation disponible";
    quoteAuthor.textContent = "";
    return;
  }
  const index = Math.floor(Math.random() * citations.length);
  const c = citations[index];
  quoteText.textContent = c.texte || '';
  const ep = c.epoque ? ` (${c.epoque})` : '';
  quoteAuthor.textContent = c.auteur ? `— ${c.auteur}${ep}` : '';
}

async function init() {
  if (!elementsPresent()) return;
  try {
    citations = await chargerCitations();
  } catch (e) {
    console.error(e);
    citations = [];
    // Message d'erreur visible à l'écran
    if (quoteText) quoteText.textContent = "Impossible de charger les citations (vérifiez XAMPP et le chemin du fichier).";
    if (quoteAuthor) quoteAuthor.textContent = "";
    if (newQuoteButton) {
      newQuoteButton.disabled = true;
      newQuoteButton.textContent = "Chargement impossible";
    }
  }
  afficherCitationAleatoire();
  newQuoteButton.addEventListener('click', afficherCitationAleatoire);
}

window.addEventListener('DOMContentLoaded', init);