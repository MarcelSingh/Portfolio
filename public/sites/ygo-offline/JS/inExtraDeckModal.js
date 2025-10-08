//inExtraDeckModal.js
import player1 from "./player1.js";
import player2 from "./player2.js";
import { enableHoverPreview } from "./utils.js";
import { updateZoneCounters } from "./utils.js";
import { renderAllFieldCards, renderExtraDeck, renderHand, renderMainDeck } from "./render.js";
import { entferneKarte } from "./utils.js";
import { renderGraveyard } from "./graveyard.js";
import { renderBanishZone } from "./banish.js";
// ======================== für die logs =================================
import { logAction } from "./log.js";

// ======================== für die logs =================================

// ===============================================================================================
// ===============================================================================================
// ===============================================================================================
function showCardText(card, event) {
  const popup = document.getElementById("card-text-popup");
  const content = document.getElementById("card-text-content");
  if (!popup || !content) return;

  let fullText = "";

  if (card.text) fullText += card.text;

  if (card.pendulumText) {
    if (fullText.length > 0) fullText += "\n\n"; // Abstand
    fullText += `Pendel-Effekt:\n${card.pendulumText}`;
  }

  content.textContent = fullText;

  if (event) {
    popup.style.top = `${event.pageY + 10}px`;
    popup.style.left = `${event.pageX + 10}px`;
  } else {
    popup.style.top = "100px"; // Fallback
    popup.style.left = "100px";
  }

  popup.classList.remove("hidden");
}

// ===============================================================================================
// ===============================================================================================
// ===============================================================================================

let selectedDeckCard = null;
let selectedModalCard = null;
let currentModalPlacementMode = null;
let currentModalPlayerKey = null;
let selectedModalPlayerKey = null;
let selectedModalZone = null;

let contextMenuClickListener = null;
let windowClickListener = null;
let windowClickOutsideModalListener = null;

function showContextMenuForCard(e, card) {
  e.preventDefault();
  selectedDeckCard = card;

  const contextMenu = document.getElementById("contextMenu-inExtraDeckModal");
  const menuWidth = contextMenu.offsetWidth;
  const menuHeight = contextMenu.offsetHeight;
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  let posX = e.pageX;
  let posY = e.pageY;

  if (posX + menuWidth > windowWidth) posX = windowWidth - menuWidth - 10;
  if (posY + menuHeight > windowHeight) posY = windowHeight - menuHeight - 10;

  contextMenu.style.top = `${posY}px`;
  contextMenu.style.left = `${posX}px`;
  contextMenu.style.display = "block";
}

function closeModal() {
  const modal = document.getElementById("extraDeckModal");
  const contextMenu = document.getElementById("contextMenu-inExtraDeckModal");

  if (!modal || !contextMenu) return;

  modal.classList.add("hidden");
  contextMenu.style.display = "none";

  selectedDeckCard = null;

  const container = modal.querySelector(".deckKartenContainer");
  container.querySelectorAll(".modal-card").forEach((cardDiv) => {
    cardDiv.removeEventListener("contextmenu", cardDiv._contextMenuListener);
    const img = cardDiv.querySelector("img");
    if (img) img.removeEventListener("contextmenu", img._contextMenuListener);
  });

  if (contextMenuClickListener) {
    contextMenu.removeEventListener("click", contextMenuClickListener);
    contextMenuClickListener = null;
  }

  if (windowClickListener) {
    window.removeEventListener("click", windowClickListener);
    windowClickListener = null;
  }

  if (windowClickOutsideModalListener) {
    window.removeEventListener("click", windowClickOutsideModalListener);
    windowClickOutsideModalListener = null;
  }
}

