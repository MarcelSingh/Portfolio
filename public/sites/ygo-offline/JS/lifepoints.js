let lifepoints = {
  player1: 8000,
  player2: 8000,
};

export function updateLifepointsDisplay() {
  document.getElementById("lp-player1").textContent = `Spieler1 LP: ${lifepoints.player1}`;
  document.getElementById("lp-player2").textContent = `Spieler2 LP: ${lifepoints.player2}`;
}

export function changeLifepoints(playerKey, amount) {
  if (!lifepoints[playerKey]) return;

  lifepoints[playerKey] = Math.max(0, lifepoints[playerKey] + amount);
  updateLifepointsDisplay();
}

// Setup-Handler
export function setupLifepointsButtons() {
  document.querySelectorAll(".lp-button").forEach(button => {
    button.addEventListener("click", () => {
      const player = button.dataset.player;
      const type = button.dataset.type;

      const input = prompt(`Wie viele LP sollen ${type === "plus" ? "hinzugefügt" : "abgezogen"} werden?`);
      const value = parseInt(input);

      if (!isNaN(value)) {
        changeLifepoints(player, type === "plus" ? value : -value);
      }
    });
  });
}