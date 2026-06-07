/* ==========================
CYBERBULLYING RESCUE - GAME ENGINE
========================== */

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const progressEl = document.getElementById("progress");

const feedbackText = document.getElementById("feedbackText");
const redFlash = document.getElementById("redFlash");

let score = 0;
let lives = 3;
let collected = 0;

let gamePaused = false;
let questionOpened = false;
let mazeAudioUnlocked = false;

// DOM Elements
const questionModal = document.getElementById("questionModal");
const gameOverModal = document.getElementById("gameOverModal");
const winModal = document.getElementById("winModal");
const answersContainer = document.getElementById("answersContainer");
// SOUND SAAT GAME DIMULAI
const successSound = document.getElementById("successSound");
// JAWABAN SALAH
const wrongSound = document.getElementById("wrongSound");
// MONSTER MENDEKAT
const monsterWarningSound = document.getElementById("monsterWarningSound");
// PLAYER TERKENA MUSUH
const hitSound = document.getElementById("hitSound");
// LEVEL UP
const levelUpSound = document.getElementById("levelUpSound");
// ITEM DIAMBIL
const collectSound = document.getElementById("collectSound");
// PORTAL TERBUKA
const portalOpenSound = document.getElementById("portalOpenSound");
// MENANG
const victorySound = document.getElementById("victorySound");
// GAME OVER
const gameOverSound = document.getElementById("gameOverSound");
// TOMBOL DIKLIK
const buttonClickSound = document.getElementById("buttonClickSound");
const inGameWin = document.getElementById("inGameWin");
// Quiz DOM (home quiz page)
const quizQuestionEl = document.getElementById('quizQuestion');
const quizAnswersEl = document.getElementById('quizAnswers');
const quizResultEl = document.getElementById('quizResult');

let quizIndex = 0;
let quizScore = 0;

let activeEscapeGame = false;
let escapeGameLoopStarted = false;
let escapeGamePaused = false;
let escapeQuestionOpened = false;
let escapeScore = 0;
let escapeLives = 5;
let escapeTime = 120;
let escapeCollected = 0;
let escapeLevel = 1;
let escapeItemCount = 10;
let escapeTimerInterval = null;
let escapeDragging = false;
let lastMonsterWarning = 0;

const escapeCanvas = document.getElementById("escapeCanvas");
const escapeCtx = escapeCanvas ? escapeCanvas.getContext("2d") : null;
const escapeScoreEl = document.getElementById("escapeScore");
const escapeLivesEl = document.getElementById("escapeLives");
const escapeTimeEl = document.getElementById("escapeTime");
const escapeLevelEl = document.getElementById("escapeLevel");
const escapeProgressEl = document.getElementById("escapeProgress");
const escapeQuestionModal = document.getElementById("escapeQuestionModal");
const escapeQuestionText = document.getElementById("escapeQuestionText");
const escapeAnswersContainer = document.getElementById("escapeAnswersContainer");
const escapeGameOverModal = document.getElementById("escapeGameOverModal");
const escapeVictoryModal = document.getElementById("escapeVictoryModal");
const escapeFinalScore = document.getElementById("escapeFinalScore");
const escapeFinalLives = document.getElementById("escapeFinalLives");
const escapeFinalTime = document.getElementById("escapeFinalTime");
const escapeFinalRank = document.getElementById("escapeFinalRank");
const escapeFeedbackText = document.getElementById("escapeFeedbackText");
const escapeRedFlash = document.getElementById("escapeRedFlash");
const escapeJoyBase = document.getElementById("escapeJoyBase");
const escapeJoyStick = document.getElementById("escapeJoyStick");

const escapePlayer = {
  x: 80,
  y: 420,
  size: 24,
  speed: 3.4,
  dx: 0,
  dy: 0,
};

const escapeMonster = {
  x: 620,
  y: 80,
  size: 50,
  speed: 1.8,
};

const escapePortal = {
  x: 620,
  y: 420,
  size: 38,
  glow: 0,
};

const escapeItems = [
  { x: 90, y: 90, done: false },
  { x: 190, y: 210, done: false },
  { x: 310, y: 80, done: false },
  { x: 420, y: 250, done: false },
  { x: 530, y: 120, done: false },
  { x: 130, y: 360, done: false },
  { x: 290, y: 450, done: false },
  { x: 460, y: 370, done: false },
  { x: 560, y: 310, done: false },
  { x: 700, y: 190, done: false },
];

