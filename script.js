// Hug Day Experience Script

document.addEventListener('DOMContentLoaded', () => {
    initBootSequence();
    initBackgroundCanvas();
    initMinigame();
});

// --- Background Animation (Canvas) ---
function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * -0.5 - 0.2; // Float up
            this.color = `rgba(255, 183, 178, ${Math.random() * 0.3})`;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.y < -10) this.y = height + 10;
            if (this.x < -10) this.x = width + 10;
            if (this.x > width + 10) this.x = -10;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 50; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// --- Minigame Logic ---
function initMinigame() {
    const startBtn = document.getElementById('start-game-btn');
    const overlay = document.getElementById('game-overlay');
    const gameArea = document.getElementById('game-area');
    const scoreEl = document.getElementById('score');
    const timerEl = document.getElementById('timer');
    const closeBtn = document.getElementById('close-game');
    const gameOverScreen = document.getElementById('game-over-screen');
    const finalScoreEl = document.getElementById('final-score');
    const restartBtn = document.getElementById('restart-btn');

    let score = 0;
    let time = 15;
    let gameInterval;
    let spawnInterval;
    let isPlaying = false;

    function startGame() {
        score = 0;
        time = 15;
        scoreEl.textContent = score;
        timerEl.textContent = time;
        overlay.classList.remove('hidden');
        gameOverScreen.classList.add('hidden');
        gameArea.innerHTML = '';
        isPlaying = true;

        gameInterval = setInterval(() => {
            time--;
            timerEl.textContent = time;
            if (time <= 0) endGame();
        }, 1000);

        spawnInterval = setInterval(spawnHeart, 600);
    }

    function spawnHeart() {
        if (!isPlaying) return;
        const heart = document.createElement('div');
        heart.classList.add('game-heart');
        heart.textContent = '❤️';

        // Random position within game area
        const x = Math.random() * (window.innerWidth - 60);
        const y = Math.random() * (window.innerHeight - 100) + 50;

        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;

        heart.addEventListener('mousedown', () => {
            if (!isPlaying) return;
            score++;
            scoreEl.textContent = score;
            heart.style.transform = "scale(1.5)";
            heart.style.opacity = "0";
            setTimeout(() => heart.remove(), 200);
            createBurst(x, y);
        });

        gameArea.appendChild(heart);

        // Remove heart if not clicked after some time
        setTimeout(() => {
            if (heart.parentNode) {
                heart.style.opacity = "0";
                setTimeout(() => heart.remove(), 300);
            }
        }, 2000);
    }

    function createBurst(x, y) {
        const bust = document.createElement('div');
        bust.textContent = '+1';
        bust.style.position = 'absolute';
        bust.style.left = `${x}px`;
        bust.style.top = `${y}px`;
        bust.style.color = '#ff9e99';
        bust.style.fontSize = '2rem';
        bust.style.fontWeight = 'bold';
        bust.style.pointerEvents = 'none';
        bust.style.transition = 'transform 0.5s, opacity 0.5s';
        gameArea.appendChild(bust);

        requestAnimationFrame(() => {
            bust.style.transform = 'translateY(-50px)';
            bust.style.opacity = '0';
        });

        setTimeout(() => bust.remove(), 500);
    }

    function endGame() {
        isPlaying = false;
        clearInterval(gameInterval);
        clearInterval(spawnInterval);
        finalScoreEl.textContent = score;
        gameOverScreen.classList.remove('hidden');
    }

    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', startGame);

    const closeGame = () => {
        isPlaying = false;
        clearInterval(gameInterval);
        clearInterval(spawnInterval);
        overlay.classList.add('hidden');
    };

    closeBtn.addEventListener('click', closeGame);

    const backHomeBtn = document.getElementById('back-home-btn');
    if (backHomeBtn) {
        backHomeBtn.addEventListener('click', closeGame);
    }

    // Ensure Game Over screen is hidden on init
    gameOverScreen.classList.add('hidden');
}


// Boot Screen Logic
function initBootSequence() {
    const terminalContent = document.getElementById('terminal-content');
    const bootScreen = document.getElementById('boot-screen');
    const mainContent = document.getElementById('main-content');

    const messages = [
        "Starting ComfortEngine...",
        "Loading Warm Energy...",
        "Syncing Heartbeats...",
        "Preparing Virtual Hug...",
        "System Ready 🤗"
    ];

    let delay = 0;

    messages.forEach((msg, index) => {
        setTimeout(() => {
            const line = document.createElement('div');
            line.textContent = `> ${msg}`;
            terminalContent.appendChild(line);
        }, delay);
        delay += 600 + Math.random() * 300; // Faster boot for v2
    });

    // Fade out boot screen and show main content
    setTimeout(() => {
        bootScreen.style.opacity = '0';
        bootScreen.style.transition = 'opacity 1s ease';

        setTimeout(() => {
            bootScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            initScrollAnimations();
            typeWriterLetter(); // Start letter animation when content is visible
        }, 1000);
    }, delay + 1000);
}

// Scroll Animations (Intersection Observer)
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });
}

// Typewriter Effect for Letter
function typeWriterLetter() {
    const text = "A digital hug, for when I can't be there. You matter. Always."; // Shorter text
    const element = document.getElementById('letter-text');
    let i = 0;

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50); // Typing speed
        }
    }

    // Slight delay before starting to type
    setTimeout(type, 1000);
}

// Hug Interaction
const hugBtn = document.getElementById('hug-btn');
const modal = document.getElementById('hug-modal');
const closeModal = document.querySelector('.close-modal');

hugBtn.addEventListener('click', () => {
    createParticles();

    // Zoom/Blur effect (handled via CSS class toggles technically, but simple active state here)
    document.body.style.transform = "scale(0.98)";
    document.body.style.transition = "transform 0.3s ease";

    setTimeout(() => {
        document.body.style.transform = "scale(1)";
        modal.classList.add('active');
    }, 300);
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Particle System
function createParticles() {
    const container = document.createElement('div');
    container.id = 'particles-container';
    document.body.appendChild(container);

    const particles = ['❤️', '✨', '🤗', '🌸'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];

        // Random positioning
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.fontSize = (Math.random() * 20 + 20) + 'px';

        // Randomize animation duration
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';

        container.appendChild(particle);
    }

    // Cleanup particles
    setTimeout(() => {
        container.remove();
    }, 4000);
}

// Cursor Glow Effect
document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    document.body.style.setProperty('--cursor-x', `${x}px`);
    document.body.style.setProperty('--cursor-y', `${y}px`);
});

// Easter Egg: Infinite Hug Power
const hugPowerValue = document.querySelector('.stats-list li:last-child .value');
if (hugPowerValue) {
    hugPowerValue.style.cursor = 'pointer';
    hugPowerValue.addEventListener('click', () => {
        for (let i = 0; i < 5; i++) {
            setTimeout(createParticles, i * 200);
        }
    });
}
