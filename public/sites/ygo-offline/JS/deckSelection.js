//deckSelection.js

import { allDecks } from "./decks.js";
import player1 from "./player1.js";
import player2 from "./player2.js";
import { initGame } from "./script.js";

//deckSelection.js
let player1DeckChosen = null;
let player2DeckChosen = null;

const availableDecks = Object.entries(allDecks).map(([id, deck]) => ({
  id,
  name: deck.name,
}));

function populateDropdowns() {
  const select1 = document.getElementById("deckSelector1");
  const select2 = document.getElementById("deckSelector2");

  for (const { id, name } of availableDecks) {
    const option1 = document.createElement("option");
    option1.value = id;
    option1.textContent = name;
    select1.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = id;
    option2.textContent = name;
    select2.appendChild(option2);
  }
}

function checkReady() {
  const btn = document.getElementById("deckConfirmBtn");
  if (player1DeckChosen && player2DeckChosen) {
    btn.disabled = false;
    btn.querySelector("h1").textContent = "Start Game";
  } else {
    btn.disabled = true;
    btn.querySelector("h1").textContent = "Choose your Deck";
  }
}

function handleSelection(playerKey, selectElement, displayElement) {
  selectElement.addEventListener("change", () => {
    const selectedDeckId = selectElement.value;
    const selectedDeck = allDecks[selectedDeckId];

    if (playerKey === "player1") {
      player1DeckChosen = selectedDeckId;
    } else {
      player2DeckChosen = selectedDeckId;
    }

    displayElement.textContent = selectedDeck
      ? selectedDeck.name
      : "Kein Deck gewählt";
    checkReady();
  });
}

function startGame() {
  document.getElementById("deckSelectionOverlay").style.display = "none";
  document.getElementById("spielfeld-container").style.display = "block";

  // Neue Zeilen zum Ausblenden
  const portfolioSection = document.getElementById("portfolio");
  if (portfolioSection) {
    portfolioSection.style.display = "none";
  }

  const trennerDiv = document.querySelector(".trenner");
  if (trennerDiv) {
    trennerDiv.style.display = "none";
  }
  const deck1 = allDecks[player1DeckChosen];
  const deck2 = allDecks[player2DeckChosen];

  player1.initializeDecks(deck1.main, deck1.extra);
  player2.initializeDecks(deck2.main, deck2.extra);

  initGame(player1, player2);

  console.log(
    "Spiel gestartet mit Decks:",
    player1DeckChosen,
    player2DeckChosen
  );
}

function initDeckSelection() {
  populateDropdowns();

  const select1 = document.getElementById("deckSelector1");
  const select2 = document.getElementById("deckSelector2");
  const display1 = document.getElementById("deckNameDisplay1");
  const display2 = document.getElementById("deckNameDisplay2");

  handleSelection("player1", select1, display1);
  handleSelection("player2", select2, display2);

  document
    .getElementById("deckConfirmBtn")
    .addEventListener("click", startGame);

  // Spielfeld zunächst ausblenden
  document.getElementById("spielfeld-container").style.display = "none";
}

document.addEventListener("DOMContentLoaded", initDeckSelection);