const escapeQuestions = [
  {
    question: "Seorang siswa membuat akun anonim untuk mengolok-olok teman sekelasnya setiap hari. Ia beralasan tidak menyebut nama korban secara langsung.",
    answers: ["Bukan cyberbullying karena tidak menyebut nama", "Cyberbullying karena dilakukan berulang dan bertujuan menyakiti", "Bukan cyberbullying karena menggunakan akun anonim"],
    correct: 1,
  },
  {
    question: "Kamu melihat temanmu menjadi bahan ejekan di grup kelas. Kamu tidak ikut mengejek, tetapi memberi emoji tertawa 😂.",
    answers: ["Tidak termasuk cyberbullying karena hanya memberi emoji", "Tetap berkontribusi terhadap cyberbullying", "Tidak masalah karena tidak menulis komentar"],
    correct: 1,
  },
  {
    question: "Seseorang mengunggah foto temannya tanpa izin disertai caption memalukan. Setelah ditegur, ia menghapus postingan tersebut.",
    answers: ["Tetap termasuk cyberbullying", "Tidak termasuk karena sudah dihapus", "Hanya bercanda"],
    correct: 0,
  },
  {
    question: "Korban cyberbullying terlihat aktif dan sering mengunggah foto bahagia di media sosial.",
    answers: ["Berarti ia tidak mengalami dampak apa pun", "Tidak dapat disimpulkan karena korban bisa menyembunyikan perasaannya", "Berarti laporan cyberbullying berlebihan"],
    correct: 1,
  },
  {
    question: "Manakah yang paling tepat disebut cyberbullying?",
    answers: ["Mengkritik tugas teman secara sopan", "Mengoreksi kesalahan teman dengan bahasa baik", "Menyebarkan rumor negatif melalui media sosial"],
    correct: 2,
  },
  {
    question: "Seorang siswa membagikan ulang postingan yang menghina temannya karena tidak ingin dianggap berbeda oleh kelompoknya.",
    answers: ["Tetap bertanggung jawab atas penyebaran tersebut", "Tidak bertanggung jawab karena hanya membagikan ulang", "Tidak salah karena mengikuti mayoritas"],
    correct: 0,
  },
  {
    question: "Jika korban meminta pelaku berhenti tetapi pelaku terus melakukannya, faktor yang paling menunjukkan cyberbullying adalah...",
    answers: ["Popularitas pelaku", "Pengulangan tindakan yang menyakiti korban", "Jumlah pengikut media sosial"],
    correct: 1,
  },
  {
    question: "Seorang teman mengirim pesan kasar melalui DM satu kali saat marah.",
    answers: ["Otomatis cyberbullying", "Belum tentu, perlu melihat konteks dan pola perilakunya", "Tidak mungkin cyberbullying"],
    correct: 1,
  },
  {
    question: "Apa tindakan terbaik ketika menemukan akun palsu yang digunakan untuk menghina seseorang?",
    answers: ["Membalas hinaan agar pelaku jera", "Melaporkan akun dan menyimpan bukti", "Mengunggah identitas pelaku ke publik"],
    correct: 1,
  },
  {
    question: "Seorang siswa tidak pernah menghina korban secara langsung, tetapi terus mengajak orang lain untuk menjauhi korban melalui media sosial.",
    answers: ["Bukan cyberbullying karena tidak menghina langsung", "Termasuk cyberbullying karena mengucilkan korban secara digital", "Hanya masalah pertemanan biasa"],
    correct: 1,
  },
  {
    question: "Manakah pernyataan yang PALING BENAR?",
    answers: ["Cyberbullying hanya terjadi jika pelaku dan korban saling mengenal.", "Cyberbullying hanya terjadi jika korban merasa sedih.", "Cyberbullying dapat terjadi meskipun pelaku menganggapnya hanya bercanda dan korban tidak langsung menunjukkan reaksinya."],
    correct: 2,
  },
];

const escapeObstacles = [
  { x: 20, y: 0, w: 20, h: 280 },
  { x: 350, y: 120, w: 20, h: 360 },
  { x: 520, y: 0, w: 220, h: 20 },
  { x: 120, y: 240, w: 240, h: 20 },
  { x: 420, y: 320, w: 50, h: 20 },
  { x: 600, y: 170, w: 20, h: 0 },
];

function handlePageChange(tab) {
  if (tab === "escape") {
    startEscapeGame();
    applyResponsiveLayout();
  } else {
    activeEscapeGame = false;
    escapeGamePaused = true;
    if (escapeTimerInterval) {
      clearInterval(escapeTimerInterval);
    }
    if (bgmSound) {
      bgmSound.pause();
      bgmSound.currentTime = 0;
    }
    applyResponsiveLayout();
  }
}

