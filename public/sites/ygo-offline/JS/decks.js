import { cards } from "./cards.js";

// Hilfsfunktion: IDs in Kartenobjekte umwandeln
function buildDeckFromIds(ids) {
  return ids.map((id) => {
    const card = cards.find((c) => c.id === id);
    if (!card) {
      throw new Error(`Karte mit ID ${id} nicht gefunden`);
    }
    return card;
  });
}

// 🔽 Zentrale Sammlung aller auswählbaren Decks
export const allDecks = {
  deck1: {
  name: "Feuerfaust",
  main: buildDeckFromIds([
    1, 2, 2, 3, 3, 3, 4, 5, 5, 6, // 10 Karten, individuell aufgelistet
    6, 6, 7, 8, 8, 8, 9, 9, 9, 10,
    10, 10, 11, 12, 13, 14, 15,
    16, 17, 18, 19, 19, 19, 20, 20, 20,
    21, 21, 35, 35  // weitere 10 Karten
  ]),
  extra: buildDeckFromIds([
   22, 23,24, 24, 25, 26, 27, 28, 29, 30, 30, 30, 30, 
   31, 31, 32, 32, 33, 34
  ]),
  backsideImg: "./Pictuares/gojo.png",
},
deck2: {
  name: "Majespenst",
  main: buildDeckFromIds([
    37, 37, 37, 38, 39, 40, 40, 41, 41, 41,
    42, 42, 42, 43, 43, 44, 44, 44, 45, 48, 48, 
    49, 50, 50, 51, 51, 52, 52, 52, 53, 53, 54, 55, 
    56, 56, 56 ,57, 57, 35, 35
  ]),
  extra: buildDeckFromIds([
    36, 36, 47, 47, 58, 59, 59, 60, 61, 
    62, 63, 64, 64, 65, 66
  ])
},
deck3: {
  name: "Prankkids",
  main: buildDeckFromIds([
    67, 67, 67, 68, 68, 68, 69, 69, 69, 70, 
    70, 70, 71, 71, 71, 72, 72, 72, 81, 81, 
    82, 82, 80, 80, 80, 83, 83, 83, 84, 84, 
    85, 35, 35, 35, 87, 87, 
  ]),
  extra: buildDeckFromIds([
    73, 73, 73, 74, 74, 75, 76 ,76, 77, 78, 78,
    79, 79,86, 63
  ])
},
};
