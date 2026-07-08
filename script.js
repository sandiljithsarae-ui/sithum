const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const numberOfParticles = 80; ///
// Colorful Palette based on the screenshot
const colors = [
    'rgba(0, 243, 255, 0.7)',  /* Neon Cyan */
    'rgba(255, 183, 0, 0.7)',  /* Neon Gold */
    'rgba(236, 72, 153, 0.7)', /* Neon Pink */
    'rgba(168, 85, 247, 0.7)', /* Purple */
    'rgba(34, 197, 94, 0.6)'   /* Green */
];

// Resize Canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Particle Class
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height + canvas.height; 
        this.size = Math.random() * 4 + 1.5; // Bubble Sizes
        this.speedY = -(Math.random() * 0.8 + 0.2); // Upward speed
        this.speedX = Math.random() * 0.4 - 0.2; // Side drift
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Reset if it goes off top screen
        if (this.y < -10) {
            this.y = canvas.height + 10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
    }
}

// Initialize
function init() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        let p = new Particle();
        p.y = Math.random() * canvas.height; // Spread out initially
        particlesArray.push(p);
    }
}

// Animation Loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();