function playEscapeSound(sound) {
  if (!sound) return;
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

function calculateEscapeRank(value) {
  if (value >= 95) return "S";
  if (value >= 80) return "A";
  if (value >= 65) return "B";
  return "C";
}

/* ==========================
PLAYER
========================== */

const player = {
  x: 50,
  y: 50,
  size: 24,
  speed: 3,
  dx: 0,
  dy: 0,
};

/* ==========================
QUESTIONS
========================== */

const questions = [
  {
    question: "Temanmu mengunggah meme yang mempermalukan seseorang. Kamu ikut membagikannya karena lucu. Apakah itu termasuk cyberbullying?",
    answers: ["Ya", "Tidak"],
    correct: 0,
  },
  {
    question: "Korban cyberbullying sering terlihat baik-baik saja di media sosial. Artinya mereka pasti tidak terdampak.",
    answers: ["Benar", "Salah"],
    correct: 1,
  },
  {
    question: "Apa tindakan paling tepat saat melihat komentar menghina di akun teman?",
    answers: ["Ikut membalas hinaan", "Diam saja", "Laporkan dan dukung korban"],
    correct: 2,
  },
  {
    question: "Apa dampak cyberbullying bagi korban?",
    answers: ["Percaya diri meningkat", "Menambah teman baru", "Stres, sedih, kehilangan kepercayaan diri"],
    correct: 2,
  },
  {
    question: "Saat menerima pesan kasar di internet, langkah yang tepat adalah...",
    answers: ["Membalas lebih kasar", "Menyimpan bukti dan melaporkan", "Menyebarkan ke grup lain"],
    correct: 1,
  },
  {
    question: "Menjaga privasi akun media sosial dapat membantu mencegah cyberbullying.",
    answers: ["Benar", "Salah"],
    correct: 0,
  },
];

/* ==========================
QUESTION POINTS
========================== */

const questionPoints = [
  { x: 100, y: 80, done: false },
  { x: 320, y: 120, done: false },
  { x: 540, y: 150, done: false },
  { x: 150, y: 350, done: false },
  { x: 420, y: 380, done: false },
  { x: 620, y: 320, done: false },
];

/* ==========================
FINISH
========================== */

const finish = {
  // relative position (percent of canvas) used when resizing for mobile landscape
  rx: 0.94,
  ry: 0.88,
  x: 660,
  y: 440,
  size: 40,
};

// initialize finish position based on current canvas size
if (canvas && finish.rx && finish.ry) {
  finish.x = Math.floor(canvas.width * finish.rx);
  finish.y = Math.floor(canvas.height * finish.ry);
}

/* ==========================
MAZE WALLS
========================== */

const walls = [
  { x: 200, y: 0, w: 20, h: 300 },
  { x: 400, y: 150, w: 20, h: 400 },
  { x: 650, y: 0, w: 20, h: 350 },
  { x: 800, y: 250, w: 20, h: 450 },
  { x: 100, y: 200, w: 250, h: 20 },
  { x: 400, y: 450, w: 250, h: 20 },
  { x: 600, y: 150, w: 250, h: 20 },
];

/* ==========================
COLLISION
========================== */

function collision(rect, wall) {
  return (
    rect.x < wall.x + wall.w &&
    rect.x + rect.size > wall.x &&
    rect.y < wall.y + wall.h &&
    rect.y + rect.size > wall.y
  );
}

/* ==========================
MOVE PLAYER
========================== */

function movePlayer() {
  if (gamePaused) return;

  let oldX = player.x;
  let oldY = player.y;

  player.x += player.dx;
  player.y += player.dy;

  for (let wall of walls) {
    if (collision(player, wall)) {
      player.x = oldX;
      player.y = oldY;
    }
  }
}

/* ==========================
DRAW WALLS
========================== */

function drawWalls() {
  ctx.fillStyle = "#666";
  walls.forEach((w) => {
    ctx.fillRect(w.x, w.y, w.w, w.h);
  });
}

/* ==========================
DRAW PLAYER
========================== */

function drawPlayer() {
  ctx.beginPath();
  ctx.fillStyle = "#FFD166";
  ctx.arc(player.x + 12, player.y + 12, 12, 0, Math.PI * 2);
  ctx.fill();
}

/* ==========================
DRAW QUESTIONS
========================== */

function drawQuestions() {
  ctx.font = "bold 32px Arial";
  ctx.shadowBlur = 10;
  ctx.shadowColor = "rgba(59, 130, 246, 0.8)";
  
  questionPoints.forEach((q, index) => {
    if (!q.done) {
      // Draw animated question mark with glow effect
      ctx.fillStyle = "#3b82f6";
      ctx.fillText("❓", q.x - 10, q.y + 5);
      
      // Add pulsing animation effect by varying size
      const pulse = Math.sin(Date.now() / 300) * 2;
      ctx.font = `bold ${32 + pulse}px Arial`;
      ctx.fillStyle = "rgba(96, 165, 250, 0.6)";
      ctx.fillText("❓", q.x - 10, q.y + 5);
      
      ctx.font = "bold 32px Arial";
    }
  });
  
  ctx.shadowBlur = 0;
}

/* ==========================
DRAW FINISH
========================== */

function drawFinish() {
  ctx.font = "35px Arial";
  ctx.fillText("🏁", finish.x, finish.y);
}

/* ==========================
SHOW FEEDBACK
========================== */

function showFeedback(text, color) {
  feedbackText.innerText = text;
  feedbackText.style.color = color;
  feedbackText.style.display = "block";

  // Trigger animation
  feedbackText.style.animation = "none";
  setTimeout(() => {
    feedbackText.style.animation = "feedbackFadeInOut 1.5s ease";
  }, 10);

  setTimeout(() => {
    feedbackText.style.display = "none";
  }, 1600);
}

/* ==========================
WRONG EFFECT
========================== */

function triggerWrongEffect() {
  redFlash.classList.add("active");
  canvas.classList.add("shake");

  setTimeout(() => {
    redFlash.classList.remove("active");
    canvas.classList.remove("shake");
  }, 500);
}

/* ==========================
CLOSE QUESTION MODAL
========================== */

function closeQuestion() {
  questionModal.classList.remove("show");
  questionOpened = false;
  gamePaused = false;
}

/* ==========================
OPEN QUESTION
========================== */

function openQuestion(index) {
  if (questionOpened) return;

  questionOpened = true;
  gamePaused = true;

  const q = questions[index];

  // Update question text
  document.getElementById("questionText").innerHTML = `<h3>${q.question}</h3>`;

  // Clear and populate answers
  answersContainer.innerHTML = "";

  q.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerText = answer;

    btn.onclick = () => {
      // Disable all buttons
      document.querySelectorAll(".answer-btn").forEach((b) => {
        b.disabled = true;
      });

      if (i === q.correct) {
        playSuccess();

        score += 10;
        scoreEl.innerText = score;

        btn.classList.add("correct");

        showFeedback("BENAR! 🎉", "#10b981");
      } else {
        playWrong();

        lives--;
        livesEl.innerText = lives;

        btn.classList.add("wrong");

        triggerWrongEffect();

        showFeedback("SALAH! 😢", "#ef4444");
        if (lives <= 0) {
          setTimeout(() => {
            questionModal.classList.remove("show");
            gameOverModal.classList.add("show");
          }, 700);
          return;
        }
      }

      questionPoints[index].done = true;
      collected++;
      progressEl.innerText = collected + "/6";

      // Close modal after delay
      setTimeout(() => {
        questionModal.classList.remove("show");
        questionOpened = false;
        gamePaused = false;
      }, 1500);
    };

    answersContainer.appendChild(btn);
  });

  // Show modal with animation
  questionModal.classList.add("show");
}

