// onField.js
import player1 from "./player1.js";
import player2 from "./player2.js";
import {
  renderField,
  renderExtraDeck,
  renderHand,
  renderMainDeck,
  renderAllFieldCards,
} from "./render.js";
import { updateZoneCounters, findCardOnField } from "./utils.js";
import { renderBanishZone } from "./banish.js";
import { renderGraveyard } from "./graveyard.js";
// ======================== für die logs =================================
import { logAction } from "./log.js";

// ======================== für die logs =================================

window.renderField = renderField;
window.selectedCard = null;
window.currentAction = null;
window.setOrientation = null;

function getPlayerKeyByFieldId(fieldId) {
  if (!fieldId) return null;
  if (fieldId.startsWith("player1")) return "player1";
  if (fieldId.startsWith("player2")) return "player2";
  return null;
}

function getPlayerByKey(playerKey) {
  if (playerKey === "player1") return player1;
  if (playerKey === "player2") return player2;
  return null;
}

export function setupFieldContextMenu() {
  const contextMenu = document.getElementById("contextMenu-fieldCards");
  if (!contextMenu) return;

  document.querySelectorAll(".spielfeld-feld").forEach((zone) => {
    zone.addEventListener("contextmenu", (e) => {
      const cardEl = e.target.closest(".karte");
      if (!cardEl || !zone.contains(cardEl)) return;
      e.preventDefault();

      contextMenu.selectedCard = cardEl;
      contextMenu.style.top = `${e.pageY}px`;
      contextMenu.style.left = `${e.pageX}px`;
      contextMenu.style.display = "block";
    });
  });
  function flipCard(cardObj) {
    cardObj.verdeckt = !cardObj.verdeckt;
    cardObj.horizontal = cardObj.verdeckt; // verdeckt = horizontal
  }
  function toggleSetReveal(cardObj) {
    cardObj.verdeckt = !cardObj.verdeckt;
    // ❗️ horizontal bleibt erhalten – keine Änderung hier
  }
  if (!contextMenu.dataset.listenerBound) {
    contextMenu.addEventListener("click", (e) => {
      e.preventDefault();
      const action = e.target.dataset.action;
      if (!action) return;

      const cardEl = contextMenu.selectedCard;
      if (!cardEl) return;

      const result = findCardOnField(cardEl);
      if (!result || !result.cardObj) {
        console.error(
          "Karte konnte nicht eindeutig einem Spieler zugeordnet werden oder cardObj fehlt.",
          result
        );
        closeContextMenu();
        return;
      }

      const { player, cardObj } = result;
      const playerKey = player === player1 ? "player1" : "player2";

      // Absicherung der Position
      const cardObjIndex = player.spielfeldKarten.findIndex(
        (obj) => obj.card?.instanceId === cardObj.card.instanceId
      );
      if (cardObjIndex === -1) {
        console.error("cardObjIndex nicht gefunden");
        closeContextMenu();
        return;
      }

      switch (action) {
        case "flip":
          flipCard(cardObj);
          logAction(`flippt ${cardObj.card.name}.`, playerKey);
          break;
        case "setzen/aufdeck":
          toggleSetReveal(cardObj);
          logAction(`setzt/deckt auf ${cardObj.card.name}.`, playerKey);
          break;

        case "rotate":
          cardObj.horizontal = !cardObj.horizontal;
          logAction(
            `ändert ${cardObj.card.name} in Angriffsposition / Verteidigungsposition.`,
            playerKey
          );
          break;

        case "move-to-hand":
          player.spielfeldKarten.splice(cardObjIndex, 1);
          player.hand.push(cardObj.card);
          logAction(`nimmt ${cardObj.card.name} vom feld auf seine Hand.`, playerKey);
          renderHand(player, `.hand-${playerKey}`, playerKey);
          renderField(player1, "player1");
          renderField(player2, "player2");
          updateZoneCounters();
          break;
        case "move-to-graveyard":
          player.spielfeldKarten.splice(cardObjIndex, 1);
          player.graveyard.push(cardObj.card);
          logAction(`legt ${cardObj.card.name} vom feld auf den Friedhof.`, playerKey);
          renderGraveyard(player, playerKey);
          renderField(player1, "player1");
          renderField(player2, "player2");
          break;

        case "move-to-banished":
          player.spielfeldKarten.splice(cardObjIndex, 1);
          player.banished.push(cardObj.card);
          logAction(`verbannt ${cardObj.card.name} vom feld aus dem Spiel.`, playerKey);
          renderBanishZone(player, playerKey);
          renderField(player1, "player1");
          renderField(player2, "player2");
          break;

        case "move-to-deck":
          player.spielfeldKarten.splice(cardObjIndex, 1);
          player.mainDeck.push(cardObj.card);
          logAction(`legt ${cardObj.card.name} vom feld auf sein Deck.`, playerKey);
          renderMainDeck(player.mainDeck, `.deck-${playerKey}`);
          renderField(player1, "player1");
          renderField(player2, "player2");
          break;

        case "move-to-extra":
          player.spielfeldKarten.splice(cardObjIndex, 1);
          player.extraDeck.push(cardObj.card);
          logAction(`legt ${cardObj.card.name} vom feld auf sein Extra-Deck.`, playerKey);
          renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
          renderField(player1, "player1");
          renderField(player2, "player2");
          break;

        case "move-to-other-field":
          window.selectedCard = cardObj;
          window.currentAction = "move-existing-card";
          window.setOrientation = {
            verdeckt: cardObj.verdeckt,
            horizontal: cardObj.horizontal,
          };
          logAction(`legt ${cardObj.card.name} vom einem Feld auf ein anderes.`, playerKey);
          highlightFreeFields();
          break;

        default:
          console.warn("Unbekannte Aktion:", action);
      }

      if (action !== "move-to-other-field") {
        renderField(player, playerKey);
        updateZoneCounters();
      }

      closeContextMenu();
    });

    contextMenu.dataset.listenerBound = "true";
  }

  if (!window._fieldContextMenuCloseBound) {
    window.addEventListener("click", (e) => {
      if (!contextMenu.contains(e.target)) {
        closeContextMenu();
      }
    });
    window._fieldContextMenuCloseBound = true;
  }
}

