const words = [
  {
    word: "geplak",
    image: "geplak.jpg",
    description:
      "Geplak adalah makanan manis khas Yogyakarta yang warnanya cerah-cerah. Artinya, hidup itu bisa bahagia walaupun sederhana. Geplak dibuat dengan cara ditepuk-tepuk sampai padat. Itu artinya, kita harus kuat dan semangat dalam menghadapi kehidupan. Warna Geplak yang beragam menunjukkan bahwa kita harus rukun dan bisa berteman dengan siapa saja, meskipun berbeda.Rasa Geplak yang manis mengajarkan kita untuk selalu berpikir positif dan membawa kebaikan untuk orang lain."
  },
  {
    word: "kipo",
    image: "kipo.jpg",
    description:
      "Kipo adalah makanan kecil dari Kotagede, Yogyakarta. Bentuknya kecil, warnanya hijau, dan isinya kelapa manis. Makanan ini menunjukkan bahwa hal kecil bisa membawa kebahagiaan. Walau sederhana, Kipo punya rasa yang khas dan banyak disukai orang. Nama Kipo berasal dari kata Iki opo? yang artinya “Ini apa?”, karena banyak orang penasaran saat pertama kali melihatnya."
  },
  {
    word: "lupisketan",
    image: "lupis_ketan.jpg",
    description:
      "Lupis Ketan adalah makanan tradisional dari beras ketan yang dibungkus daun pisang. Setelah direbus, Lupis disajikan dengan kelapa parut dan gula merah cair. Rasanya manis dan enak. Lupis punya arti yang dalam. Karena ketannya lengket, itu mengajarkan kita agar rukun dan saling menyayangi seperti keluarga. Daun pisangnya menunjukkan kita harus hidup sederhana dan menjaga alam. Rasa manisnya mengingatkan kita untuk selalu bersyukur dan membawa kebaikan dalam hidup."
  },
  {
    word: "tiwul",
    image: "tiwul.jpg",
    description:
      "Tiwul adalah makanan tradisional dari daerah Gunungkidul, Yogyakarta. Tiwul terbuat dari singkong yang dikeringkan, lalu dikukus dan dimakan dengan kelapa dan gula merah. Dulu, Tiwul dimakan sebagai pengganti nasi. Makanan ini mengajarkan kita agar selalu bersyukur, hidup sederhana, dan tidak malu dengan makanan tradisional. Tiwul juga menunjukkan bahwa kita bisa bertahan hidup dengan memanfaatkan apa yang ada di sekitar kita."
  },
  {
    word: "yangko",
    image: "yangko.jpg",
    description:
      "Yangko adalah makanan tradisional dari Kotagede, Yogyakarta. Bentuknya kecil, kenyal, dan isinya manis. Yangko mengajarkan kita untuk sabar dan tidak mudah menyerah, seperti teksturnya yang lentur. Isinya yang manis berarti kita harus berbuat baik dan punya hati yang baik. Walaupun kecil, Yangko disukai banyak orang — artinya, hal sederhana bisa membawa kebahagiaan kalau dibuat dengan tulus."
  },
  {
    word: "nasiliwet",
    image: "nasi_liwet.jpg",
    description:
      "Nasi Liwet adalah makanan tradisional dari Solo, Jawa Tengah. Nasi ini dimakan bersama-sama di atas daun pisang. Nasi Liwet mengajarkan kita untuk rukun dan suka berbagi, karena biasanya dimakan ramai-ramai. Bahannya sederhana, tapi rasanya enak. Ini artinya, hidup sederhana pun bisa membawa kebahagiaan. Rasa nasi liwet yang gurih, manis, dan pedas juga mengingatkan kita bahwa perbedaan itu indah. Kalau kita bersatu dan saling menghargai, hidup akan terasa lebih menyenangkan."
  },
  {
    word: "selatsolo",
    image: "selat_solo.jpg",
    description:
      "Selat Solo adalah makanan khas dari Kota Solo. Isinya ada daging, kentang, wortel, buncis, dan kuah yang enak. Selat Solo dibuat karena dulu raja dan orang Belanda punya selera makan yang berbeda. Lalu dibuatlah makanan yang bisa dinikmati bersama. Makanan ini mengajarkan kita untuk saling menghargai perbedaan. Selat Solo juga berisi banyak sayur, artinya kita harus menjaga kesehatan dan hidup seimbang. Dari Selat Solo, kita belajar bahwa kerjasama dan saling mengerti bisa membuat sesuatu jadi lebih baik."
  },
  {
    word: "gethuk",
    image: "gethuk.jpg",
    description:
      "Gethuk adalah makanan tradisional dari Jawa Tengah yang terbuat dari singkong. Rasanya manis dan biasanya berwarna-warni. Gethuk dibuat dengan cara ditumbuk sampai halus, lalu dibentuk rapi. Makanan ini mengajarkan kita untuk sabar dan bekerja keras, karena harus diolah dengan telaten. Warnanya yang cerah berarti hidup harus penuh semangat dan kegembiraan. Walaupun sederhana, gethuk tetap disukai banyak orang, artinya hal kecil bisa jadi istimewa kalau dibuat dengan hati yang tulus."
  },
  {
    word: "lumpia",
    image: "lumpia.jpg",
    description:
      "Lumpia adalah makanan khas dari Semarang, Jawa Tengah. Bentuknya seperti gulungan berisi sayur, telur, atau daging yang dibungkus kulit tipis dan digoreng. Lumpia berasal dari perpaduan budaya Tionghoa dan Jawa. Makanan ini mengajarkan kita bahwa walaupun berbeda asal, kita bisa bersatu dan saling menghargai. Isi lumpia yang bermacam-macam juga berarti kita harus menerima perbedaan. Bungkusnya yang rapi mengingatkan kita untuk selalu bersikap sopan dan menjaga kebaikan dalam diri kita."
  },
  {
    word: "rujakcingur",
    image: "rujak_cingur.jpg",
    description:
      "Rujak Cingur adalah makanan khas dari Surabaya, Jawa Timur. Isinya ada sayur, buah, tahu, tempe, dan cingur (hidung sapi), lalu disiram bumbu kacang dan petis yang hitam dan kental. Walaupun bahannya campur-campur dan rasanya unik, rujak cingur disukai banyak orang. Makanan ini mengajarkan kita bahwa perbedaan bisa menjadi satu dan menghasilkan sesuatu yang enak. Rujak cingur juga mengingatkan kita untuk berani mencoba hal baru dan menghargai makanan tradisional dari daerah kita."
  }
];