/* ==========================
CHECK QUESTIONS
========================== */

function checkQuestions() {
  if (questionOpened) return;

  questionPoints.forEach((q, i) => {
    if (q.done) return;

    let dx = player.x - q.x;
    let dy = player.y - q.y;
    let dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 30) {
      openQuestion(i);
    }
  });
}

/* ==========================
CHECK FINISH
========================== */

function checkFinish() {
  let dx = player.x - finish.x;
  let dy = player.y - finish.y;

  let dist = Math.sqrt(dx * dx + dy * dy);

  if (dist < 40 && collected === 6) {
    gamePaused = true;

    const rank = calculateRank(score);
    document.getElementById("finalScore").innerText = score;
    document.getElementById("finalRank").innerText = rank;
    // show central in-game win overlay
    showInGameWin();
    playSuccess();
    launchConfetti();
  }
}

/* ==========================
KEYBOARD INPUT
========================== */

const keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;
  updateDirection();
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
  updateDirection();
});

function updateDirection() {
  const target = activeEscapeGame ? escapePlayer : player;
  if (!target) return;

  target.dx = 0;
  target.dy = 0;

  if (keys["ArrowUp"] || keys["w"]) target.dy = -target.speed;
  if (keys["ArrowDown"] || keys["s"]) target.dy = target.speed;
  if (keys["ArrowLeft"] || keys["a"]) target.dx = -target.speed;
  if (keys["ArrowRight"] || keys["d"]) target.dx = target.speed;
}

/* ==========================
JOYSTICK CONTROL
========================== */

const joyBase = document.getElementById("joyBase");
const joyStick = document.getElementById("joyStick");

let dragging = false;

joyStick.addEventListener("pointerdown", () => {
  dragging = true;
});

window.addEventListener("pointerup", () => {
  dragging = false;
  joyStick.style.left = "35px";
  joyStick.style.top = "35px";
  if (!activeEscapeGame) {
    player.dx = 0;
    player.dy = 0;
  }
});

window.addEventListener("pointermove", (e) => {
  if (!dragging) return;

  const base = joyBase.getBoundingClientRect();
  const centerX = base.left + 60;
  const centerY = base.top + 60;

  let dx = e.clientX - centerX;
  let dy = e.clientY - centerY;

  const max = 35;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist > max) {
    dx = (dx / dist) * max;
    dy = (dy / dist) * max;
  }

  joyStick.style.left = dx + 35 + "px";
  joyStick.style.top = dy + 35 + "px";

  player.dx = (dx / max) * player.speed;
  player.dy = (dy / max) * player.speed;
});

const escapeJoyBaseEl = document.getElementById("escapeJoyBase");
const escapeJoyStickEl = document.getElementById("escapeJoyStick");

escapeJoyStickEl?.addEventListener("pointerdown", () => {
  escapeDragging = true;
});

window.addEventListener("pointerup", () => {
  if (!escapeDragging) return;
  escapeDragging = false;
  if (escapeJoyStickEl) {
    escapeJoyStickEl.style.left = "35px";
    escapeJoyStickEl.style.top = "35px";
  }

  if (activeEscapeGame) {
    escapePlayer.dx = 0;
    escapePlayer.dy = 0;
  }
});

window.addEventListener("pointermove", (e) => {
  if (!escapeDragging || !escapeJoyBaseEl || !escapeJoyStickEl) return;

  const base = escapeJoyBaseEl.getBoundingClientRect();
  const centerX = base.left + 60;
  const centerY = base.top + 60;

  let dx = e.clientX - centerX;
  let dy = e.clientY - centerY;

  const max = 35;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist > max) {
    dx = (dx / dist) * max;
    dy = (dy / dist) * max;
  }

  escapeJoyStickEl.style.left = dx + 35 + "px";
  escapeJoyStickEl.style.top = dy + 35 + "px";

  escapePlayer.dx = (dx / max) * escapePlayer.speed;
  escapePlayer.dy = (dy / max) * escapePlayer.speed;
});

function distance(ax, ay, bx, by) {
  const dx = ax - bx;
  const dy = ay - by;
  return Math.sqrt(dx * dx + dy * dy);
}

function resetEscapeGame() {
  activeEscapeGame = true;
  escapeGamePaused = false;
  escapeQuestionOpened = false;
  escapeScore = 0;
  escapeLives = 5;
  escapeTime = 120;
  escapeCollected = 0;
  escapeLevel = 1;
  escapePlayer.x = 80;
  escapePlayer.y = 420;
  escapePlayer.dx = 0;
  escapePlayer.dy = 0;
  escapeMonster.x = 620;
  escapeMonster.y = 80;
  escapeMonster.speed = 0.5;
  escapePortal.open = false;
  escapePortal.glow = 0;
  escapeItems.forEach((item) => (item.done = false));
  escapeQuestionModal?.classList.remove("show");
  escapeGameOverModal?.classList.remove("show");
  escapeVictoryModal?.classList.remove("show");
  escapeFeedbackText?.style.setProperty("display", "none");
  escapeRedFlash?.classList.remove("active");
  updateEscapeHud();
  if (escapeTimerInterval) clearInterval(escapeTimerInterval);
}

function startEscapeTimer() {
  if (escapeTimerInterval) clearInterval(escapeTimerInterval);
  escapeTimerInterval = setInterval(() => {
    if (escapeGamePaused || !activeEscapeGame) return;
    escapeTime = Math.max(0, escapeTime - 1);
    escapeTimeEl.innerText = escapeTime;
    if (escapeTime === 0) {
      triggerEscapeGameOver();
    }
  }, 1000);
}

