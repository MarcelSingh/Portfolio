// utils.js

import player1 from "./player1.js";
import player2 from "./player2.js";
// Falls du shuffle brauchst, importieren (optional)
// import { shuffle } from './shuffle.js'

export let moveMode = false;
export let cardToMove = null;

const deckBackImage = "./Pictuares/background.png";

// ============================================== Hilfsfunktionen ============================================
export function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// ============================================== Zonen-Zähler ==============================================
export function updateZoneCounters() {
  const zoneIds = [
    ["mainDeckCount", "mainDeck"],
    ["extraDeckCount", "extraDeck"],
    ["friedhofCount", "graveyard"],
    ["verbanntCount", "banished"],
  ];

  [player1, player2].forEach((player, index) => {
    const suffix = `Player${index + 1}`;
    zoneIds.forEach(([elementIdPrefix, zoneKey]) => {
      const el = document.getElementById(`${elementIdPrefix}${suffix}`);
      if (el) el.textContent = player[zoneKey].length;
    });
  });
}

// ============================================== Hover-Vorschau ==============================================
export function enableHoverPreview(selector = ".karte, .modal-card-img") {
  const previewImage = document.getElementById("hoveredCardImage");
  if (!previewImage) return;

  document.addEventListener("mouseover", (e) => {
    const target = e.target;
    if (target.matches(selector)) {
      const actualSrc = target.dataset.originalImage || target.src;
      previewImage.src = actualSrc;
    }
  });
}

// ============================================== Instanz-ID-Handling ======================================

let globalInstanceCounter = 1;

export function assignInstanceIdIfMissing(cardObj, type = "default") {
  if (!cardObj.instanceId) {
    if (type === "extra") {
      cardObj.instanceId = globalInstanceCounter + 10000;
    } else {
      cardObj.instanceId = globalInstanceCounter;
    }
    globalInstanceCounter++;
  }
}

/**
 * Erzeugt eine neue Karteninstanz basierend auf einem Kartenvorlage-Objekt.
 * Dabei wird eine eindeutige instanceId vergeben.
 * @param {Object} cardTemplate
 * @returns {Object} Neue Karteninstanz mit eindeutiger instanceId
 */
export function createCardInstance(cardTemplate) {
  // Flache Kopie, damit originelle Vorlage nicht verändert wird
  const cardInstance = { ...cardTemplate };
  assignInstanceIdIfMissing(cardInstance);
  return cardInstance;
}

// ============================================== Karten-Array Hilfen =========================================

export function entferneKarte(handArray, cardToRemove) {
  const index = handArray.findIndex(
    (c) => c.instanceId === cardToRemove.instanceId
  );
  if (index === -1) {
    console.error("Karte zum Entfernen nicht gefunden:", cardToRemove);
    return false;
  }
  handArray.splice(index, 1);
  return true;
}

export function getCardByElement(cardEl, player) {
  if (!cardEl || !player) return null;
  const instanceId = cardEl.dataset.instanceId;
  if (!instanceId) return null;
  // Suche Karte im Hand-Array anhand instanceId
  const instanceIdNum = Number(instanceId);
  return player.hand.find((c) => c.instanceId === instanceIdNum);
}

// ============================================== Karten-ID Zuweisung beim Spielstart =========================
export function assignUniqueInstanceIdsToCards(players) {
  players.forEach((player) => {
    [
      "hand",
      "deck",
      "extraDeck",
      "spielfeldKarten",
      "friedhof",
      "banished",
    ].forEach((zoneName) => {
      if (player[zoneName]) {
        player[zoneName].forEach((card) => {
          assignInstanceIdIfMissing(card);
        });
      }
    });
  });
}

export function findCardOnField(cardEl) {
  const instanceId = parseInt(cardEl.dataset.instanceId);
  for (const [key, player] of Object.entries({ player1, player2 })) {
    const cardObj = player.spielfeldKarten.find(
      (obj) => obj.card?.instanceId === instanceId
    );
    if (cardObj) {
      console.log("🧩 Karte gefunden bei", key, cardObj);
      return { player, cardObj, playerKey: key };
    }
  }
  return null;
}

export function getPlayerKeyByFieldId(feldId) {
  if (!feldId || typeof feldId !== "string") return null;
  if (feldId.startsWith("player1-")) return "player1";
  if (feldId.startsWith("player2-")) return "player2";
  return null;
}

export function moveCardToZone({ fromZone, toZone, card, player, playerKey }) {
  // Entferne Karte aus Ursprungszone
  const fromArray = player[fromZone];
  const toArray = player[toZone];
  if (!fromArray || !toArray) {
    console.error("Ungültige Zonen:", fromZone, toZone);
    return;
  }

  const index = fromArray.findIndex((c) =>
    c.instanceId ? c.instanceId === card.instanceId : c === card
  );
  if (index === -1) {
    console.warn("Karte nicht in", fromZone, "gefunden");
    return;
  }

  const [removed] = fromArray.splice(index, 1);
  toArray.push(removed);

  // Spezialfälle: Extra Deck braucht `instanceId`
  if (toZone === "extraDeck" && removed.instanceId === undefined) {
    removed.instanceId = card.instanceId || Date.now();
  }

  // Renders
  switch (toZone) {
    case "hand":
      renderHand(player, `.hand-${playerKey}`, playerKey);
      break;
    case "mainDeck":
      renderMainDeck(player.mainDeck, `.deck-${playerKey}`);
      break;
    case "extraDeck":
      renderExtraDeck(player.extraDeck, `#extraDeckPlayer${player.id}`);
      break;
    case "graveyard":
      renderGraveyard(player, playerKey);
      break;
    case "banished":
      renderBanishZone(player, playerKey);
      break;
  }

  updateZoneCounters();
}

export function startFieldSelection(card, actionType) {
  // Highlight alle freien Felder
  const allFields = document.querySelectorAll(".spielfeld-feld");
  allFields.forEach((feld) => {
    feld.classList.add("highlight");
    feld.addEventListener("click", handleFieldClick);
  });

  function handleFieldClick(e) {
    const zielFeld = e.currentTarget;
    allFields.forEach((feld) => {
      feld.classList.remove("highlight");
      feld.removeEventListener("click", handleFieldClick);
    });

    // Hier kannst du die Karte rendern und z. B. vom Modal entfernen
    // Du brauchst evtl. eine Funktion wie `beschwoereKarteAufFeld(card, zielFeld, actionType);`
    console.log(
      `🧭 Karte '${card.name}' wird mit Aktion '${actionType}' auf`,
      zielFeld
    );

    // Beispiel:
    // beschwoereKarteAufFeld(card, zielFeld, actionType);
  }
}
export function generateUniqueInstanceId() {
  return "id-" + Math.random().toString(36).substr(2, 9);
}
