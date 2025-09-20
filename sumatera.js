const words = [
  {
    word: "rendang",
    image: "rendang.jpg",
    description:
      "-Pengertian: Rendang adalah makanan khas Sumatera Barat yang terbuat dari daging sapi yang dimasak lama dengan santan dan bumbu rempah yang kaya. -Filosofi: Sebagai masakan tradisi, rendang diduga telah lahir sejak orang Minang menggelar acara adat pertamanya Kemudian seni memasak ini berkembang ke kawasan serantau berbudaya Melayu lainnya Karena itulah rendang dikenal luas baik di Sumatra dan Semenanjung Malaya."
  },
  {
    word: "satepadang",
    image: "sate_padang.jpg",
    description:
      "-Pengertian: Sate Padang adalah sate yang terbuat dari daging sapi yang dibumbui dengan rempah-rempah khas Minangkabau, kemudian dibakar dan disajikan dengan kuah kental yang terbuat dari 14 macam rempah. -Filosofi: Makanan ini awalnya dibawa oleh peziarah dan santri yang belajar mengaji ke salah satu wilayah Islam populer yaitu Pariaman. Seiring berjalannya waktu, Sate Padang juga mulai berkembang dan beragam menyesuaikan dengan lidah masyarakat Indonesia."
  },
  {
    word: "miegomak",
    image: "mie_gomak.jpg",
    description:
      "-Pengertian: Mie Gomak adalah makanan khas Sumatera Utara yang terbuat dari tepung sagu dan dimasak dengan kuah kaldu daging sapi yang gurih. -Filosofi: Di Sumatera Utara, petani sering panen sayur-sayuran, namun ubi selalu berlimpah. Karena bosan memakannya begitu saja, seorang warga akhirnya mengolah ubi menjadi mie dengan bumbu yang sesuai."
  },
  {
    word: "pempekpalembang",
    image: "pempek_palembang.jpg",
    description:
      "-Pengertian: Pempek adalah makanan khas Sumatera Selatan yang terbuat dari ikan tenggiri yang dihaluskan dan dicampur dengan tepung sagu, kemudian dibentuk menjadi berbagai bentuk dan digoreng atau direbus. -Filosofi: Pempek awalnya dibuat oleh warga Palembang dan dijual oleh orang Tionghoa sejak 1916 dengan cara berkeliling kampung. Pembeli memanggil penjualnya. Pempek (paman dalam bahasa Tionghoa), hingga akhirnya dikenal sebagai pempek."
  },
  {
    word: "tekwwan",
    image: "tekwan.jpg",
    description:
      "-Pengertian: Tekwan adalah sup khas Sumatera Selatan yang terdiri dari bola-bola kecil yang terbuat dari campuran ikan dan tepung tapioka, kemudian disajikan dengan kuah yang terbuat dari kaldu ikan dan rempah-rempah. -filosofi: Tekwan berasal dari ungkapan Palembang Berkotek Samo Kawan yang berarti ngobrol bersama teman. Makanan ini hasil akulturasi budaya Palembang dan Tionghoa, dengan bahan dasar ikan yang dimodifikasi dengan kuah kaldu dan bumbu khas Palembang."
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