function updateEscapeHud() {
  if (escapeScoreEl) escapeScoreEl.innerText = escapeScore;
  if (escapeLivesEl) escapeLivesEl.innerText = escapeLives;
  if (escapeTimeEl) escapeTimeEl.innerText = escapeTime;
  if (escapeLevelEl) escapeLevelEl.innerText = escapeLevel;
  if (escapeProgressEl) escapeProgressEl.innerText = `${escapeCollected}/${escapeItemCount}`;
}

function startEscapeGame() {
  resetEscapeGame();
  if (bgmSound) {
    bgmSound.volume = 0.5;
    bgmSound.play().catch(() => {});
  }
  if (!escapeGameLoopStarted && escapeCtx) {
    escapeGameLoopStarted = true;
    escapeGameLoop();
  }
  // playEscapeSound(gameStartSound);
  startEscapeTimer();
}

function drawEscapeWalls() {
  if (!escapeCtx) return;
  escapeCtx.fillStyle = "rgba(59, 130, 246, 0.22)";
  escapeObstacles.forEach((wall) => {
    escapeCtx.fillRect(wall.x, wall.y, wall.w, wall.h);
  });
}

function drawEscapeItems() {
  if (!escapeCtx) return;
  escapeItems.forEach((item, index) => {
    if (item.done) return;
    const glow = 6 + Math.sin(Date.now() / 250 + index) * 3;
    escapeCtx.shadowBlur = glow;
    escapeCtx.shadowColor = "rgba(16, 185, 129, 0.9)";
    escapeCtx.fillStyle = "#22c55e";
    escapeCtx.beginPath();
    escapeCtx.arc(item.x, item.y, 14, 0, Math.PI * 2);
    escapeCtx.fill();
    escapeCtx.shadowBlur = 0;
    escapeCtx.fillStyle = "#0f172a";
    escapeCtx.font = "bold 18px Arial";
    escapeCtx.textAlign = "center";
    escapeCtx.fillText("📘", item.x, item.y + 6);
  });
}

function drawEscapePortal() {
  if (!escapeCtx) return;
  escapePortal.glow += 0.05;
  const pulse = 0.6 + Math.abs(Math.sin(escapePortal.glow)) * 0.4;
  escapeCtx.save();
  escapeCtx.shadowBlur = 30;
  escapeCtx.shadowColor = "rgba(96, 165, 250, 0.7)";
  escapeCtx.strokeStyle = "rgba(96, 165, 250, 0.9)";
  escapeCtx.lineWidth = 8;
  escapeCtx.beginPath();
  escapeCtx.arc(escapePortal.x, escapePortal.y, escapePortal.size * pulse * 0.8, 0, Math.PI * 2);
  escapeCtx.stroke();
  escapeCtx.restore();
  escapeCtx.fillStyle = escapePortal.open ? "rgba(34, 197, 94, 0.95)" : "rgba(59, 130, 246, 0.7)";
  escapeCtx.beginPath();
  escapeCtx.arc(escapePortal.x, escapePortal.y, escapePortal.size * 0.6, 0, Math.PI * 2);
  escapeCtx.fill();
  escapeCtx.fillStyle = "#fff";
  escapeCtx.font = "bold 16px Arial";
  escapeCtx.textAlign = "center";
  escapeCtx.fillText(escapePortal.open ? "EXIT" : "LOCK", escapePortal.x, escapePortal.y + 6);
}

function drawEscapePlayer() {
  if (!escapeCtx) return;
  escapeCtx.save();
  escapeCtx.fillStyle = "#facc15";
  escapeCtx.shadowBlur = 20;
  escapeCtx.shadowColor = "rgba(250, 204, 21, 0.8)";
  escapeCtx.beginPath();
  escapeCtx.arc(escapePlayer.x + 12, escapePlayer.y + 12, 14, 0, Math.PI * 2);
  escapeCtx.fill();
  escapeCtx.restore();
}

function drawEscapeMonster() {
  if (!escapeCtx) return;
  escapeCtx.save();
  escapeCtx.fillStyle = "#ef4444";
  escapeCtx.shadowBlur = 22;
  escapeCtx.shadowColor = "rgba(239, 68, 68, 0.8)";
  escapeCtx.beginPath();
  escapeCtx.arc(escapeMonster.x + 15, escapeMonster.y + 15, escapeMonster.size, 0, Math.PI * 2);
  escapeCtx.fill();
  escapeCtx.strokeStyle = "#fff";
  escapeCtx.lineWidth = 3;
  escapeCtx.beginPath();
  escapeCtx.arc(escapeMonster.x + 15, escapeMonster.y + 8, 4, 0, Math.PI * 2);
  escapeCtx.fill();
  escapeCtx.beginPath();
  escapeCtx.arc(escapeMonster.x + 25, escapeMonster.y + 8, 4, 0, Math.PI * 2);
  escapeCtx.fill();
  escapeCtx.restore();
}

function moveEscapePlayer() {
  if (escapeGamePaused || !activeEscapeGame) return;
  const oldX = escapePlayer.x;
  const oldY = escapePlayer.y;
  escapePlayer.x += escapePlayer.dx;
  escapePlayer.y += escapePlayer.dy;
  escapePlayer.x = Math.max(0, Math.min(escapeCanvas.width - escapePlayer.size, escapePlayer.x));
  escapePlayer.y = Math.max(0, Math.min(escapeCanvas.height - escapePlayer.size, escapePlayer.y));

  for (const wall of escapeObstacles) {
    if (collision(escapePlayer, wall)) {
      escapePlayer.x = oldX;
      escapePlayer.y = oldY;
      break;
    }
  }
}

