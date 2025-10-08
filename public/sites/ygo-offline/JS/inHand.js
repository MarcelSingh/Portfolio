import player1 from "./player1.js";
import player2 from "./player2.js";
import {
  renderHand,
  renderMainDeck,
  renderExtraDeck,
  renderAllFieldCards,
  
} from "./render.js";
import {
  updateZoneCounters,
  getCardByElement,
  entferneKarte,
} from "./utils.js";
import { renderGraveyard } from "./graveyard.js";
import { renderBanishZone } from "./banish.js";
import { getPlayerKeyByFieldId } from "./utils.js";


// ======================== für die logs =================================
import { logAction } from "./log.js";

// ======================== für die logs =================================
let globalInstanceCounter = 1;

export function abwerfen(player, card, playerKey) {
  if (!player || !card || !playerKey) return;
  entferneKarte(player.hand, card);
  player.graveyard.push(card);
  renderHand(player, `.hand-${playerKey}`, playerKey);
  renderGraveyard(player, playerKey);
  updateZoneCounters();
  logAction(`wirft von seiner Hand "${card.name}" ab.`, playerKey);
}

export function verbannen(player, card, playerKey) {
  if (!player || !card || !playerKey) return;
  entferneKarte(player.hand, card);
  player.banished.push(card);
  renderHand(player, `.hand-${playerKey}`, playerKey);
  renderBanishZone(player, playerKey);
  updateZoneCounters();
  logAction(`verbannt aus seiner Hand "${card.name}" aus dem Spiel.`, playerKey);
}

export function handInsDeck(player, card, playerKey) {
  if (!player || !card || !playerKey) return;
  entferneKarte(player.hand, card);
  player.mainDeck.push(card);
  // shuffle(player.mainDeck);
  renderHand(player, `.hand-${playerKey}`, playerKey);
  renderMainDeck(player.mainDeck, `.deck-${playerKey}`);
  updateZoneCounters();
   logAction(`legt von seiner Hand "${card.name}" auf sein Deck.`, playerKey);
}

export function handInsExtraDeck(player, card, playerKey) {
  if (!player || !card || !playerKey) return;
  entferneKarte(player.hand, card);
  if (card.instanceId === undefined) {
    card.instanceId = globalInstanceCounter++;
  }
  player.extraDeck.push(card);
  renderHand(player, `.hand-${playerKey}`, playerKey);
renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
  updateZoneCounters();
  logAction(`legt von seiner Hand "${card.name}" auf sein Extra-Deck.`, playerKey);
}

export function setupHandContextMenu() {
  const contextMenuHand = document.getElementById("contextMenu-handCards");
  if (!contextMenuHand) return;

  // Alte Eventlistener durch Clonen entfernen (Vermeidung mehrfacher Bindung)
  document.querySelectorAll(".hand").forEach((handContainer) => {
    const clone = handContainer.cloneNode(true);
    handContainer.parentNode.replaceChild(clone, handContainer);
  });

  // Neue Rechtsklick-Listener hinzufügen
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

  if (!contextMenuHand.dataset.listenerBound) {
    contextMenuHand.addEventListener("click", (e) => {
      e.preventDefault();
      const action = e.target.dataset.action;
      const cardEl = contextMenuHand.selectedCard;
      if (!action || !cardEl) return;

      const playerKey = cardEl.classList.contains("handkarte-player1")
        ? "player1"
        : cardEl.classList.contains("handkarte-player2")
        ? "player2"
        : null;
      const player =
        playerKey === "player1"
          ? player1
          : playerKey === "player2"
          ? player2
          : null;
      if (!player) return;

      const card = getCardByElement(cardEl, player);

      switch (action) {
        case "summon":
        case "set-vertical":
        case "set-horizontal":
          preparePlacementFromHand(card, action);
          break;
        // Andere Aktionen hier ergänzen
        default:
          console.warn("Unbekannte Aktion:", action);
      }

      contextMenuHand.style.display = "none";
      contextMenuHand.selectedCard = null;
    });
    contextMenuHand.dataset.listenerBound = "true";
  }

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

export function setupDeckContextMenu() {
  const deckElements = document.querySelectorAll(
    ".deck-player1, .deck-player2"
  );
  const contextMenu = document.getElementById("contextMenu-onDeck");
  if (!contextMenu) return;

  deckElements.forEach((deck) => {
    deck.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      const playerKey = deck.classList.contains("deck-player1")
        ? "player1"
        : "player2";
      contextMenu.style.display = "block";
      contextMenu.style.left = `${e.pageX}px`;
      contextMenu.style.top = `${e.pageY}px`;
      contextMenu.dataset.playerKey = playerKey;
    });
  });

  if (!window._deckContextMenuCloseBound) {
    document.addEventListener("click", (e) => {
      if (!contextMenu.contains(e.target)) {
        contextMenu.style.display = "none";
      }
    });
    window._deckContextMenuCloseBound = true;
  }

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

