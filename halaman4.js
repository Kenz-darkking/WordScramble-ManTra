// Ambil skor akhir dari localStorage dan tampilkan
const finalScore = localStorage.getItem("gameScore");
const scoreElement = document.getElementById("score-display");

// Jika ada skor tersimpan, tampilkan, kalau tidak tampilkan 0
if (finalScore !== null) {
  scoreElement.textContent = "Total Score: " + finalScore;
} else {
  scoreElement.textContent = "Total Score: 0";
}

// Tombol kembali ke halaman awal (halaman1.html)
document.getElementById("btn-back").addEventListener("click", () => {
  window.location.href = "halaman1.html";
  localStorage.clear();
});

// Tombol main ulang: hapus data & mulai dari awal
document.getElementById("btn-restart").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "halaman2.html"; // atau halaman permainan pertama
});


// ==== Confetti Animation ====
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiPieces = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Confetti {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height - canvas.height;
    this.size = (Math.random() * 8) + 4;
    this.speed = (Math.random() * 3) + 2;
    this.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    this.tilt = Math.random() * 10 - 10;
    this.tiltSpeed = Math.random() * 0.1 + 0.05;
  }
  update() {
    this.y += this.speed;
    this.tilt += this.tiltSpeed;
    if (this.y > canvas.height) {
      this.y = -this.size;
      this.x = Math.random() * canvas.width;
    }
  }
  draw() {
    ctx.beginPath();
    ctx.lineWidth = this.size / 2;
    ctx.strokeStyle = this.color;
    ctx.moveTo(this.x + this.tilt, this.y);
    ctx.lineTo(this.x, this.y + this.tilt + this.size / 2);
    ctx.stroke();
  }
}

function initConfetti() {
  confettiPieces = [];
  for (let i = 0; i < 150; i++) {
    confettiPieces.push(new Confetti());
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPieces.forEach(piece => {
    piece.update();
    piece.draw();
  });
  requestAnimationFrame(animateConfetti);
}

initConfetti();
animateConfetti();