function moveEscapeMonster() {
  if (escapeGamePaused || !activeEscapeGame) return;
  const angle = Math.atan2(escapePlayer.y - escapeMonster.y, escapePlayer.x - escapeMonster.x);
  escapeMonster.x += Math.cos(angle) * escapeMonster.speed;
  escapeMonster.y += Math.sin(angle) * escapeMonster.speed;

  if (distance(escapeMonster.x, escapeMonster.y, escapePlayer.x, escapePlayer.y) < 32) {
    escapePlayerCaught();
  }
}

function escapePlayerCaught() {
  if (escapeGamePaused) return;
  escapeLives = Math.max(0, escapeLives - 1);
  escapeLivesEl.innerText = escapeLives;
  triggerEscapeWrongEffect();
  playEscapeSound(hitSound);
  if (escapeLives <= 0) {
    triggerEscapeGameOver();
  } else {
    escapePlayer.x = 80;
    escapePlayer.y = 420;
    escapeMonster.x = 620;
    escapeMonster.y = 80;
  }
}

function checkEscapeItems() {
  if (!activeEscapeGame || escapeQuestionOpened) return;
  escapeItems.forEach((item, index) => {
    if (item.done) return;
    if (distance(escapePlayer.x, escapePlayer.y, item.x, item.y) < 32) {
      openEscapeQuestion(index);
    }
  });
}

function checkEscapePortal() {
  if (!activeEscapeGame || escapeQuestionOpened) return;
  if (escapeCollected < escapeItemCount) return;
  if (!escapePortal.open) {
    escapePortal.open = true;
    playEscapeSound(portalOpenSound);
    escapeFeedbackText.innerText = "Portal terbuka! Menuju keluar...";
    escapeFeedbackText.style.display = "block";
    setTimeout(() => (escapeFeedbackText.style.display = "none"), 2200);
  }
  if (distance(escapePlayer.x, escapePlayer.y, escapePortal.x, escapePortal.y) < 40 && escapePortal.open) {
    openEscapeQuestion(escapeQuestions.length - 1);
  }
}

function openEscapeQuestion(index) {
  if (escapeQuestionOpened || !escapeQuestionText || !escapeAnswersContainer) return;
  escapeQuestionOpened = true;
  escapeGamePaused = true;
  const q = escapeQuestions[index];
  escapeQuestionText.innerHTML = `<h3>${q.question}</h3>`;
  escapeAnswersContainer.innerHTML = "";

  q.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerText = answer;
    btn.onclick = () => {
      document.querySelectorAll("#escapeAnswersContainer .answer-btn").forEach((b) => (b.disabled = true));
      if (i === q.correct) {
        playEscapeSound(successSound);
        escapeScore += 10 + escapeLevel * 2;
        escapeScoreEl.innerText = escapeScore;
        btn.classList.add("correct");
        showEscapeFeedback("BENAR! 🎉", "#10b981");
      } else {
        playEscapeSound(wrongSound);
        escapeLives = Math.max(0, escapeLives - 1);
        escapeLivesEl.innerText = escapeLives;
        escapeMonster.speed += 0.25;
        btn.classList.add("wrong");
        triggerEscapeWrongEffect();
        showEscapeFeedback("SALAH! 😢", "#ef4444");
        if (escapeLives <= 0) {
          setTimeout(() => {
            escapeQuestionModal.classList.remove("show");
            triggerEscapeGameOver();
          }, 700);
          return;
        }
      }

      if (index < escapeItemCount) {
        escapeItems[index].done = true;
        escapeCollected++;
        updateEscapeHud();
        if (escapeCollected % 4 === 0) {
          escapeLevel = Math.min(3, escapeLevel + 1);
          escapePlayer.speed += 0.3;
          playEscapeSound(levelUpSound);
          showEscapeFeedback(`LEVEL UP! ${escapeLevel}` , "#38bdf8");
        }
      }

      // Jika ini adalah soal terakhir (portal), tentukan hasil akhir permainan
      if (index === escapeQuestions.length - 1) {
        escapeQuestionModal.classList.remove("show");
        escapeQuestionOpened = false;
        escapeGamePaused = false;
        if (i === q.correct) {
          setTimeout(() => {
            showEscapeVictory();
          }, 700);
        } else {
          setTimeout(() => {
            triggerEscapeGameOver();
          }, 700);
        }
        return;
      }

      setTimeout(() => {
        escapeQuestionModal.classList.remove("show");
        escapeQuestionOpened = false;
        escapeGamePaused = false;
      }, 1200);
    };
    escapeAnswersContainer.appendChild(btn);
  });
  escapeQuestionModal.classList.add("show");
}

function closeEscapeQuestion() {
  if (!escapeQuestionModal) return;
  escapeQuestionModal.classList.remove("show");
  escapeQuestionOpened = false;
  escapeGamePaused = false;
}

function showEscapeFeedback(text, color) {
  if (!escapeFeedbackText) return;
  escapeFeedbackText.innerText = text;
  escapeFeedbackText.style.color = color;
  escapeFeedbackText.style.display = "block";
  escapeFeedbackText.style.animation = "none";
  setTimeout(() => {
    escapeFeedbackText.style.animation = "feedbackFadeInOut 1.5s ease";
  }, 10);
  setTimeout(() => {
    escapeFeedbackText.style.display = "none";
  }, 1600);
}

