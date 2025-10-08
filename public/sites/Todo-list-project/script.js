// Eingabe feld ganz oben
const input = document.getElementById("todofield");
// hinzufügen button
const addButton = document.getElementById("addTodoBtn");
// Die listen
const list = document.getElementById("todoList");
const inProgressList = document.getElementById("inProgress");
const finishedList = document.getElementById("finished");
// burger- und side-menu
const burger = document.getElementById("burger");
const sideMenu = document.getElementById("sideMenu");
// Lösch button
const clearDoneBtn = document.getElementById("clearDoneBtn");

// ========================================================================================

// Burger-Menü öffnen/schließen
burger.addEventListener("click", (e) => {
  e.stopPropagation(); // verhindert Dokumentklick
  sideMenu.classList.toggle("open");
});

// Jeder Klick IN der Sidebar: propagation stoppen
sideMenu.addEventListener("click", (e) => {
  e.stopPropagation();
});

// Klick außerhalb: Sidebar schließen
document.addEventListener("click", () => {
  if (sideMenu.classList.contains("open")) {
    sideMenu.classList.remove("open");
  }
});
// =================================== Afang von addTodo ===================================================
// =================================== Afang von addTodo ===================================================
// =================================== Afang von addTodo ===================================================
// Neues To-Do hinzufügen
function addTodo(text) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add("todo-text");
  li.appendChild(span);

  // === Button-Gruppe erstellen ===
  const buttonGroup = document.createElement("div");
  buttonGroup.classList.add("button-group");
  li.appendChild(buttonGroup);

  // === Stift-Button ===
  const editButton = document.createElement("button");
  const penIcon = document.createElement("span");
  penIcon.classList.add("mini-button", "mini-yellow");
  penIcon.innerHTML = `&#128395;`;
  editButton.appendChild(penIcon);
  editButton.classList.add("icon-button");
  editButton.addEventListener("click", () => {
    const newText = prompt("Neuer Text für dieses To-Do:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText.trim();
    }
  });

  // === Fortschritts-Button (➡️) ===
  const progressButton = document.createElement("button");
  const arrowIcon = document.createElement("span");
  arrowIcon.classList.add("mini-button", "mini-green");
  arrowIcon.innerHTML = `&#8658;`;
  progressButton.appendChild(arrowIcon);
  progressButton.classList.add("icon-button");

  progressButton.addEventListener("click", () => {
    const currentList = li.parentElement;
    if (currentList.id === "todoList") {
      document.getElementById("inProgress").appendChild(li);
      updateButtons(li, "inProgress");
    } else if (currentList.id === "inProgress") {
      document.getElementById("finished").appendChild(li);
      updateButtons(li, "finished");
    
    }

  });

  // === Löschen-Button ===
  const deleteButton = document.createElement("button");
  deleteButton.innerHTML = `<span class="mini-button mini-red">&#128465;</span>`;
  deleteButton.classList.add("icon-button");
  deleteButton.addEventListener("click", () => li.remove());

  // === Buttons ===
  buttonGroup.appendChild(editButton);
  buttonGroup.appendChild(progressButton);
  buttonGroup.appendChild(deleteButton);

  document.getElementById("todoList").appendChild(li);
}

// =========================================== End addTodo =============================================
// ===========================================&&&&&&&&&&&&&&&&&&&&& =============================================
// =========================================== Start move to trash =============================================

function addTrashIconToReward(rewardItem) {
  // Neue Klasse für Styling im Side Menu hinzufügen
  rewardItem.classList.add("reward-in-sidebar");

  // Coin-Anzeige entfernen
  const coinSpan = rewardItem.querySelector(".reward-cost");
  if (coinSpan) {
    coinSpan.remove();  
  }
  // Neues Icon-Button für Löschen
  const trashBtn = document.createElement("button");
  trashBtn.innerHTML = `<span class="mini-button mini-red">&#128465;</span>`;
  trashBtn.classList.add("trash-button");
  trashBtn.addEventListener("click", () => {
    rewardItem.remove();
  });

  // Entferne alle bisherigen Buttons (z.B. das Einlösen-Icon)
  rewardItem.querySelectorAll("button").forEach((btn) => btn.remove());

  // Füge den Lösch-Button hinzu
  rewardItem.appendChild(trashBtn);

  // Hänge das Item in das SideMenu an
  const sideMenu = document.getElementById("sideMenu");
  const list = sideMenu.querySelector("ul");
  list.appendChild(rewardItem);
}

