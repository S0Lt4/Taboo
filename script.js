// Taboo Game Logic in Azerbaijani
// Managed by Antigravity AI

// --- Audio Synthesizer Engine ---
let audioCtx = null;
let soundMuted = false;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSound(type) {
  if (soundMuted) return;
  initAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  
  switch(type) {
    case 'correct':
      // High-pitched cheerful double tone (C5 -> E5)
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now); // C5
      osc1.frequency.setValueAtTime(659.25, now + 0.08); // E5
      
      gain1.gain.setValueAtTime(0.15, now);
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      
      osc1.start(now);
      osc1.stop(now + 0.25);
      break;
      
    case 'wrong':
      // Low buzzy saw-tooth sound for error
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(130, now); // C3
      osc2.frequency.linearRampToValueAtTime(80, now + 0.35); // Slide down
      
      gain2.gain.setValueAtTime(0.2, now);
      gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      
      osc2.start(now);
      osc2.stop(now + 0.35);
      break;
      
    case 'pass':
      // Neutral short blip
      const osc3 = audioCtx.createOscillator();
      const gain3 = audioCtx.createGain();
      osc3.connect(gain3);
      gain3.connect(audioCtx.destination);
      
      osc3.type = 'triangle';
      osc3.frequency.setValueAtTime(392.00, now); // G4
      
      gain3.gain.setValueAtTime(0.15, now);
      gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      
      osc3.start(now);
      osc3.stop(now + 0.1);
      break;
      
    case 'tick':
      // Subtle woodblock click
      const osc4 = audioCtx.createOscillator();
      const gain4 = audioCtx.createGain();
      osc4.connect(gain4);
      gain4.connect(audioCtx.destination);
      
      osc4.type = 'sine';
      osc4.frequency.setValueAtTime(700, now);
      
      gain4.gain.setValueAtTime(0.08, now);
      gain4.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      
      osc4.start(now);
      osc4.stop(now + 0.04);
      break;
      
    case 'timeup':
      // Repeated warning alarm
      for (let i = 0; i < 3; i++) {
        const timeOffset = i * 0.18;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(330, now + timeOffset); // E4
        osc.frequency.setValueAtTime(440, now + timeOffset + 0.08); // A4
        
        gain.gain.setValueAtTime(0.12, now + timeOffset);
        gain.gain.exponentialRampToValueAtTime(0.01, now + timeOffset + 0.15);
        
        osc.start(now + timeOffset);
        osc.stop(now + timeOffset + 0.16);
      }
      break;
      
    case 'gameover':
      // Short victory fanfare
      const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      notes.forEach((freq, index) => {
        const toneStart = now + index * 0.12;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, toneStart);
        
        gain.gain.setValueAtTime(0.15, toneStart);
        gain.gain.exponentialRampToValueAtTime(0.01, toneStart + 0.3);
        
        osc.start(toneStart);
        osc.stop(toneStart + 0.3);
      });
      break;
  }
}

function toggleMute() {
  soundMuted = !soundMuted;
  const muteBtns = document.querySelectorAll('.mute-btn');
  muteBtns.forEach(btn => {
    btn.textContent = soundMuted ? "🔇" : "🔊";
  });
}


// --- Game State Variables ---
let gameSettings = {
  timeLimit: 60,
  scoreToWin: 15,
  passLimit: 3, // -1 means unlimited
  selectedCategories: ["all"],
  penaltyTaboo: true,
  penaltyPass: false
};

let gameSession = {
  teams: [
    { name: "Göy Komanda", score: 0 },
    { name: "Qırmızı Komanda", score: 0 }
  ],
  activeTeamIndex: 0,
  currentTime: 0,
  timerInterval: null,
  isPaused: false,
  deck: [],
  usedCards: new Set(),
  activeCardIndex: 0,
  
  // Statistics of the current round
  roundStats: {
    correct: 0,
    wrong: 0,
    pass: 0,
    log: [] // Array of { word, result }
  },
  passesRemaining: 3
};

// Category mapping helper
const categoryEmojis = {
  all: "🌟",
  azerbaijan: "🇦🇿",
  daily: "🏠",
  tech: "💻",
  sports: "⚽",
  nature: "🦁"
};