export function openExtraDeckModal(player, playerKey) {
  selectedModalZone = "extraDeck";
  selectedModalPlayerKey = playerKey;

  const modal = document.getElementById("extraDeckModal");
  const container = modal.querySelector(".deckKartenContainer");
  const contextMenu = document.getElementById("contextMenu-inExtraDeckModal");

  if (!modal || !container || !contextMenu) {
    console.error("ExtraDeckModal: Elemente fehlen.");
    return;
  }

  container.innerHTML = "";

  player.extraDeck.forEach((card) => {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("modal-card");
    cardDiv.dataset.instanceId = card.instanceId;
    cardDiv.dataset.playerKey = playerKey;

    const img = document.createElement("img");
    img.src = card.bild || card.image || "";
    img.alt = card.name || "";
    img.classList.add("modal-card-img");
    img.classList.add("karte");
    img.dataset.instanceId = card.instanceId; 

    cardDiv.appendChild(img);
    container.appendChild(cardDiv);

    const listener = (e) => showContextMenuForCard(e, card);
    cardDiv._contextMenuListener = listener;
    img._contextMenuListener = listener;

    cardDiv.addEventListener("contextmenu", listener);
    img.addEventListener("contextmenu", listener);
  });

  if (contextMenuClickListener) {
    contextMenu.removeEventListener("click", contextMenuClickListener);
  }

  contextMenuClickListener = (e) => {
    const action = e.target.dataset.action;
    if (!action || !selectedDeckCard) return;

    const player = selectedModalPlayerKey === "player1" ? player1 : player2;

    switch (action) {
      case "summon":
      case "set-vertical":
      case "set-horizontal": {
        preparePlacementFromModal(selectedDeckCard, action, playerKey);
        break;
      }

      case "move-to-hand": {
        const index = player.extraDeck.findIndex(
          (c) => c.instanceId === selectedDeckCard.instanceId
        );
        if (index !== -1) {
          const [card] = player.extraDeck.splice(index, 1);
          player.hand.push(card);
          renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
          renderHand(player, `.hand-${playerKey}`, playerKey);
          updateZoneCounters();
          logAction(`fügt ${card.name} aus seinem Extra-Deck seiner Hand hinzu.`, playerKey);
        }
        break;
      }

      case "move-to-graveyard": {
        const index = player.extraDeck.findIndex(
          (c) => c.instanceId === selectedDeckCard.instanceId
        );
        if (index !== -1) {
          const [card] = player.extraDeck.splice(index, 1);
          player.graveyard.push(card);
          renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);

          renderGraveyard(player, playerKey);
          updateZoneCounters();
          logAction(`legt ${card.name} aus seinem Extra-Deck auf seinen Friedhof.`, playerKey);
        }
        break;
      }

      case "move-to-banished": {
        const index = player.extraDeck.findIndex(
          (c) => c.instanceId === selectedDeckCard.instanceId
        );
        if (index !== -1) {
          const [card] = player.extraDeck.splice(index, 1);
          player.banished.push(card);
          renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
          renderBanishZone(player, playerKey);
          updateZoneCounters();
          logAction(`verbannt ${card.name} aus seinem Extra-Deck aus dem Spiel.`, playerKey);
        }
        break;
      }

case "move-to-deck": {
  const index = player.extraDeck.findIndex(
    (c) => c.instanceId === selectedDeckCard.instanceId
  );
  if (index !== -1) {
    const [card] = player.extraDeck.splice(index, 1);
    player.mainDeck.unshift(card); // ggf. .push(card) für BOTTOM of deck
    renderMainDeck(player.mainDeck, `.deck-${selectedModalPlayerKey}`);
    renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
    logAction(`legt ${card.name} aus seinem Extra-Deck auf sein Deck.`, playerKey);
    updateZoneCounters();
  }
  break;
      }

      default:
        console.warn("Unbekannte Aktion:", action);
    }

    contextMenu.style.display = "none";
    selectedDeckCard = null;
    closeModal();
  };

  contextMenu.addEventListener("click", contextMenuClickListener);

  windowClickListener = (e) => {
    if (!contextMenu.contains(e.target)) {
      contextMenu.style.display = "none";
      selectedDeckCard = null;
    }
  };

  windowClickOutsideModalListener = (e) => {
    if (!modal.contains(e.target)) {
      closeModal();
    }
  };

  setTimeout(() => {
    window.addEventListener("click", windowClickListener);
    window.addEventListener("click", windowClickOutsideModalListener);
  }, 0);

  modal.classList.remove("hidden");
  enableHoverPreview(".modal-card-img, .karte");
}

// ===========================================================

export function preparePlacementFromModal(card, mode, playerKey) {
  console.log("preparePlacementFromModal called with playerKey:", playerKey);
  if (!card) return;
  selectedModalCard = card;
  currentModalPlacementMode = mode;
  currentModalPlayerKey = playerKey;
  highlightFieldZonesforDeckModal();
}

export function highlightFieldZonesforDeckModal() {
  document.querySelectorAll(".spielfeld-feld").forEach((feld) => {
    feld.classList.add("highlight-zone");
    feld.addEventListener("click", onFieldClickFromModal);
  });
}

export function removeFieldHighlightsForDeckModal() {
  document.querySelectorAll(".spielfeld-feld").forEach((feld) => {
    feld.classList.remove("highlight-zone");
    feld.removeEventListener("click", onFieldClickFromModal);
  });
}

export function onFieldClickFromModal(e) {
  console.log("onFieldClickFromModal playerKey:", currentModalPlayerKey);
  if (
    !selectedModalCard ||
    !currentModalPlacementMode ||
    !currentModalPlayerKey
  )
    return;

  const fieldElement = e.currentTarget;
  const feldId = fieldElement.dataset.feldId;
  if (!feldId) {
    console.error("Spielfeldfeld ohne data-feld-id");
    return;
  }

  const player = currentModalPlayerKey === "player1" ? player1 : player2;
  const deckArray = player[selectedModalZone];
  const cardInDeck = deckArray.find(
    (c) => c.instanceId === selectedModalCard.instanceId
  );

  if (cardInDeck) {
    entferneKarte(deckArray, cardInDeck);
  }

  const faceDown = currentModalPlacementMode !== "summon";
  const horizontal = currentModalPlacementMode === "set-horizontal";

  const newCardOnField = {
    card: selectedModalCard,
    instanceId: selectedModalCard.instanceId,
    feldId,
    verdeckt: faceDown,
    horizontal,
  };

  player.spielfeldKarten.push(newCardOnField);
  renderAllFieldCards();

  if (selectedModalZone === "extraDeck") {
    renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
  }

  updateZoneCounters();

    // 🟨 Logik für schöne Aktionsbeschreibung
  const placementMode = currentModalPlacementMode;
  const cardName = newCardOnField.card.name;
  const sourceZone = "aus dem Extra-Deck";
  
  let platzierungsText;
  
  switch (placementMode) {
    case "summon":
      platzierungsText = `beschwört "${cardName}" ${sourceZone} .`;
      break;
    case "set-horizontal":
      platzierungsText = `setzt ein Monster ${sourceZone}, verdeckt im Verteidigungsmodus.`;
      break;
    case "set-vertical":
      platzierungsText = `setzt eine Karte ${sourceZone}, verdeckt.`;
      break;
    default:
      platzierungsText = `platziert ${sourceZone} "${cardName}".`;
  }
  
  logAction(platzierungsText, currentModalPlayerKey);
  selectedModalCard = null;
  currentModalPlacementMode = null;
  currentModalPlayerKey = null;
  selectedModalZone = null;

  removeFieldHighlightsForDeckModal();

  const modal = document.getElementById("extraDeckModal");
  if (modal) {
    modal.classList.add("hidden");
  }
}