function triggerEscapeWrongEffect() {
  if (!escapeRedFlash || !escapeCanvas) return;
  escapeRedFlash.classList.add("active");
  escapeCanvas.classList.add("shake");
  setTimeout(() => {
    escapeRedFlash.classList.remove("active");
    escapeCanvas.classList.remove("shake");
  }, 500);
}

function triggerEscapeGameOver() {
  escapeGamePaused = true;
  activeEscapeGame = false;
  if (bgmSound) {
    bgmSound.pause();
    bgmSound.currentTime = 0;
  }
  playEscapeSound(gameOverSound);
  escapeGameOverModal?.classList.add("show");
}

function showEscapeVictory() {
  escapeGamePaused = true;
  activeEscapeGame = false;
  if (bgmSound) {
    bgmSound.pause();
  }
  playEscapeSound(victorySound);
  if (escapeFinalScore) escapeFinalScore.innerText = escapeScore;
  if (escapeFinalLives) escapeFinalLives.innerText = escapeLives;
  if (escapeFinalTime) escapeFinalTime.innerText = escapeTime;
  if (escapeFinalRank) escapeFinalRank.innerText = calculateEscapeRank(escapeScore + escapeTime + escapeLives * 5);
  escapeVictoryModal?.classList.add("show");
  launchConfetti();
}

function exitEscapeGame() {
  activeEscapeGame = false;
  escapeGamePaused = true;
  if (escapeTimerInterval) clearInterval(escapeTimerInterval);
  if (bgmSound) {
    bgmSound.pause();
    bgmSound.currentTime = 0;
  }
  openTab("home");
}

function restartEscapeGame() {
  resetEscapeGame();
  startEscapeGame();
}

function drawEscapeScene() {
  if (!escapeCtx) return;
  escapeCtx.clearRect(0, 0, escapeCanvas.width, escapeCanvas.height);
  escapeCtx.fillStyle = "#020617";
  escapeCtx.fillRect(0, 0, escapeCanvas.width, escapeCanvas.height);
  escapeCtx.strokeStyle = "rgba(59, 130, 246, 0.14)";
  escapeCtx.lineWidth = 1;
  for (let x = 0; x < escapeCanvas.width; x += 40) {
    escapeCtx.beginPath();
    escapeCtx.moveTo(x, 0);
    escapeCtx.lineTo(x, escapeCanvas.height);
    escapeCtx.stroke();
  }
  for (let y = 0; y < escapeCanvas.height; y += 40) {
    escapeCtx.beginPath();
    escapeCtx.moveTo(0, y);
    escapeCtx.lineTo(escapeCanvas.width, y);
    escapeCtx.stroke();
  }
  drawEscapeWalls();
  drawEscapeItems();
  drawEscapePortal();
  drawEscapePlayer();
  drawEscapeMonster();
}

function escapeGameLoop() {
  if (!activeEscapeGame) {
    requestAnimationFrame(escapeGameLoop);
    return;
  }
  drawEscapeScene();
  moveEscapePlayer();
  moveEscapeMonster();
  checkEscapeItems();
  checkEscapePortal();
  updateEscapeHud();
  requestAnimationFrame(escapeGameLoop);
}

/* ==========================
GAME LOOP
========================== */

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  movePlayer();
  drawWalls();
  drawQuestions();
  drawFinish();
  drawPlayer();

  checkQuestions();
  checkFinish();

  requestAnimationFrame(gameLoop);
}

function ensureMazeAudioUnlocked() {
  if (mazeAudioUnlocked) return;

  mazeAudioUnlocked = true;

  if (successSound) {
    successSound.volume = 0;
    successSound.play().then(() => {
      successSound.pause();
      successSound.currentTime = 0;
      successSound.volume = 1;
    }).catch(() => {});
  }

  if (wrongSound) {
    wrongSound.volume = 0;
    wrongSound.play().then(() => {
      wrongSound.pause();
      wrongSound.currentTime = 0;
      wrongSound.volume = 1;
    }).catch(() => {});
  }
}

gameLoop();
// apply responsive adjustments once on load
applyResponsiveLayout();
function launchConfetti() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");

    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";

    confetti.style.background = `hsl(${Math.random() * 360},100%,50%)`;

    confetti.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}

function playSuccess() {
  ensureMazeAudioUnlocked();

  if (!successSound) return;

  successSound.currentTime = 0;

  successSound.play().catch((err) => {
    console.log(err);
  });
}

function playWrong() {
  ensureMazeAudioUnlocked();

  if (!wrongSound) return;

  wrongSound.currentTime = 0;

  wrongSound.play().catch((err) => {
    console.log(err);
  });
}

function calculateRank(scoreValue) {
  if (scoreValue >= 60) return "S";
  if (scoreValue >= 50) return "A";
  if (scoreValue >= 40) return "B";
  return "C";
}

function resetMaze() {
  score = 0;
  lives = 3;
  collected = 0;
  scoreEl.innerText = score;
  livesEl.innerText = lives;
  progressEl.innerText = collected + "/6";
  questionPoints.forEach((point) => (point.done = false));
  player.x = 50;
  player.y = 50;
  player.dx = 0;
  player.dy = 0;
  gamePaused = false;
  questionOpened = false;
  questionModal.classList.remove("show");
  gameOverModal.classList.remove("show");
  winModal.classList.remove("show");
  canvas.classList.remove("glow");
  feedbackText.style.display = "none";
}

function restartGame() {
  resetMaze();
}

function exitGame() {
  resetMaze();
  openTab("home");
}

