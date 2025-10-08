// script.js
import { updateZoneCounters, enableHoverPreview } from "./utils.js";
import {
  renderHand,
  renderMainDeck,
  renderExtraDeck,
  renderField,
} from "./render.js";
import { setupDeckContextMenu } from "./contextMenu.js";
import { setupHandContextMenu } from "./contextMenu.js";
import { setupFieldContextMenu } from "./onField.js";
import { openExtraDeckModal } from "./inExtraDeckModal.js";
import { openMainDeckModal } from "./inDeckModal.js";
import { openGraveyardModal } from "./inGraveyardModal.js";
import { openBanishedModal } from "./inBanishedModal.js";
import { logAction } from "./log.js";
import { updateLifepointsDisplay, setupLifepointsButtons } from "./lifepoints.js";

export function initGame(player1, player2) {
  const players = [player1, player2];

  players.forEach((player) => {
    const playerKey = `player${player.id}`;

    renderHand(player, `.hand-${playerKey}`, playerKey);
    renderField(player, playerKey);
    renderMainDeck(player.mainDeck, `.deck-${playerKey}`);
    renderExtraDeck(player.extraDeck, `#extraDeck${playerKey.charAt(0).toUpperCase() + playerKey.slice(1)}`);
  });

  window.player1 = player1;
  window.player2 = player2;

  updateZoneCounters();
  enableHoverPreview();

  setupHandContextMenu();
  setupFieldContextMenu();
  setupDeckContextMenu();

  assignInstanceIds(player1);
  assignInstanceIds(player2);

  document.addEventListener("click", (e) => {
    if (e.target.closest(".friedhofPlayer1")) {
      openGraveyardModal("player1");
    } else if (e.target.closest(".verbanntPlayer1")) {
      openBanishedModal("player1");
    } else if (e.target.closest(".friedhofPlayer2")) {
      openGraveyardModal("player2");
    } else if (e.target.closest(".verbanntPlayer2")) {
      openBanishedModal("player2");
    } else if (e.target.closest("#extraDeckPlayer1")) {
      openExtraDeckModal(player1, "player1");
    } else if (e.target.closest("#extraDeckPlayer2")) {
      openExtraDeckModal(player2, "player2");
    } else if (e.target.closest(".deckPlayer1")) {
      openMainDeckModal(player1, "player1");
    } else if (e.target.closest(".deckPlayer2")) {
      openMainDeckModal(player2, "player2");
    }
  });

  console.log("Spiel initialisiert!");
  logAction("hat das Spiel gestartet.", "player1");
updateLifepointsDisplay();
setupLifepointsButtons();
setupGlobalCardTextPopup();
}

function assignInstanceIds(player) {
  player.hand.forEach((card) => {
    if (card.instanceId === undefined) {
      card.instanceId = globalInstanceCounter++;
    }
  });
  player.extraDeck.forEach((card) => {
    if (card.instanceId === undefined) {
      card.instanceId = globalInstanceCounter++;
    }
  });
}

function setupGlobalCardTextPopup() {
  const popup = document.getElementById("card-text-popup");
  const popupContent = document.getElementById("card-text-content");

  document.addEventListener("click", (event) => {
    const cardEl = event.target.closest(".karte");

    // Wenn eine Karte geklickt wurde
    if (cardEl && cardEl.dataset.instanceId) {
      const instanceId = parseInt(cardEl.dataset.instanceId);

      // Suche in allen Karten beider Spieler
      const allCards = [
        ...window.player1.hand,
        ...window.player1.mainDeck,
        ...window.player1.extraDeck,
        ...window.player1.field,
        ...window.player2.hand,
        ...window.player2.mainDeck,
        ...window.player2.extraDeck,
        ...window.player2.field,
        ...window.player1.spielfeldKarten,
        ...window.player2.spielfeldKarten,
        ...window.player1.graveyard || [],
        ...window.player2.graveyard || [],
        ...window.player1.banished || [],
        ...window.player2.banished || [],
      ];

      const card = allCards.find(c => c.instanceId === instanceId);

      if (card && card.text) {
        popupContent.textContent = card.text;
        popup.style.left = `${event.pageX + 10}px`;
        popup.style.top = `${event.pageY - 80}px`;
        popup.classList.remove("hidden");
      }
    } else {
      popup.classList.add("hidden");
    }
  });
}