let currentWord = {};
let lives = 3;
let userAnswer = [];
let score = 0;
let usedWords = [];
const livesKey = "gameLives";

function scrambleWord(word) {
  return word.split("").sort(() => Math.random() - 0.5).join("");
}

function startGame() {
  lives = parseInt(localStorage.getItem(livesKey)) || 3;
  userAnswer = [];
  score = parseInt(localStorage.getItem("gameScore")) || 0;
  usedWords = JSON.parse(localStorage.getItem("usedWords")) || [];

  document.getElementById("lives").textContent = `Nyawa: ${lives}`;
  document.getElementById("score").textContent = `Score: ${score}`;
  document.getElementById("message").textContent = "";
  document.getElementById("description").textContent = "";
  document.getElementById("next-btn").classList.add("hidden");
  document.getElementById("restart-btn").classList.add("hidden");

  getNextWord();
  startTimer(false); // timer mulai dari waktu tersisa saat reload
}

function getNextWord() {
  if (usedWords.length === words.length) {
    localStorage.removeItem("gameScore");
    localStorage.removeItem("usedWords");
    localStorage.removeItem(livesKey);
    window.location.href = "halaman4.html";
    return;
  }

  let availableWords = words.filter(w => !usedWords.includes(w.word));
  const randomIndex = Math.floor(Math.random() * availableWords.length);
  currentWord = availableWords[randomIndex];

  const scrambledWord = scrambleWord(currentWord.word);
  document.getElementById("scrambled-word").textContent = scrambledWord;
  document.getElementById("food-image").src = currentWord.image;
  document.getElementById("letter-buttons").innerHTML = "";
  createLetterButtons(currentWord.word);

  // reset timer tiap soal baru
  startTimer(true);
}

function createLetterButtons(word) {
  const letters = word.split("").sort(() => Math.random() - 0.5);

  letters.forEach((letter) => {
    const button = document.createElement("button");
    button.textContent = letter;
    button.classList.add("letter-button");
    button.disabled = letter === " ";
    button.addEventListener("click", () => handleLetterClick(letter, button));
    document.getElementById("letter-buttons").appendChild(button);
  });
}

// ========== TIMER ==========
// Tambahkan variabel untuk timer
let timeLeft = 30;
let timerInterval = null;
const TIMER_KEY = "remainingTime";

// Elemen timer di HTML
const timerDisplay = document.createElement("div");
timerDisplay.id = "timer";
timerDisplay.style.fontSize = "20px";
timerDisplay.style.fontWeight = "bold";
timerDisplay.style.marginTop = "10px";
document.querySelector(".container").insertBefore(timerDisplay, document.getElementById("scrambled-word"));

// Fungsi update tampilan timer
function updateTimerDisplay() {
  timerDisplay.textContent = `Waktu: ${timeLeft} detik`;
}