/* ==========================
IN-GAME WIN OVERLAY
========================== */
function showInGameWin() {
  if (!inGameWin) return;
  // set score in overlay
  const el = document.getElementById('inWinScore');
  if (el) el.innerText = score;

  inGameWin.classList.add('show');
  // also show modal for accessibility (optional)
  // winModal.classList.add('show');
}

function hideInGameWin() {
  if (!inGameWin) return;
  inGameWin.classList.remove('show');
}

/* ==========================
SIMPLE QUIZ (HOME)
========================== */
function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  if (quizResultEl) quizResultEl.style.display = 'none';
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (!quizQuestionEl || !quizAnswersEl) return;
  const q = questions[quizIndex];
  quizQuestionEl.innerText = q.question;
  quizAnswersEl.innerHTML = '';

  q.answers.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.innerText = ans;
    btn.onclick = () => selectQuizAnswer(i);
    quizAnswersEl.appendChild(btn);
  });
}

function selectQuizAnswer(i) {
  const q = questions[quizIndex];
  // disable buttons
  document.querySelectorAll('#quizAnswers .answer-btn').forEach(b => b.disabled = true);

  if (i === q.correct) {
    quizScore++;
    playSuccess();
    showFeedback('BENAR! 🎉', '#10b981');
  } else {
    playWrong();
    showFeedback('SALAH! 😢', '#ef4444');
  }

  setTimeout(() => {
    quizIndex++;
    if (quizIndex < questions.length) {
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  }, 900);
}

function finishQuiz() {
  if (!quizResultEl) return;
  quizResultEl.style.display = 'block';
  quizResultEl.innerHTML = `\n    <h3>🎯 Hasil Quiz</h3>\n    <p>Skor: <strong>${quizScore}</strong> / ${questions.length}</p>\n    <div style="margin-top:12px">\n      <button class="restartBtn" onclick="startQuiz()">🔄 Ulangi</button>\n      <button class="exitBtn" onclick="openTab('home')">🏠 Kembali</button>\n    </div>`;
}

/* ==========================
RESPONSIVE LAYOUT (MOBILE LANDSCAPE)
========================== */
function isMobileDevice() {
  return /Mobi|Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1;
}

function applyResponsiveLayout() {
  try {
    const isMobile = isMobileDevice();
    const landscape = window.innerWidth > window.innerHeight;

    // Only apply special scaling for mobile devices in landscape orientation
    if (isMobile && landscape) {
      // Resize main maze canvas to fit landscape mobile better
      const newWidth = Math.floor(window.innerWidth * 0.96);
      const newHeight = Math.floor(window.innerHeight * 0.64);
      canvas.width = Math.min(900, Math.max(480, newWidth));
      canvas.height = Math.min(700, Math.max(360, newHeight));

      // Resize escape canvas similarly
      if (escapeCanvas) {
        const eNewWidth = Math.floor(window.innerWidth * 0.96);
        const eNewHeight = Math.floor(window.innerHeight * 0.78);
        escapeCanvas.width = Math.min(900, Math.max(480, eNewWidth));
        escapeCanvas.height = Math.min(900, Math.max(420, eNewHeight));
      }

      // Recalculate finish position relative to canvas
      if (finish && finish.rx && finish.ry) {
        finish.x = Math.floor(canvas.width * finish.rx);
        finish.y = Math.floor(canvas.height * finish.ry);
      }

      // Reposition escape entities to safe relative positions
      if (escapePlayer) {
        escapePlayer.x = Math.floor(escapeCanvas.width * 0.11);
        escapePlayer.y = Math.floor(escapeCanvas.height * 0.70);
      }
      if (escapeMonster) {
        escapeMonster.x = Math.floor(escapeCanvas.width * 0.88);
        escapeMonster.y = Math.floor(escapeCanvas.height * 0.12);
      }
      if (escapePortal) {
        escapePortal.x = Math.floor(escapeCanvas.width * 0.88);
        escapePortal.y = Math.floor(escapeCanvas.height * 0.70);
      }

      // Adjust joystick sizes for mobile
      const jb = document.getElementById('joyBase');
      const js = document.getElementById('joyStick');
      if (jb && js) {
        jb.style.width = '110px';
        jb.style.height = '110px';
        js.style.width = '50px';
        js.style.height = '50px';
      }

      const ejb = document.getElementById('escapeJoyBase');
      const ejs = document.getElementById('escapeJoyStick');
      if (ejb && ejs) {
        ejb.style.width = '110px';
        ejb.style.height = '110px';
        ejs.style.width = '50px';
        ejs.style.height = '50px';
      }
    } else {
      // Restore default sizes when not mobile-landscape
      if (canvas) {
        canvas.width = 700;
        canvas.height = 500;
      }
      if (escapeCanvas) {
        escapeCanvas.width = 700;
        escapeCanvas.height = 600;
      }
      if (finish && finish.rx && finish.ry) {
        finish.x = Math.floor(canvas.width * finish.rx);
        finish.y = Math.floor(canvas.height * finish.ry);
      }

      // restore joystick sizes
      const jb = document.getElementById('joyBase');
      const js = document.getElementById('joyStick');
      if (jb && js) {
        jb.style.width = '';
        jb.style.height = '';
        js.style.width = '';
        js.style.height = '';
      }
      const ejb = document.getElementById('escapeJoyBase');
      const ejs = document.getElementById('escapeJoyStick');
      if (ejb && ejs) {
        ejb.style.width = '';
        ejb.style.height = '';
        ejs.style.width = '';
        ejs.style.height = '';
      }
    }
  } catch (err) {
    console.warn('Responsive layout error:', err);
  }
}

window.addEventListener('resize', applyResponsiveLayout);
window.addEventListener('orientationchange', applyResponsiveLayout);