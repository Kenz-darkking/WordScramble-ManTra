// Modal logic
document.getElementById('helpBtn').onclick = function () {
  document.getElementById('helpModal').style.display = 'block';
};

document.getElementById('infoBtn').onclick = function () {
  document.getElementById('infoModal').style.display = 'block';
};

document.querySelectorAll('.close').forEach(btn => {
  btn.onclick = function () {
    const modalId = this.getAttribute('data-modal');
    document.getElementById(modalId).style.display = 'none';
  };
});

window.onclick = function (event) {
  document.querySelectorAll('.modal').forEach(modal => {
    if (event.target === modal) modal.style.display = 'none';
  });
};


// Fade and Redirect on Play
document.getElementById('playBtn').addEventListener('click', function () {
    document.body.classList.add('fade-out');
    setTimeout(function () {
        window.location.href = 'halaman2.html';
    }, 500);
});

// Toggle Music
const music = document.getElementById('bgm');
document.getElementById('toggleMusic').onclick = function () {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

// Particles Background
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bouncing off edges
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < 100; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();