function updateButtons(li, listId) {
  console.log("updateButtons für Liste:", listId, li);
  const buttonGroup = li.querySelector(".button-group");
  if (!buttonGroup) return;

  buttonGroup.innerHTML = ""; // Alte Buttons entfernen

  const span = li.querySelector("span.todo-text");
// ========================= alle buttons in den todos start====================================
  // === Back-Button (↩️) ===
  const backButton = document.createElement("button");
  backButton.innerHTML = `<span class="mini-button mini-purple">&#8672;</span>`;
  backButton.className = "icon-button";
  backButton.addEventListener("click", () => {
    if (listId === "inProgress") {
      document.getElementById("todoList").appendChild(li);
      updateButtons(li, "todoList");
    } else if (listId === "finished") {
      document.getElementById("inProgress").appendChild(li);
      updateButtons(li, "inProgress");
    }
  });

  // === Edit-Button ===
  const editButton = document.createElement("button");
  const penIcon = document.createElement("span");
  penIcon.classList.add("mini-button", "mini-yellow");
  penIcon.innerHTML = `&#128395;`;
  editButton.appendChild(penIcon);
  editButton.classList.add("icon-button");
  editButton.addEventListener("click", () => {
    const newText = prompt("Neuer Text für dieses To-Do:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText.trim();
    }
  });

  // === Fortschritt-Button (➡️) ===
  const progressButton = document.createElement("button");
  const arrowIcon = document.createElement("span");
  arrowIcon.classList.add("mini-button", "mini-green");
  arrowIcon.innerHTML = `&#8658;`;
  progressButton.appendChild(arrowIcon);
  progressButton.classList.add("icon-button");
  progressButton.addEventListener("click", () => {
    const currentList = li.parentElement;
    console.log(
      "Fortschritt Button gedrückt, aktuelles Listenelement:",
      currentList.id
    );
    if (currentList.id === "todoList") {
      document.getElementById("inProgress").appendChild(li);
      updateButtons(li, "inProgress");
    } else if (currentList.id === "inProgress") {
      document.getElementById("finished").appendChild(li);
      updateButtons(li, "finished");
    }
     updateProgress(); 
  });

  // === Delete-Button neben den todos ===
  const deleteButton = document.createElement("button");
  deleteButton.innerHTML = `<span class="mini-button mini-red">&#128465;</span>`;
  deleteButton.classList.add("icon-button");
  deleteButton.addEventListener("click", () => li.remove());

  // === Buttons je nach Liste ===
  if (listId === "todoList") {
    buttonGroup.appendChild(editButton);
    buttonGroup.appendChild(progressButton);
    buttonGroup.appendChild(deleteButton);
  } else if (listId === "inProgress") {
    buttonGroup.appendChild(backButton);
    buttonGroup.appendChild(progressButton);
    buttonGroup.appendChild(deleteButton);
  } else if (listId === "finished") {
    buttonGroup.appendChild(backButton);
    buttonGroup.appendChild(deleteButton);
  }
}
// ========================= alle buttons in den todos end====================================

// ========================================================================================
// Mit Enter-Taste
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter" && input.value.trim() !== "") {
    //wenn du enter drückst & die eingabe wenn sie getrimmt ist (.trim()) nicht leer ist ( ``)
    addTodo(input.value.trim()); //dann füge input value hinzu ohne die unnötigen leerzeichen
    input.value = ""; //danach mache das eingabe feld wieder leer
  }
});
// ========================================================================================
// Mit Button
addButton.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    //wenn der wert nicht leer ist
    addTodo(input.value.trim()); //füge den  input value hinzu
    input.value = ""; //danach mach das eingabe feld wieder leer
  }
});
// ========================================================================================
// Lösch button (der alle listen leert)
clearDoneBtn.addEventListener("click", () => {
  const lists = [list, inProgressList, finishedList];
  lists.forEach((ul) => {
    ul.querySelectorAll("li").forEach((li) => li.remove());
  });
});
// ========================================================================================
let progressValue = 0;
let coins = 0; // hier coins initialisieren
const progressBar = document.getElementById("todoProgress");
const progressCount = document.getElementById("progressCount");
const coinDisplay = document.getElementById("coinCount");

