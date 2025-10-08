// render.js

import player1 from "./player1.js";
import player2 from "./player2.js";
const deckBackImage = "./Pictuares/background.png";
const extraDeckBackImage = "./Pictuares/fireFistBackground.png";
import { assignInstanceIdIfMissing } from "./utils.js";

// ======================= Hand ============================
export function renderHand(player, containerSelector, playerKey) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.innerHTML = "";

  player.hand.forEach((card) => {
    assignInstanceIdIfMissing(card);

    const img = document.createElement("img");
    img.src = card.image;
    img.alt = card.name;
    img.classList.add("karte");
    img.dataset.cardId = card.id;
    img.dataset.instanceId = card.instanceId;
    img.classList.add(`handkarte-${playerKey}`);

    container.appendChild(img);
  });
}
// ======================= Main Deck ============================
export function renderMainDeck(deckArray, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.warn(`MainDeck-Container '${containerSelector}' nicht gefunden.`);
    return;
  }

  container.innerHTML = "";

  const countSpan = document.createElement("span");
  countSpan.className = "deck-count";
  countSpan.textContent = deckArray.length;
  container.appendChild(countSpan);

  deckArray.forEach((card, i) => {
    assignInstanceIdIfMissing(card);

    const cardBack = document.createElement("img");
    cardBack.src = deckBackImage;
    cardBack.alt = "Deckkarte";
    cardBack.classList.add("karte", "deck-karte");
    cardBack.style.position = "absolute";
    cardBack.style.top = `${i * 0.4}px`;
    cardBack.style.left = `${i * 0.2}px`;
    cardBack.style.zIndex = i;
    cardBack.dataset.originalImage = card.image;
    cardBack.dataset.instanceId = card.instanceId;

    container.appendChild(cardBack);
  });

  container.style.position = "relative";
  container.style.width = "85px";
  container.style.height = "120px";
}
// ======================= Extra Deck (verdeckt) ============================
// ======================= Extra Deck ============================

export function renderExtraDeck(deckArray, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.warn(`ExtraDeck-Container '${containerSelector}' nicht gefunden.`);
    return;
  }

  container.innerHTML = "";

  // Deckanzahl anzeigen
  const countSpan = document.createElement("span");
  countSpan.className = "deck-count";
  countSpan.textContent = deckArray.length;
  container.appendChild(countSpan);

  container.style.position = "relative";
  container.style.width = "85px";
  container.style.height = "110px";

  // Stapel: Rückseiten aller Karten (außer der letzten, die offen sein soll)
  for (let i = 0; i < deckArray.length - 1; i++) {
    const cardBack = document.createElement("img");
    cardBack.src = extraDeckBackImage;
    cardBack.alt = "Extra Deckkarte";
    cardBack.classList.add("karte", "deck-karte");
    cardBack.style.position = "absolute";
    cardBack.style.top = `${i * 0.4}px`;
    cardBack.style.left = `${i * 0.2}px`;
    cardBack.style.zIndex = i;

    container.appendChild(cardBack);
  }

  // Die **letzte Karte** offen oben drauf, falls vorhanden
  if (deckArray.length > 0) {
    const lastCard = deckArray[deckArray.length - 1];
    const openCard = document.createElement("img");
    openCard.src = lastCard.image;
    openCard.alt = lastCard.name;
    openCard.classList.add("karte", "open-extra-card");
    openCard.style.position = "absolute";
    openCard.style.top = `${(deckArray.length - 1) * 0.4}px`;
    openCard.style.left = `${(deckArray.length - 1) * 0.2}px`;
    openCard.style.zIndex = deckArray.length;

    container.appendChild(openCard);
  }
}

