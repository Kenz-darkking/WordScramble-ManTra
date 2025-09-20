const words = [
    { word: "sotobanjar", image: "soto_banjar.jpg", description: "-Pengertian: Soto Banjar adalah makanan khas Kalimantan Selatan yang terbuat dari daging sapi atau ayam yang dimasak dengan kuah santan dan bumbu rempah yang kaya. -filosofi: Soto Banjar diperkirakan muncul sejak 1563 saat pedagang Tiongkok datang ke Banjarmasin. Mereka membawa resep khas yang disesuaikan dengan bahan lokal seperti daging sapi, ayam, atau kerbau. Nama soto berasal dari bahasa Tiongkok (cao do) atau (jao to) yang berarti jeroan dimasak dengan rempah." },
    { word: "juhusingkah", image: "juhu_singkah.jpg", description: "-Pengertian: Juhu Singkah adalah makanan khas Kalimantan yang terbuat dari ikan yang dibumbui dengan rempah-rempah dan dimasak dengan cara yang khas. Juhu Singkah memiliki rasa yang lezat dan aroma yang khas. -filosofi: Umbut Rotan diperkenalkan oleh Suku Dayak dan mudah ditemukan di hutan atau tepi sungai, sehingga dijadikan bahan makanan utama. Kini, Umbut Rotan dikenal sebagai makanan khas Kalimantan Tengah." },
    { word: "apambarabai", image: "apam_barabai.jpg", description: "-Pengertian: Kue Apam Barbar adalah makanan khas Kalimantan yang terbuat dari adonan tepung beras, gula, dan santan yang dimasak dengan cara dikukus. Kue Apam Barbar memiliki rasa yang manis dan tekstur yang lembut. -filosofi : Ki Ageng Gribig membawa kue apam sepulang dari tanah suci, namun karena jumlahnya sedikit, istrinya membuat ulang dan membagikannya ke warga. Saat orang berebut, Ki Ageng meneriakkan “Ya Qowiyyu” (Tuhan, berilah kekuatan). Nama apam berasal dari bahasa Arab “affan” yang berarti ampunan, dan tradisi membagikan apam pun menjadi bagian dari acara selamatan." },
    { word: "nasibekepor", image: "nasi_bekepor.jpg", description: "-Pengertian: Nasi yang dimasak dengan bumbu khusus serta macam-macam lauk pauk, menjadi salah satu makanan khas Kalimantan Timur. -filosofi : Pada masa Kerajaan Kutai Kertanegara, nasi bekepor adalah hidangan istimewa untuk raja dan tamu kehormatan. Kini, makanan khas ini dapat dinikmati oleh semua kalangan, terutama di Samarinda." },
    { word: "gado-gado", image: "gado_gado.jpg", description: "Filosofi: Persatuan dalam keberagaman bahan." }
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

function handleLetterClick(letter, button) {
  if (letter !== " ") {
    userAnswer.push(letter);
    button.disabled = true;
  }

  document.getElementById("scrambled-word").textContent = userAnswer.join("");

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
        localStorage.removeItem("gameScore");
        localStorage.removeItem("usedWords");
        localStorage.removeItem(livesKey);
        window.location.href = "halaman4.html";
      } else {
        userAnswer = [];
        document.getElementById("scrambled-word").textContent = "";
        getNextWord();
      }
    }, 2000);
  }
}



//firework
function createFireworkEffect() {
  const rect = popupBox.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2 + window.scrollX;
  const centerY = rect.top + rect.height / 2 + window.scrollY;

  for (let i = 0; i < 40; i++) {
    const firework = document.createElement("div");
    firework.classList.add("firework");

    // Variasi warna cerah dan ukuran besar
    const color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    const size = Math.random() * 20 + 20; // 20–40px

    firework.style.background = color;
    firework.style.width = `${size}px`;
    firework.style.height = `${size}px`;

    // Radius semburan lebih jauh (150–200px)
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 150 + 50; // total hingga 200px
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    firework.style.left = `${centerX}px`;
    firework.style.top = `${centerY}px`;
    firework.style.setProperty('--dx', `${dx}px`);
    firework.style.setProperty('--dy', `${dy}px`);

    document.body.appendChild(firework);

    firework.addEventListener("animationend", () => {
      firework.remove();
    });
  }
}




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
  music.play()
    .then(() => {
      isPlaying = true;
      musicIcon.src = "speaker.svg";
    })
    .catch(() => {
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