// --- DOM Initializations ---
document.addEventListener("DOMContentLoaded", () => {
  // Populate categories UI
  const categoriesContainer = document.getElementById("categories-container");
  
  Object.keys(categoryNames).forEach(catKey => {
    const isSelected = gameSettings.selectedCategories.includes(catKey);
    const chip = document.createElement("div");
    chip.className = `category-chip ${isSelected ? 'selected' : ''}`;
    chip.dataset.category = catKey;
    chip.onclick = () => selectCategory(catKey);
    
    chip.innerHTML = `
      <div class="category-check"></div>
      <div class="category-emoji">${categoryEmojis[catKey]}</div>
      <div class="category-title">${categoryNames[catKey]}</div>
    `;
    
    categoriesContainer.appendChild(chip);
  });
  
  updateSettingsUI();
});

// Category Selection logic
function selectCategory(catKey) {
  initAudio(); // Initialize audio context on player tap
  
  let selected = [...gameSettings.selectedCategories];
  
  if (catKey === "all") {
    selected = ["all"];
  } else {
    // Unselect 'all' if another category is selected
    if (selected.includes("all")) {
      selected = selected.filter(c => c !== "all");
    }
    
    if (selected.includes(catKey)) {
      // Remove it
      selected = selected.filter(c => c !== catKey);
    } else {
      // Add it
      selected.push(catKey);
    }
    
    // If nothing selected, fall back to 'all'
    if (selected.length === 0) {
      selected = ["all"];
    }
  }
  
  gameSettings.selectedCategories = selected;
  
  // Update Chips UI
  const chips = document.querySelectorAll(".category-chip");
  chips.forEach(chip => {
    const k = chip.dataset.category;
    if (selected.includes(k)) {
      chip.classList.add("selected");
    } else {
      chip.classList.remove("selected");
    }
  });
}

// Adjust Time Stepper
function adjustTime(value) {
  initAudio();
  let time = gameSettings.timeLimit + value;
  if (time < 10) time = 10;
  if (time > 300) time = 300;
  gameSettings.timeLimit = time;
  
  // Clear preset active classes unless it matches
  document.querySelectorAll(".preset-btn").forEach(btn => btn.classList.remove("active"));
  
  updateSettingsUI();
}

function setTimePreset(value) {
  initAudio();
  gameSettings.timeLimit = value;
  
  document.querySelectorAll(".preset-btn").forEach(btn => btn.classList.remove("active"));
  
  // highlight preset
  const presets = [45, 60, 90, 120];
  if (presets.includes(value)) {
    const activePreset = Array.from(document.querySelectorAll(".preset-btn")).find(btn => btn.textContent.toLowerCase() === value + "s");
    if (activePreset) activePreset.classList.add("active");
  }
  
  updateSettingsUI();
}

// Adjust Score Stepper
function adjustScore(value) {
  initAudio();
  let score = gameSettings.scoreToWin + value;
  if (score < 5) score = 5;
  if (score > 100) score = 100;
  gameSettings.scoreToWin = score;
  updateSettingsUI();
}

// Adjust Passes Stepper
function adjustPasses(value) {
  initAudio();
  let passes = gameSettings.passLimit + value;
  if (passes < 0) passes = 0;
  if (passes > 10) {
    passes = 999; // Unlimited passes represented by large number
  } else if (passes === 998) {
    passes = 10;
  }
  gameSettings.passLimit = passes;
  updateSettingsUI();
}

function updateSettingsUI() {
  document.getElementById("val-time").textContent = `${gameSettings.timeLimit} saniyə`;
  document.getElementById("display-time").textContent = `${gameSettings.timeLimit}s`;
  
  document.getElementById("val-score").textContent = `${gameSettings.scoreToWin} xal`;
  document.getElementById("display-score").textContent = gameSettings.scoreToWin;
  
  const displayPassVal = gameSettings.passLimit > 99 ? "Limitsiz" : gameSettings.passLimit;
  document.getElementById("val-passes").textContent = gameSettings.passLimit > 99 ? "Limitsiz pas" : `${gameSettings.passLimit} pas`;
  document.getElementById("display-passes").textContent = displayPassVal;
}


// --- Screen Navigation ---
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}


// --- Game Core Lifecycle ---
function startGame() {
  initAudio();
  
  // Set Team names
  const team1Val = document.getElementById("input-team-1").value.trim();
  const team2Val = document.getElementById("input-team-2").value.trim();
  
  gameSession.teams[0].name = team1Val || "Göy Komanda";
  gameSession.teams[0].score = 0;
  
  gameSession.teams[1].name = team2Val || "Qırmızı Komanda";
  gameSession.teams[1].score = 0;
  
  gameSession.activeTeamIndex = 0;
  gameSession.usedCards.clear();
  
  // Build Deck from options categories
  buildDeck();
  
  if (gameSession.deck.length === 0) {
    alert("Daxil etdiyiniz kateqoriyada tapu sözü tapılmadı. Zəhmət olmasa kateqoriyanı dəyişin.");
    return;
  }
  
  // Read extra rules toggles
  gameSettings.penaltyTaboo = document.getElementById("switch-penalty-taboo").checked;
  gameSettings.penaltyPass = document.getElementById("switch-penalty-pass").checked;
  
  // Reset audio elements and visual layout
  setupReadyScreen();
}

