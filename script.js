let currentUser = null;
let leaderboard = JSON.parse(localStorage.getItem("leaderboard") || "{}");

function login() {
  const username = document.getElementById("username").value;
  if (username) {
    currentUser = username;
    alert("Connecté en tant que " + username);
    updateLeaderboard();
  }
}

function loadGame(name) {
  const script = document.getElementById("gameScript");
  script.src = "games/" + name + ".js";
}

function saveScore(game, score) {
  if (!currentUser) return alert("Connecte-toi d'abord !");
  if (!leaderboard[game]) leaderboard[game] = {};
  leaderboard[game][currentUser] = Math.max(score, leaderboard[game][currentUser] || 0);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  updateLeaderboard();
}

function updateLeaderboard() {
  let text = "";
  for (let game in leaderboard) {
    text += game.toUpperCase() + "\n";
    let scores = Object.entries(leaderboard[game]).sort((a,b) => b[1]-a[1]);
    scores.forEach(([user,score]) => { text += " " + user + ": " + score + "\n"; });
    text += "\n";
  }
  document.getElementById("leaderboard").textContent = text;
}
updateLeaderboard();