function updateProgress() {
  if (progressValue < 10) {
    progressValue++;
    progressBar.value = progressValue;
    progressCount.textContent = progressValue;

    if (progressValue === 10) {
      updateCoins(coins + 1); 
      progressBar.classList.add("progress-glow");
      const coinPopup = document.getElementById("coinPopup");
      coinPopup.classList.add("show");

      // Animationen zurücksetzen
      setTimeout(() => {
        progressBar.classList.remove("progress-glow");
        coinPopup.classList.remove("show");

        // Progress zurücksetzen
        progressValue = 0;
        progressBar.value = progressValue;
        progressCount.textContent = progressValue;
      }, 1500);
    }
  }
}
// ========================================================================================

// ========================================================================================

const rewardInput = document.getElementById("rewardField");
const rewardCostInput = document.getElementById("rewardCost");
const addRewardBtn = document.getElementById("addRewardBtn");
const rewardsBoard = document.getElementById("rewardsBoard");

addRewardBtn.addEventListener("click", () => {
  const rewardText = rewardInput.value.trim();
  const rewardCost = parseInt(rewardCostInput.value.trim(), 10);

  if (rewardText !== "" && !isNaN(rewardCost) && rewardCost > 0) {
    addReward(rewardText, rewardCost);
    rewardInput.value = "";
    rewardCostInput.value = "";
  }
});

// ========================================================================================
//  function um coins zu generieren wenn ich den progress balken voll habe
function getCurrentCoins() {
  return coins;
}

function updateCoins(newAmount) {
  coins = newAmount;
  document.getElementById("coinCount").textContent = coins;

  updateRedeemButtons();
}

function updateRedeemButtons() {
  const buttons = document.querySelectorAll(".redeem-button");
  buttons.forEach((btn) => {
    const rewardCostElem = btn.parentElement.querySelector(".reward-cost");
    const rewardCost = parseInt(
      rewardCostElem.textContent.replace(" Coins", ""),
      10
    );
    btn.disabled = coins < rewardCost;
  });
}
// ========================================================================================
updateCoins(coins);
function addReward(name, cost) {
  const rewardsBoard = document.getElementById("rewardsBoard");

  const rewardItem = document.createElement("div");
  rewardItem.classList.add("reward-item");

  // Reward-Name
  const rewardName = document.createElement("span");
  rewardName.textContent = name;

  // Kosten anzeigen
  const rewardCost = document.createElement("span");
  rewardCost.textContent = `${cost} Coins`;
  rewardCost.classList.add("reward-cost");

  // Einlösen-Button (Icon)
  const redeemBtn = document.createElement("button");
  redeemBtn.innerHTML = `<span class="mini-button mini-yellow"> &#127873;</span>`; 
  redeemBtn.classList.add("redeem-button");
  // ========================================================================================

  redeemBtn.addEventListener("click", () => {
    const currentCoins = getCurrentCoins();

    const rewardCostElem =
      redeemBtn.parentElement.querySelector(".reward-cost");
    const rewardCostText = rewardCostElem.textContent;
    const rewardCostNum = parseInt(rewardCostText.replace(" Coins", ""), 10);

    if (currentCoins >= rewardCostNum) {
      updateCoins(currentCoins - rewardCostNum);
      moveRewardToSideMenu(rewardItem);
      rewardItem.remove();
      addTrashIconToReward(rewardItem);
    } else {
      alert("Not enough coins!");
    }
  });

  rewardItem.appendChild(rewardName);
  rewardItem.appendChild(rewardCost);
  rewardItem.appendChild(redeemBtn);

  rewardsBoard.appendChild(rewardItem);
}
// ========================================================================================
// Mit dieser funktion wird mein rewart item in das side menu verschoben
function moveRewardToSideMenu(rewardItem) {
  const sideMenu = document.getElementById("sideMenu");
  if (!sideMenu) {
    console.warn("Side menu element nicht gefunden!");
    return;
  }
  list.appendChild(rewardItem);
}
// ========================================================================================

// sidemenu button => delete all rewards 

const deleteAllRewardsBtn = document.querySelector(".deleteAllRewards");

deleteAllRewardsBtn.addEventListener("click", () => {
  const redeemedList = document.querySelector("#sideMenu ul");
  redeemedList.innerHTML = "";
});
// ========================================================================================



