//player2.js
import { cards } from "./cards.js";

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

let nextInstanceId = 41;

function createCardInstance(cardTemplate) {
  return {
    ...cardTemplate,
    instanceId: nextInstanceId++,
    element: null, // wird später gesetzt, z. B. in renderHand oder finalizePlacement
  };
}
const player2 = {
  id: 2,
  name: "Spieler 2",
  key: "player2",
  mainDeck: [],
  extraDeck: [],
  openExtraDeck: [],
  hand: [],
  graveyard: [],
  banished: [],
  spielfeldKarten: [],
  field: [
    { id: "player2-trapSpell-1", card: null },
    { id: "player2-trapSpell-2", card: null },
    { id: "player2-trapSpell-3", card: null },
    { id: "player2-trapSpell-4", card: null },
    { id: "player2-trapSpell-5", card: null },
    { id: "player2-monsterZone-1", card: null },
    { id: "player2-monsterZone-2", card: null },
    { id: "player2-monsterZone-3", card: null },
    { id: "player2-monsterZone-4", card: null },
    { id: "player2-monsterZone-5", card: null },
    { id: "extraMonsterZone-2", card: null },
    { id: "player2-pendelZone-1", card: null },
    { id: "player2-pendelZone-2", card: null },
    { id: "player2-fieldSpell", card: null },
  ],

  initializeDecks(mainDeckCards, extraDeckCards) {
    const shuffledMain = shuffle([...mainDeckCards]);
    this.mainDeck = shuffledMain.map(createCardInstance);
    this.extraDeck = extraDeckCards.map(createCardInstance);
    this.hand = [];

    for (let i = 0; i < 5; i++) {
      this.zieheKarte();
    }
  },

  getDeckCards(deckIds) {
    return deckIds
      .map((id) => cards.find((card) => card.id === id))
      .filter(Boolean);
  },

  zieheKarte() {
    if (this.mainDeck.length > 0) {
      const gezogene = this.mainDeck.pop();
      this.hand.push(gezogene);
      console.log(
        `${this.name} zieht: ${gezogene.name} (InstanceId: ${gezogene.instanceId})`
      );
      return gezogene;
    } else {
      console.log(`${this.name} kann keine Karte mehr ziehen!`);
    }
  },
};

export default player2;