function buildDeck() {
  const cats = gameSettings.selectedCategories;
  
  if (cats.includes("all")) {
    gameSession.deck = [...tabooWords];
  } else {
    gameSession.deck = tabooWords.filter(card => cats.includes(card.category));
  }
  
  // Shuffle cards originally
  shuffleArray(gameSession.deck);
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Ready Phase before starting timer
function setupReadyScreen() {
  const activeTeam = gameSession.teams[gameSession.activeTeamIndex];
  
  // Set names in standard Ready UI
  const nameBadge = document.getElementById("ready-team-name");
  nameBadge.textContent = activeTeam.name;
  
  // Apply colors dynamically to team badge
  if (gameSession.activeTeamIndex === 0) {
    nameBadge.style.background = "linear-gradient(135deg, #6c5ce7, #341f97)";
  } else {
    nameBadge.style.background = "linear-gradient(135deg, #e84393, #b33939)";
  }
  
  // Populate Quick Standings
  document.getElementById("standings-team1-name").textContent = gameSession.teams[0].name;
  document.getElementById("standings-team1-score").textContent = `${gameSession.teams[0].score} xal`;
  document.getElementById("standings-team2-name").textContent = gameSession.teams[1].name;
  document.getElementById("standings-team2-score").textContent = `${gameSession.teams[1].score} xal`;
  
  showScreen("screen-ready");
}

// Active Play Round Initialization
function startRound() {
  // Clear any previous metrics
  gameSession.roundStats.correct = 0;
  gameSession.roundStats.wrong = 0;
  gameSession.roundStats.pass = 0;
  gameSession.roundStats.log = [];
  
  gameSession.passesRemaining = gameSettings.passLimit;
  gameSession.currentTime = gameSettings.timeLimit;
  gameSession.isPaused = false;
  
  updateHUD();
  drawNextCard();
  
  // Setup timer intervals
  updateTimerVisual(true);
  
  clearInterval(gameSession.timerInterval);
  gameSession.timerInterval = setInterval(tickTimer, 1000);
  
  showScreen("screen-game");
}

// Draw a non-repeated Taboo Card
function drawNextCard() {
  if (gameSession.deck.length === 0) {
    // Re-initialize and shuffle deck if we run out of words
    buildDeck();
  }
  
  // Safe limit check to prevent loop freeze
  let selectedCard = null;
  let attempts = 0;
  
  // Find a word not yet used
  while (attempts < gameSession.deck.length) {
    const card = gameSession.deck[gameSession.activeCardIndex];
    gameSession.activeCardIndex = (gameSession.activeCardIndex + 1) % gameSession.deck.length;
    
    if (!gameSession.usedCards.has(card.target)) {
      selectedCard = card;
      break;
    }
    attempts++;
  }
  
  // If all cards have been used, clear the list and reset
  if (!selectedCard) {
    gameSession.usedCards.clear();
    selectedCard = gameSession.deck[0];
    gameSession.activeCardIndex = 1;
  }
  
  gameSession.currentCard = selectedCard;
  gameSession.usedCards.add(selectedCard.target);
  
  // Update HTML Card View!
  const cardEl = document.getElementById("active-card");
  
  // Clear previous animations if any
  cardEl.className = "game-card";
  
  document.getElementById("target-word").textContent = selectedCard.target;
  
  const tabooList = document.querySelector(".taboo-word-list");
  tabooList.innerHTML = "";
  
  selectedCard.taboo.forEach(word => {
    const li = document.createElement("li");
    li.className = "taboo-word";
    li.textContent = word;
    tabooList.appendChild(li);
  });
  
  // Update Word index tracker
  const totalPlayedInRound = gameSession.roundStats.correct + gameSession.roundStats.wrong + gameSession.roundStats.pass + 1;
  document.getElementById("elapsed-card-count").textContent = `Söz: ${totalPlayedInRound}`;
}


// --- Game Play Actions ---
function handleCorrect() {
  if (gameSession.isPaused) return;
  playSound('correct');
  
  // Modify Score on state
  gameSession.teams[gameSession.activeTeamIndex].score += 1;
  
  // Statistics
  gameSession.roundStats.correct++;
  gameSession.roundStats.log.push({
    word: gameSession.currentCard.target,
    result: "correct"
  });
  
  // Play Swipe Animation on card
  animateCardSwipe("swipe-right");
  
  // Check instant victory threshold
  if (checkVictoryCondition()) {
    endRound();
    return;
  }
  
  setTimeout(() => {
    updateHUD();
    drawNextCard();
  }, 250);
}

function handleWrong() {
  if (gameSession.isPaused) return;
  playSound('wrong');
  
  // Modify Score on State (only if penalty enabled)
  if (gameSettings.penaltyTaboo) {
    gameSession.teams[gameSession.activeTeamIndex].score -= 1;
  }
  
  // Statistics
  gameSession.roundStats.wrong++;
  gameSession.roundStats.log.push({
    word: gameSession.currentCard.target,
    result: "wrong"
  });
  
  // Play Swivel/Shake Animation on card
  animateCardSwipe("shake");
  
  setTimeout(() => {
    updateHUD();
    drawNextCard();
  }, 350);
}

function handlePass() {
  if (gameSession.isPaused) return;
  
  // check pass limits
  if (gameSettings.passLimit !== 999 && gameSession.passesRemaining <= 0) {
    // No passes left, shake card but do nothing
    animateCardSwipe("shake");
    playSound('wrong');
    return;
  }
  
  playSound('pass');
  
  if (gameSettings.passLimit !== 999) {
    gameSession.passesRemaining--;
  }
  
  // Check penalty deduction
  if (gameSettings.penaltyPass) {
    gameSession.teams[gameSession.activeTeamIndex].score -= 1;
  }
  
  // Statistics
  gameSession.roundStats.pass++;
  gameSession.roundStats.log.push({
    word: gameSession.currentCard.target,
    result: "pass"
  });
  
  // Play Swipe Left Animation
  animateCardSwipe("swipe-left");
  
  setTimeout(() => {
    updateHUD();
    drawNextCard();
  }, 250);
}

function animateCardSwipe(className) {
  const card = document.getElementById("active-card");
  card.classList.remove("swipe-right", "swipe-left", "shake");
  void card.offsetWidth; // Trigger reflow to restart css animation
  card.classList.add(className);
}

function updateHUD() {
  const activeTeam = gameSession.teams[gameSession.activeTeamIndex];
  
  // Team name HUD header
  const teamEl = document.getElementById("game-active-team");
  teamEl.textContent = activeTeam.name;
  
  // Team score HUD
  document.getElementById("game-current-team-score").textContent = `${activeTeam.score} xal`;
  
  // Colors dynamically adjustments
  if (gameSession.activeTeamIndex === 0) {
    teamEl.style.color = "#a29bfe";
  } else {
    teamEl.style.color = "#e84393";
  }
  
  // Passes count Badge
  const passBadge = document.getElementById("hud-passes-left");
  if (gameSettings.passLimit === 999) {
    passBadge.textContent = "∞ pas";
  } else {
    passBadge.textContent = `${gameSession.passesRemaining} pas`;
    
    // Grey custom alert when 0
    if (gameSession.passesRemaining === 0) {
      passBadge.style.background = "rgba(255,255,255,0.05)";
      passBadge.style.color = "var(--text-muted)";
    } else {
      passBadge.style.background = "rgba(255, 255, 255, 0.25)";
      passBadge.style.color = "var(--text-main)";
    }
  }
}


// --- Timer Loop Actions ---
function tickTimer() {
  if (gameSession.isPaused) return;
  
  gameSession.currentTime--;
  updateTimerVisual(false);
  
  // Tick-tock audio during last 5 seconds
  if (gameSession.currentTime <= 5 && gameSession.currentTime > 0) {
    playSound('tick');
  }
  
  if (gameSession.currentTime <= 0) {
    playSound('timeup');
    endRound();
  }
}

function updateTimerVisual(reset) {
  const display = document.getElementById("timer-display");
  display.textContent = gameSession.currentTime;
  
  const bar = document.getElementById("timer-bar");
  const circumference = 2 * Math.PI * 35; // ~219.9
  
  const percent = gameSession.currentTime / gameSettings.timeLimit;
  const offset = circumference * (1 - percent);
  
  bar.style.strokeDashoffset = offset;
  
  // Sound warning visual color switch
  if (gameSession.currentTime <= 5) {
    bar.style.stroke = "var(--danger)";
    display.style.color = "var(--danger)";
  } else if (gameSession.currentTime <= 15) {
    bar.style.stroke = "var(--warning)";
    display.style.color = "var(--warning)";
  } else {
    bar.style.stroke = "var(--primary)";
    display.style.color = "var(--text-main)";
  }
}

// Pause Management
function togglePause() {
  initAudio();
  gameSession.isPaused = !gameSession.isPaused;
  
  const pauseOverlay = document.getElementById("pause-overlay");
  if (gameSession.isPaused) {
    pauseOverlay.classList.add("active");
  } else {
    pauseOverlay.classList.remove("active");
  }
}

function confirmQuit() {
  if (confirm("Oyundan çıxıb əsas menyuya qayıtmaq istəyirsiniz?")) {
    clearInterval(gameSession.timerInterval);
    backToHome();
  } else {
    togglePause();
  }
}


// --- Victory & Endings Logic ---
function checkVictoryCondition() {
  const activeTeam = gameSession.teams[gameSession.activeTeamIndex];
  return activeTeam.score >= gameSettings.scoreToWin;
}

function endRound() {
  clearInterval(gameSession.timerInterval);
  
  // Show Review stats in Azerbaijani
  document.getElementById("review-subtitle").textContent = `${gameSession.teams[gameSession.activeTeamIndex].name} - Bu raund gedişi`;
  document.getElementById("review-stat-correct").textContent = gameSession.roundStats.correct;
  document.getElementById("review-stat-wrong").textContent = gameSession.roundStats.wrong;
  document.getElementById("review-stat-pass").textContent = gameSession.roundStats.pass;
  
  // Details Log List
  const logList = document.getElementById("review-log-list");
  logList.innerHTML = "";
  
  if (gameSession.roundStats.log.length === 0) {
    const placeholder = document.createElement("div");
    placeholder.style.textAlign = "center";
    placeholder.style.color = "var(--text-muted)";
    placeholder.style.padding = "20px";
    placeholder.textContent = "Heç bir söz cavablandırılmadı.";
    logList.appendChild(placeholder);
  } else {
    gameSession.roundStats.log.forEach(item => {
      const row = document.createElement("div");
      
      let resText = "Düzgün";
      let resClass = "correct";
      
      if (item.result === "wrong") {
        resText = "Tabu";
        resClass = "wrong";
      } else if (item.result === "pass") {
        resText = "Pas";
        resClass = "pass";
      }
      
      row.className = `log-item ${resClass}`;
      row.innerHTML = `
        <span class="log-word">${item.word}</span>
        <span class="log-badge ${resClass}">${resText}</span>
      `;
      logList.appendChild(row);
    });
  }
  
  // Check if we have an overall winner
  if (checkVictoryCondition()) {
    setTimeout(showWinnerScreen, 500);
  } else {
    showScreen("screen-review");
  }
}

function showWinnerScreen() {
  playSound('gameover');
  
  const winnerIndex = gameSession.teams[0].score >= gameSettings.scoreToWin ? 0 : 1;
  const loserIndex = winnerIndex === 0 ? 1 : 0;
  
  const winner = gameSession.teams[winnerIndex];
  const loser = gameSession.teams[loserIndex];
  
  document.getElementById("gameover-winner-name").textContent = `${winner.name}! 🏆`;
  
  // Fill finals tables
  const rowWinner = document.getElementById("row-winner-final");
  rowWinner.innerHTML = `
    <span class="team-card-label">🥇 ${winner.name}</span>
    <span class="team-card-score">${winner.score} xal</span>
  `;
  
  const rowLoser = document.getElementById("row-loser-final");
  rowLoser.innerHTML = `
    <span class="team-card-label">🥈 ${loser.name}</span>
    <span class="team-card-score">${loser.score} xal</span>
  `;
  
  showScreen("screen-gameover");
}

// Proceed past review screen to the next ready
function nextRoundReady() {
  initAudio();
  
  // Switch turns
  gameSession.activeTeamIndex = gameSession.activeTeamIndex === 0 ? 1 : 0;
  setupReadyScreen();
}

function restartGame() {
  initAudio();
  gameSession.teams[0].score = 0;
  gameSession.teams[1].score = 0;
  gameSession.activeTeamIndex = 0;
  gameSession.usedCards.clear();
  setupReadyScreen();
}

function backToHome() {
  initAudio();
  showScreen("screen-home");
}
