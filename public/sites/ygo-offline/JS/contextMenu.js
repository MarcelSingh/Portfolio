import { handleDeckAction } from "./onDeck.js";
import {
  abwerfen,
  handInsDeck,
  handInsExtraDeck,
  verbannen,
  preparePlacementFromHand,
} from "./inHand.js";
import player1 from "./player1.js";
import player2 from "./player2.js";
const contextMenu = document.getElementById("contextMenu-fieldCards");

window.addEventListener("cardContextMenuOpened", (e) => {
  contextMenu.selectedCard = e.detail.cardElement;
});

// Hilfsfunktion: PlayerKey aus Karte ermitteln
function getPlayerKeyFromCardElement(cardEl) {
  if (!cardEl) return null;
  if (cardEl.classList.contains("handkarte-player1")) return "player1";
  if (cardEl.classList.contains("handkarte-player2")) return "player2";
  return null;
}

// Hilfsfunktion: Player-Objekt aus Key holen
function getPlayerByKey(playerKey) {
  if (playerKey === "player1") return player1;
  if (playerKey === "player2") return player2;
  return null;
}

// --- Kontextmenü Handkarten ---
export function setupHandContextMenu() {
  const contextMenuHand = document.getElementById("contextMenu-handCards");
  if (!contextMenuHand) {
    console.error("Kontextmenü für Handkarten (#contextMenu-handCards) nicht gefunden!");
    return;
  }

  // Alte Listener entfernen (über Clonen), um Doppelbindung zu vermeiden
  document.querySelectorAll(".hand").forEach((handContainer) => {
    const clone = handContainer.cloneNode(true);
    handContainer.parentNode.replaceChild(clone, handContainer);
  });

  // Rechtsklick auf Karte in der Hand öffnet Kontextmenü
  document.querySelectorAll(".hand").forEach((handContainer) => {
    handContainer.addEventListener("contextmenu", (e) => {
      const cardEl = e.target.closest(".karte");
      if (!cardEl || !handContainer.contains(cardEl)) return;

      e.preventDefault();

      contextMenuHand.selectedCard = cardEl;
      contextMenuHand.style.top = `${e.pageY}px`;
      contextMenuHand.style.left = `${e.pageX}px`;
      contextMenuHand.style.display = "block";
    });
  });

  // Klick auf Menüpunkt → Aktion ausführen
  if (!contextMenuHand.dataset.listenerBound) {
    contextMenuHand.addEventListener("click", (e) => {
      e.preventDefault();
      const action = e.target.dataset.action;
      if (!action) return;

      const cardEl = contextMenuHand.selectedCard;
      if (!cardEl) return;

      const playerKey = getPlayerKeyFromCardElement(cardEl);
      const player = getPlayerByKey(playerKey);
      if (!playerKey || !player) {
        console.error("Spieler konnte aus der Karte nicht bestimmt werden!");
        contextMenuHand.style.display = "none";
        contextMenuHand.selectedCard = null;
        return;
      }

      // instanceId aus dem DOM-Element
      const instanceIdStr = cardEl.dataset.instanceId;
      if (!instanceIdStr) {
        console.error("Keine instanceId auf der Karte gefunden!");
        contextMenuHand.style.display = "none";
        contextMenuHand.selectedCard = null;
        return;
      }

      // instanceId parsen (z.B. "instance-123" → 123)
      let instanceIdNum;
      if (instanceIdStr.startsWith("instance-")) {
        instanceIdNum = parseInt(instanceIdStr.substring(9), 10);
      } else {
        instanceIdNum = parseInt(instanceIdStr, 10);
      }
      if (isNaN(instanceIdNum)) {
        console.error("Ungültige instanceId:", instanceIdStr);
        contextMenuHand.style.display = "none";
        contextMenuHand.selectedCard = null;
        return;
      }

      // Karte in Hand suchen
      const cardInHand = player.hand.find((c) => {
        if (
          typeof c.instanceId === "string" &&
          c.instanceId.startsWith("instance-")
        ) {
          return c.instanceId === instanceIdStr;
        }
        return c.instanceId === instanceIdNum;
      });

      if (!cardInHand) {
        console.error("Karte nicht in Hand gefunden mit instanceId:", instanceIdStr);
        contextMenuHand.style.display = "none";
        contextMenuHand.selectedCard = null;
        return;
      }

      // Aktionen ausführen
      switch (action) {
        case "abwerfen":
          abwerfen(player, cardInHand, playerKey);
          break;
        case "verbannen":
          verbannen(player, cardInHand, playerKey);
          break;
        case "deck":
          handInsDeck(player, cardInHand, playerKey);
          break;
        case "extra":
          handInsExtraDeck(player, cardInHand, playerKey);
          break;
        case "summon":
          preparePlacementFromHand(cardInHand, "summon");
          break;
        case "set-vertical":
          preparePlacementFromHand(cardInHand, "set-vertical");
          break;
        case "set-horizontal":
          preparePlacementFromHand(cardInHand, "set-horizontal");
          break;
        default:
          console.warn("Unbekannte Aktion:", action);
      }

      // Menü schließen
      contextMenuHand.style.display = "none";
      contextMenuHand.selectedCard = null;
    });
    contextMenuHand.dataset.listenerBound = "true";
  }

  // Klick außerhalb schließt das Menü
  if (!window._handContextMenuCloseBound) {
    window.addEventListener("click", (e) => {
      if (!contextMenuHand.contains(e.target)) {
        contextMenuHand.style.display = "none";
        contextMenuHand.selectedCard = null;
      }
    });
    window._handContextMenuCloseBound = true;
  }
}

// --- Kontextmenü Deck ---
export function setupDeckContextMenu() {
  const deckElements = document.querySelectorAll(".deck-player1, .deck-player2");
  const contextMenu = document.getElementById("contextMenu-onDeck");
  if (!contextMenu) {
    console.error("Kontextmenü für Deck (#contextMenu-onDeck) nicht gefunden!");
    return;
  }

  deckElements.forEach((deck) => {
    deck.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      const playerKey = deck.classList.contains("deck-player1") ? "player1" : "player2";

      contextMenu.style.display = "block";
      contextMenu.style.left = `${e.pageX}px`;
      contextMenu.style.top = `${e.pageY}px`;
      contextMenu.dataset.playerKey = playerKey;
    });
  });

  // Klick außerhalb schließt das Menü
  if (!window._deckContextMenuCloseBound) {
    document.addEventListener("click", (e) => {
      if (!contextMenu.contains(e.target)) {
        contextMenu.style.display = "none";
      }
    });
    window._deckContextMenuCloseBound = true;
  }

  // Menüaktionen verarbeiten
  if (!contextMenu.dataset.listenerBound) {
    contextMenu.addEventListener("click", (e) => {
      const action = e.target.dataset.action;
      const playerKey = contextMenu.dataset.playerKey;
      if (action && playerKey) {
        handleDeckAction(action, playerKey);
        contextMenu.style.display = "none";
      }
    });
    contextMenu.dataset.listenerBound = "true";
  }
}