// Fungsi mulai timer
function startTimer(reset = false) {
  clearInterval(timerInterval);

  if (reset) {
    timeLeft = 30;
    localStorage.setItem(TIMER_KEY, timeLeft);
  } else {
    const savedTime = localStorage.getItem(TIMER_KEY);
    timeLeft = savedTime ? parseInt(savedTime) : 30;
  }

  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeLeft--;
    localStorage.setItem(TIMER_KEY, timeLeft);
    updateTimerDisplay();

    // Kalau waktu habis → nyawa -1, simpan, pindah soal
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      localStorage.removeItem(TIMER_KEY);

      // Kurangi nyawa
      lives--;
      localStorage.setItem(livesKey, lives);
      document.getElementById("lives").textContent = `Nyawa: ${lives}`;

      // Cek kalau nyawa habis → Game Over
      if (lives <= 0) {
        localStorage.removeItem("usedWords");
        localStorage.removeItem(livesKey);
        window.location.href = "halaman4.html";
      } else {
        nextQuestion(); // Lanjut ke soal berikutnya
      }
    }
  }, 1000);
}

// Fungsi soal baru
function nextQuestion() {
  localStorage.removeItem(TIMER_KEY);
  getNextWord();
  startTimer(true); // Reset timer saat soal baru
}

// Jalankan timer pertama kali
window.addEventListener("load", () => {
  startTimer(false);
});

// ========== CLEAR BUTTON ==========
const clearBtn = document.getElementById("clear-btn");
clearBtn.addEventListener("click", () => {
  userAnswer = [];
  document.getElementById("scrambled-word").textContent = "";
  clearBtn.classList.add("hidden");
  document.querySelectorAll(".letter-button").forEach(btn => btn.disabled = false);
});

// ========== HANDLE JAWABAN ==========
function handleLetterClick(letter, button) {
  if (letter !== " ") {
    userAnswer.push(letter);
    button.disabled = true;
  }

  document.getElementById("scrambled-word").textContent = userAnswer.join("");
  if (userAnswer.length > 0) clearBtn.classList.remove("hidden");

  if (userAnswer.length === currentWord.word.length) {
    usedWords.push(currentWord.word);
    localStorage.setItem("usedWords", JSON.stringify(usedWords));

    if (userAnswer.join("") === currentWord.word) {
      score++;
      localStorage.setItem("gameScore", score);
      document.getElementById("score").textContent = `Score: ${score}`;
      showPopup();
      document.getElementById("message").textContent = "Jawaban benar!";
      document.getElementById("description").textContent = currentWord.description;
      document.getElementById("next-btn").classList.remove("hidden");
      document.getElementById("pop-image").src = currentWord.image;
    } else {
      lives--;
      localStorage.setItem(livesKey, lives);
      showPopup();
      document.getElementById("lives").textContent = `Nyawa: ${lives}`;
      document.getElementById("message").textContent = "Jawaban salah!";
      document.getElementById("description").textContent = currentWord.description;
      document.getElementById("pop-image").src = currentWord.image;
    }

    setTimeout(() => {
      if (usedWords.length === words.length || lives <= 0) {
        localStorage.removeItem("usedWords");
        localStorage.removeItem(livesKey);
        window.location.href = "halaman4.html";
      } else {
        userAnswer = [];
        document.getElementById("scrambled-word").textContent = "";
        clearBtn.classList.add("hidden");
        getNextWord();
      }
    }, 2000);
  }
}

// ========== POPUP & FIREWORK ==========
const overlay = document.getElementById("popupOverlay");
const popupBox = document.getElementById("popupBox");

function showPopup() {
  overlay.style.display = "flex";
  createFireworkEffect();
}

function hidePopup() {
  overlay.style.display = "none";
}

overlay.addEventListener("click", function (event) {
  if (!popupBox.contains(event.target)) {
    hidePopup();
  }
});

function createFireworkEffect() {
  const rect = popupBox.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2 + window.scrollX;
  const centerY = rect.top + rect.height / 2 + window.scrollY;

  for (let i = 0; i < 40; i++) {
    const firework = document.createElement("div");
    firework.classList.add("firework");

    const color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    const size = Math.random() * 20 + 20;

    firework.style.background = color;
    firework.style.width = `${size}px`;
    firework.style.height = `${size}px`;

    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 150 + 50;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    firework.style.left = `${centerX}px`;
    firework.style.top = `${centerY}px`;
    firework.style.setProperty('--dx', `${dx}px`);
    firework.style.setProperty('--dy', `${dy}px`);

    document.body.appendChild(firework);
    firework.addEventListener("animationend", () => firework.remove());
  }
}

// ========== MUSIK ==========
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
let isPlaying = false;

music.play().catch(() => {});
musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    music.pause();
    musicIcon.src = "speaker-off.svg";
  } else {
    music.muted = false;
    music.play();
    musicIcon.src = "speaker.svg";
  }
  isPlaying = !isPlaying;
});

window.addEventListener("load", () => {
  music.muted = true;
  music.play().then(() => {
    isPlaying = true;
    musicIcon.src = "speaker.svg";
  }).catch(() => {
    isPlaying = false;
    musicIcon.src = "speaker-off.svg";
  });
});

if (typeof startGame === "function") {
  startGame();
}

document.getElementById("next-btn").addEventListener("click", function () {
  location.reload();
});

document.getElementById("restart-btn").addEventListener("click", function () {
  startGame();
});

startGame();
