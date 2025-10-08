// banish.js
import { capitalizeFirstLetter } from './utils.js';


export function renderBanishZone(player, playerKey) {
  if (!playerKey) {
    console.warn('renderBanishZone: playerKey fehlt oder ist ungültig');
    return;
  }
  
  const outer = document.querySelector(`.verbannt${capitalizeFirstLetter(playerKey)}`);
  if (!outer) {
    console.error(`Verbannt-Container für Spieler '${playerKey}' nicht gefunden.`);
    return;
  }
  
  const container = outer.querySelector('.banished-cards');
  if (!container) {
    console.error('Graveyard card container nicht gefunden.');
    return;
  }

  container.innerHTML = '';  // Nur Kartenbilder löschen

  player.banished.slice().reverse().forEach(card => {
    const img = document.createElement('img');
    img.src = card.image;
    img.classList.add('karte');
    container.prepend(img);
  });
}