// ======================= Spielfeld ============================
export function renderField(player, playerKey) {
  const allZones = document.querySelectorAll(
    `.spielfeld-feld.field-${playerKey}`
  );
  allZones.forEach((zone) => {
    zone.innerHTML = "";
    zone.style.position = "relative";
  });

  const cardsByPosition = {};
  player.spielfeldKarten.forEach((cardObj) => {
    if (!cardObj || typeof cardObj !== "object") return;
    const posId = cardObj.feldId || cardObj.positionId;
    if (!posId) {
      console.warn("Karte ohne feldId/positionId:", cardObj);
      return;
    }
    if (!cardsByPosition[posId]) cardsByPosition[posId] = [];
    cardsByPosition[posId].push(cardObj);
  });

  const offsetY = 5;
  const offsetX = 5;

  Object.entries(cardsByPosition).forEach(([positionId, cards]) => {
    const zone = document.querySelector(
      `.spielfeld-feld[data-feld-id="${positionId}"]`
    );
    if (!zone) {
      console.warn("Spielfeldzone nicht gefunden für feldId:", positionId);
      return;
    }

    cards.forEach((cardObj, idx) => {
      assignInstanceIdIfMissing(cardObj.card);

      const img = document.createElement("img");
      img.src = cardObj.verdeckt
        ? "./Pictuares/background.png"
        : cardObj.card.image;

      img.classList.add("karte");
      if (cardObj.verdeckt) img.classList.add("setCard");
      else img.classList.add("beschworenCard");

      if (cardObj.horizontal) img.classList.add("horizontal");
      else img.classList.add("vertical");
      if (!cardObj.card.instanceId) {
        console.warn("Fehlende instanceId in Karte:", cardObj.card);
      }
      img.dataset.cardId = cardObj.card.id;
      img.dataset.instanceId = cardObj.card.instanceId;

      if (cardObj.verdeckt) {
        img.dataset.originalImage = cardObj.card.image;
      }

      const cardWidth = 85;
      const cardHeight = 120;
      const zoneWidth = zone.clientWidth;
      const zoneHeight = zone.clientHeight;
      const baseTop = (zoneHeight - cardHeight) / 3;
      const baseLeft = (zoneWidth - cardWidth) / 2;

      img.style.position = "absolute";
      img.style.width = `${cardWidth}px`;
      img.style.height = `${cardHeight}px`;
      img.style.top = `${baseTop + idx * offsetY}px`;
      // img.style.left = `${baseLeft + idx * offsetX}px`;
      img.style.zIndex = 100 + idx;

      // 💡 Kontextmenü: Karte merken
      img.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        const contextMenu = document.getElementById("contextMenu-fieldCards");
        if (!contextMenu) return;

        contextMenu.selectedCard = img;
        contextMenu.style.top = `${e.pageY}px`;
        contextMenu.style.left = `${e.pageX}px`;
        contextMenu.style.display = "block";
      });

      zone.appendChild(img);
    });
  });
}
// ======================= komplettes spielfeld von player1 und 2 ============================

export function renderAllFieldCards() {
  const allZones = document.querySelectorAll(".spielfeld-feld");
  allZones.forEach((zone) => {
    zone.innerHTML = "";
    zone.style.position = "relative";
  });

  [
    { key: "player1", player: player1 },
    { key: "player2", player: player2 },
  ].forEach(({ key, player }) => {
    renderCardsForPlayer(player, key);
  });
}

function renderCardsForPlayer(player, playerKey) {
  const cardsByPosition = {};

  player.spielfeldKarten.forEach((cardObj) => {
    if (!cardObj || typeof cardObj !== "object") return;
    const posId = cardObj.feldId;
    if (!posId) return;

    if (!cardsByPosition[posId]) {
      cardsByPosition[posId] = [];
    }
    cardsByPosition[posId].push(cardObj);
  });

  Object.entries(cardsByPosition).forEach(([positionId, cards]) => {
    const zone = document.querySelector(
      `.spielfeld-feld[data-feld-id="${positionId}"]`
    );
    if (!zone) {
      console.warn("Spielfeldzone nicht gefunden für feldId:", positionId);
      return;
    }

    cards.forEach((cardObj, idx) => {
      const img = createCardImage(cardObj, idx, playerKey);
      zone.appendChild(img);
    });
  });
}

function createCardImage(cardObj, index, playerKey) {
  assignInstanceIdIfMissing(cardObj.card);

  const zone = document.querySelector(
    `.spielfeld-feld[data-feld-id="${cardObj.feldId}"]`
  );
  if (!zone) {
    console.warn("Zone nicht gefunden:", cardObj.feldId);
    return document.createElement("img"); // Leeres Element zur Sicherheit
  }

  const img = document.createElement("img");
  img.src = cardObj.verdeckt
    ? "./Pictuares/background.png"
    : cardObj.card.image;

  img.classList.add("karte", cardObj.verdeckt ? "setCard" : "beschworenCard");
  img.classList.add(cardObj.horizontal ? "horizontal" : "vertical");

  img.dataset.cardId = cardObj.card.id;
  img.dataset.instanceId = cardObj.card.instanceId;
  img.dataset.playerKey = playerKey;

  if (cardObj.verdeckt) {
    img.dataset.originalImage = cardObj.card.image;
  }

  // Positionierung
  const cardWidth = 85;
  const cardHeight = 120;
  const offsetX = 5;
  const offsetY = 5;

  const zoneWidth = zone.clientWidth;
  const zoneHeight = zone.clientHeight;

  const baseTop = (zoneHeight - cardHeight) / 3;
  const baseLeft = (zoneWidth - cardWidth) / 2;

  img.style.position = "absolute";
  img.style.width = `${cardWidth}px`;
  img.style.height = `${cardHeight}px`;
  img.style.top = `${baseTop + index * offsetY}px`;
  img.style.left = `${baseLeft + index * offsetX}px`;
  img.style.zIndex = 100 + index;

  img.addEventListener("contextmenu", handleFieldCardRightClick);

  return img;
}

function handleFieldCardRightClick(e) {
  e.preventDefault();
  const contextMenu = document.getElementById("contextMenu-fieldCards");
  if (!contextMenu) return;

  contextMenu.selectedCard = e.currentTarget;
  contextMenu.style.top = `${e.pageY}px`;
  contextMenu.style.left = `${e.pageX}px`;
  contextMenu.style.display = "block";
}