function closeContextMenu() {
  const contextMenu = document.getElementById("contextMenu-fieldCards");
  if (contextMenu) {
    contextMenu.style.display = "none";
    contextMenu.selectedCard = null;
  }
}

export function renderPlayerField(player, playerKey) {
  if (typeof window.renderField === "function") {
    window.renderField(player, playerKey);
  }
}

function moveCardOnField(instanceId, fromFieldId, toFieldId) {
  const fromKey = getPlayerKeyByFieldId(fromFieldId);
  const toKey = getPlayerKeyByFieldId(toFieldId);
  if (!fromKey || !toKey) return false;

  const fromPlayer = getPlayerByKey(fromKey);
  const toPlayer = getPlayerByKey(toKey);

  const index = fromPlayer.spielfeldKarten.findIndex(
    (obj) => obj.card?.instanceId === instanceId
  );
  if (index === -1) {
    console.error("Karte nicht gefunden auf Feld:", fromFieldId);
    return false;
  }

  const cardObj = fromPlayer.spielfeldKarten.splice(index, 1)[0];
  cardObj.feldId = toFieldId;
  toPlayer.spielfeldKarten.push(cardObj);

  renderAllFieldCards();
  updateZoneCounters();
  return true;
}

export function highlightFreeFields() {
  document.querySelectorAll(".spielfeld-feld").forEach((feld) => {
    feld.classList.add("highlight");
    feld.addEventListener("click", onFieldClick);
  });
}

export function removeFieldHighlights() {
  document.querySelectorAll(".spielfeld-feld").forEach((feld) => {
    feld.classList.remove("highlight");
    feld.removeEventListener("click", onFieldClick);
  });
}

export function resetContextMenuState() {
  window.selectedCard = null;
  window.currentAction = null;
  window.setOrientation = null;
}

export function onFieldClick(e) {
  const field = e.currentTarget;
  if (!field.classList.contains("highlight")) return;

  const toFieldId = field.dataset.feldId;

  if (window.currentAction === "move-existing-card" && window.selectedCard) {
    const fromFieldId = window.selectedCard.feldId;
    const success = moveCardOnField(
      window.selectedCard.card.instanceId,
      fromFieldId,
      toFieldId
    );
    if (!success) {
      alert("Bewegung fehlgeschlagen.");
    }
  }

  resetContextMenuState();
  removeFieldHighlights();
  closeContextMenu();
}
