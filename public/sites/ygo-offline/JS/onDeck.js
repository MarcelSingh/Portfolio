// onDeck.js

import player1 from "./player1.js";
import player2 from "./player2.js";
import { renderHand, renderMainDeck } from "./render.js";
import { updateZoneCounters } from "./utils.js";
import { renderGraveyard } from "./graveyard.js";
import { setupHandContextMenu } from "./contextMenu.js";
// ======================== für die logs =================================
import { logAction } from "./log.js";

// ======================== für die logs =================================

function getPlayer(playerKey) {
  return playerKey === "player1" ? player1 : player2;
}

export function handleDeckAction(action, playerKey) {
  const player = getPlayer(playerKey);

  switch (action) {
    case "ziehen":
      if (player.mainDeck.length > 0) {
        player.zieheKarte();
        renderHand(player, `.hand-${playerKey}`, playerKey);
        setupHandContextMenu();
        renderMainDeck(player.mainDeck, `.deck-${playerKey}`);
        updateZoneCounters();
        logAction(`zieht einer Karte von seinem Deck.`, playerKey);
      }
      break;

    case "mischen":
      player.mainDeck = shuffle([...player.mainDeck]);
      renderMainDeck(player.mainDeck, `.deck-${playerKey}`);
      logAction(`mischt sein Deck.`, playerKey);
      break;

    case "millen":
      millCards(player, playerKey);
      break;
  }
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function millCards(player, playerKey) {
  const anzahl = prompt("Wie viele Karten möchtest du millen?");
  const millCount = parseInt(anzahl, 10);

  if (
    !isNaN(millCount) &&
    millCount > 0 &&
    millCount <= player.mainDeck.length
  ) {
    // Millen vom Ende des Decks, aber Reihenfolge umdrehen (erste Karte ganz unten)
    const milled = player.mainDeck.splice(-millCount).reverse();
    player.graveyard.push(...milled);

    renderMainDeck(player.mainDeck, `.deck-${playerKey}`);
    updateZoneCounters();
    renderGraveyard(player, playerKey);
    logAction(`millt ${millCount} Karte(n) vom Deck in den Friedhof.`, playerKey);
  } else {
    alert("Ungültige Anzahl Karten.");
  }
}