let selectedHandCard = null;
let currentPlacementMode = null;

export function preparePlacementFromHand(card, mode) {
  if (!card) return;
  selectedHandCard = card;
  currentPlacementMode = mode;
  highlightFieldZones();
}

export function highlightFieldZones() {
  document.querySelectorAll(".spielfeld-feld").forEach((feld) => {
    feld.classList.add("highlight-zone");
    feld.addEventListener("click", onFieldClick);
  });
}

export function removeFieldHighlights() {
  document.querySelectorAll(".spielfeld-feld").forEach((feld) => {
    feld.classList.remove("highlight-zone");
    feld.removeEventListener("click", onFieldClick);
  });
}

export function onFieldClick(e) {
  if (!selectedHandCard || !currentPlacementMode) return;
  const fieldElement = e.currentTarget;
  const feldId = fieldElement.dataset.feldId;
  if (!feldId) {
    console.error("Spielfeldfeld ohne data-feld-id");
    return;
  }

  let besitzer = null;
  if (player1.hand.some((c) => c.instanceId === selectedHandCard.instanceId)) {
    besitzer = player1;
  } else if (
    player2.hand.some((c) => c.instanceId === selectedHandCard.instanceId)
  ) {
    besitzer = player2;
  } else {
    console.error("Karte nicht in Hand von player1 oder player2 gefunden!");
    return;
  }

  const besitzerKey = besitzer === player1 ? "player1" : "player2";

  // Sicherstellen, dass Karte eine instanceId hat
  if (selectedHandCard.instanceId === undefined) {
    selectedHandCard.instanceId = globalInstanceCounter++;
  }

  // Karte aus Hand entfernen (Datenmodell)
  console.log(
    `Entferne Karte mit instanceId: ${selectedHandCard.instanceId} aus Hand von ${besitzerKey}`
  );
  entferneKarte(besitzer.hand, selectedHandCard);
  console.log(
    "Aktuelle Handkarten:",
    besitzer.hand.map((c) => c.instanceId)
  );

  // Platzierungsoptionen
  const faceDown = currentPlacementMode !== "summon";
  const horizontal = currentPlacementMode === "set-horizontal";

  // Neues Spielfeld-Kartenobjekt erstellen
  const newCardOnField = {
    card: selectedHandCard,
    instanceId: selectedHandCard.instanceId,
    feldId: feldId,
    verdeckt: faceDown,
    horizontal: horizontal,
  };

  // *** Nutze feldId zur Bestimmung des Spielers ***
  const fieldPlayerKey = getPlayerKeyByFieldId(feldId);
  if (!fieldPlayerKey) {
    console.error("Unbekannter Spieler für FeldId:", feldId);
    return;
  }
  const fieldPlayer = fieldPlayerKey === "player1" ? player1 : player2;

  fieldPlayer.spielfeldKarten.push(newCardOnField);

  // Rendern
  renderHand(besitzer, `.hand-${besitzerKey}`, besitzerKey);
  renderAllFieldCards();
  updateZoneCounters();
  
const platzierungsText = faceDown
  ? horizontal
    ? `setzt eine Karte, von seiner Hand,  verdeckt im Verteidigungsmodus.`
    : `setzt eine Karte, von seiner Hand verdeckt.`
  : `beschwört von seiner Hand "${selectedHandCard.name}".`;

logAction(platzierungsText, besitzerKey);
  // Reset
  selectedHandCard = null;
  currentPlacementMode = null;
  removeFieldHighlights();
}

export function finalizePlacement(
  card,
  fieldElement,
  { faceDown = false, rotation = 0 } = {}
) {
  const cardEl = card.element;
  if (!cardEl || !fieldElement) return;

  if (cardEl.parentElement) cardEl.parentElement.removeChild(cardEl);

  if (faceDown) {
    cardEl.src = "img/cardback.jpg";
    cardEl.dataset.faceDown = "true";
  } else {
    cardEl.src = card.image;
    delete cardEl.dataset.faceDown;
  }

  cardEl.classList.remove("handkarte-player1", "handkarte-player2");
  cardEl.classList.add("feldkarte");
  cardEl.style.transform = `rotate(${rotation}deg)`;
  fieldElement.appendChild(cardEl);
}
