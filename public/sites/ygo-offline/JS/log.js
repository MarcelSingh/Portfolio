export function logAction(message, playerKey) {
  const verlaufDiv = document.getElementById("spielverlauf");
  if (!verlaufDiv) return;

  const entry = document.createElement("p");
  const timestamp = new Date().toLocaleTimeString();
  const playerName = playerKey === "player1" ? "Spieler 1" : "Spieler 2";
  entry.textContent = `[${timestamp}] ${playerName} ${message}`;
  verlaufDiv.appendChild(entry);

  // Automatisch nach unten scrollen
  verlaufDiv.scrollTop = verlaufDiv.scrollHeight;

  // Optional auch im Dev-Tool sichtbar
  console.log(`[${playerName}] ${message}`);
}