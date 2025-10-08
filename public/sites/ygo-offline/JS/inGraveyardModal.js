// inGraveyardModal.js
import player1 from "./player1.js";
import player2 from "./player2.js";
import {
  enableHoverPreview,
  updateZoneCounters,
  entferneKarte,
} from "./utils.js";
import {
  renderAllFieldCards,
  renderExtraDeck,
  renderHand,
  renderMainDeck,
} from "./render.js";
import { renderGraveyard } from "./graveyard.js";
import { renderBanishZone } from "./banish.js";
import { generateUniqueInstanceId } from "./utils.js";
// ======================== für die logs =================================
import { logAction } from "./log.js";

// ======================== für die logs =================================
// oberhalb, z.B. in inGraveyardModal.js
export const modalState = {
  selectedModalCard: null,
  selectedModalZone: null,
  selectedModalPlayerKey: null,
  currentModalPlacementMode: null,
  currentModalPlayerKey: null,
};

let contextMenuClickListener = null;
let windowClickListener = null;
let windowClickOutsideModalListener = null;

function showContextMenuForCard(e, card) {
  e.preventDefault();
  modalState.selectedModalCard = card;

  const contextMenu = document.getElementById("contextMenu-inFriedhofModal");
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
  const modal = document.getElementById("graveyardModal");
  const contextMenu = document.getElementById("contextMenu-inFriedhofModal");

  if (!modal || !contextMenu) return;

  modal.classList.add("hidden");
  contextMenu.style.display = "none";

  //   modalState.selectedModalCard = null;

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

export function openGraveyardModal(playerKey) {
  modalState.selectedModalZone = "graveyard";
  modalState.selectedModalPlayerKey = playerKey;

  // Spieler zuweisen
  const player = playerKey === "player1" ? player1 : player2;

  const modal = document.getElementById("graveyardModal");
  const container = modal.querySelector(".deckKartenContainer");
  const contextMenu = document.getElementById("contextMenu-inFriedhofModal");

  if (!modal || !container || !contextMenu) {
    console.error("GraveyardModal: Elemente fehlen.");
    return;
  }

  container.innerHTML = "";

  player.graveyard.forEach((card) => {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("modal-card");
    cardDiv.dataset.instanceId = card.instanceId;
    cardDiv.dataset.playerKey = playerKey;

    const img = document.createElement("img");
    img.src = card.bild || card.image || "";
    img.alt = card.name || "";
    img.classList.add("modal-card-img");
    img.classList.add("karte");
    img.dataset.instanceId = card.instanceId; // <--- hier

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
    if (!action || !modalState.selectedModalCard) return;

    const player =
      modalState.selectedModalPlayerKey === "player1" ? player1 : player2;

    switch (action) {
      case "summon":
      case "set-vertical":
      case "set-horizontal": {
        contextMenu.style.display = "none";

        preparePlacementFromModal(
          modalState.selectedModalCard,
          action,
          modalState.selectedModalPlayerKey,
          "graveyard"
        );
        return;
      }
      case "move-to-hand": {
        entferneKarte(player.graveyard, modalState.selectedModalCard);
        player.hand.push(modalState.selectedModalCard);
        renderHand(
          player,
          `.hand-${modalState.selectedModalPlayerKey}`,
          modalState.selectedModalPlayerKey
        );
        renderGraveyard(player, modalState.selectedModalPlayerKey);
        updateZoneCounters();
        closeModal();
        logAction(
          `fügt ${card.name} aus seinem Friedhof seiner Hand hinzu.`,
          playerKey
        );
        break;
      }
      case "move-to-extra": {
        entferneKarte(player.graveyard, modalState.selectedModalCard);
        player.extraDeck.push(modalState.selectedModalCard);
        renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
        renderGraveyard(player, modalState.selectedModalPlayerKey);
        updateZoneCounters();
        logAction(
          `legt ${card.name} aus seinem Friedhof auf sein Extra-Deck.`,
          playerKey
        );
        break;
      }
      case "move-to-banished": {
        entferneKarte(player.graveyard, modalState.selectedModalCard);
        player.banished.push(modalState.selectedModalCard);
        renderBanishZone(player, modalState.selectedModalPlayerKey);
        renderGraveyard(player, modalState.selectedModalPlayerKey);
        updateZoneCounters();
        logAction(
          `legt ${card.name} aus seinem Friedhof auf sein Extra-Deck.`,
          playerKey
        );
        break;
      }
      case "move-to-deck": {
        entferneKarte(player.graveyard, modalState.selectedModalCard);
        player.mainDeck.unshift(modalState.selectedModalCard);
        renderMainDeck(player.mainDeck, `.deck-${playerKey}`); // Deck neu rendern
        renderGraveyard(player, modalState.selectedModalPlayerKey);
        updateZoneCounters();
        logAction(
          `legt ${card.name} aus seinem Friedhof auf sein Deck.`,
          playerKey
        );
        break;
      }
      default:
        console.warn("Unbekannte Aktion:", action);
    }

    contextMenu.style.display = "none";
    modalState.selectedModalCard = null;
  };

  contextMenu.addEventListener("click", contextMenuClickListener);

  windowClickListener = (e) => {
    if (!contextMenu.contains(e.target)) {
      contextMenu.style.display = "none";
      //   modalState.selectedModalCard = null;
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

export function preparePlacementFromModal(card, mode, playerKey, zone) {
  console.log("→ preparePlacementFromModal", { card, mode, playerKey, zone });
  modalState.selectedModalCard = card;
  console.log(
    "selectedModalCard gesetzt in preparePlacementFromModal:",
    modalState.selectedModalCard
  );
  modalState.currentModalPlacementMode = mode;
  modalState.currentModalPlayerKey = playerKey;
  modalState.selectedModalZone = zone;
  highlightFieldZonesforDeckModal();
}
function highlightFieldZonesforDeckModal() {
  console.log("→ highlightFieldZonesforDeckModal aufgerufen");
  const fields = document.querySelectorAll(".spielfeld-feld");
  console.log("Gefundene Felder:", fields.length);
  fields.forEach((feld) => {
    feld.classList.remove("highlight-zone");
    feld.removeEventListener("click", onFieldClickFromModal); // sicherheitshalber alle alten entfernen
    feld.classList.add("highlight-zone");
    feld.addEventListener("click", onFieldClickFromModal);
  });
}

export function removeFieldHighlightsForDeckModal() {
  console.log("removeFieldHighlightsForDeckModal aufgerufen");
  document.querySelectorAll(".spielfeld-feld").forEach((feld) => {
    feld.classList.remove("highlight-zone");
    feld.removeEventListener("click", onFieldClickFromModal);
  });
}
export function onFieldClickFromModal(e) {
  console.log("onFieldClickFromModal called");
  console.log(
    "selectedModalCard im onFieldClickFromModal:",
    modalState.selectedModalCard
  );

  if (
    !modalState.selectedModalCard ||
    !modalState.currentModalPlacementMode ||
    !modalState.currentModalPlayerKey
  ) {
    console.log("Abbruch, da nicht alle notwendigen Modalstate gesetzt sind");
    return;
  }

  const fieldElement = e.currentTarget;
  const feldId = fieldElement.dataset.feldId;
  if (!feldId) {
    console.log("Abbruch: feldId fehlt");
    return;
  }

  const player =
    modalState.currentModalPlayerKey === "player1" ? player1 : player2;

  console.log(
    "Vor dem Entfernen aus Quelle:",
    player,
    modalState.selectedModalZone
  );

  // Karte aus der Ursprungszone entfernen
  if (modalState.selectedModalZone === "graveyard") {
    entferneKarte(player.graveyard, modalState.selectedModalCard);
  } else {
    console.warn("Unbekannte Quelle:", modalState.selectedModalZone);
    return;
  }

  console.log("Karte wird auf Spielfeld gelegt", {
    feldId,
    mode: modalState.currentModalPlacementMode,
  });

  const faceDown = modalState.currentModalPlacementMode !== "summon";
  const horizontal = modalState.currentModalPlacementMode === "set-horizontal";

  // Hier den Fehler fixen:
  const newCardOnField = {
    card: modalState.selectedModalCard,
    instanceId: generateUniqueInstanceId(),
    feldId,
    verdeckt: faceDown,
    horizontal,
  };

  player.spielfeldKarten.push(newCardOnField);

  renderAllFieldCards();
  renderGraveyard(player, modalState.currentModalPlayerKey);
  updateZoneCounters();
  // 🟨 Logik für schöne Aktionsbeschreibung
  const placementMode = modalState.currentModalPlacementMode;
  const cardName = newCardOnField.card.name;
  const sourceZone = "aus dem Friedhof";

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

  logAction(platzierungsText, modalState.currentModalPlayerKey);
  removeFieldHighlightsForDeckModal();

  const modal = document.getElementById("graveyardModal");
  if (modal) modal.classList.add("hidden");
  // Reset Modal State
  modalState.selectedModalCard = null;
  modalState.currentModalPlacementMode = null;
  modalState.currentModalPlayerKey = null;
  modalState.selectedModalZone = null;
}
