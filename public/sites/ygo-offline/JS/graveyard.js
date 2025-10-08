// graveyard.js
import { capitalizeFirstLetter } from './utils.js';


export function renderGraveyard(player, playerKey) {
  if (!player || !playerKey) {
    console.warn('renderGraveyard: player oder playerKey fehlt.');
    return;
  }

  const outer = document.querySelector(`.friedhof${capitalizeFirstLetter(playerKey)}`);
  if (!outer) {
    console.error(`Graveyard-Container für Spieler '${playerKey}' nicht gefunden.`);
    return;
  }

  const container = outer.querySelector('.graveyard-cards');
  if (!container) {
    console.error('Graveyard card container (.graveyard-cards) nicht gefunden.');
    return;
  }

  container.innerHTML = '';  // Kartenbilder im Container leeren

  player.graveyard.slice().reverse().forEach(card => {
    const img = document.createElement('img');
    
    // Korrekte Bildquelle ermitteln
    img.src = card.image || (card.card && card.card.image) || '';
    if (!img.src) {
      console.warn("Karte ohne gültigen Bildpfad:", card);
      return;
    }

    img.classList.add('karte', 'graveyardCard');
    container.prepend(img);
  });
}