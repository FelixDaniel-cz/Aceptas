class ParticleHeart {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.isAnimating = false;
        this.proposalActive = false;
        
        this.resizeCanvas();
        this.initHeart();
        this.bindEvents();
        this.animate();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth * 0.9;
        this.canvas.height = window.innerHeight * 0.9;
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resizeCanvas());
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        
        document.getElementById('yesBtn').addEventListener('click', () => this.yesResponse());
        document.getElementById('noBtn').addEventListener('click', () => this.noResponse());
    }

    initHeart() {
        const heartPoints = this.generateHeartPoints();
        this.particles = heartPoints.map((point, index) => {
            return {
                x: point.x,
                y: point.y,
                vx: 0,
                vy: 0,
                size: Math.random() * 4 + 2,
                color: this.getRandomColor(),
                originalX: point.x,
                originalY: point.y,
                phase: Math.random() * Math.PI * 2,
                index: index
            };
        });
    }

    generateHeartPoints() {
        const points = [];
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const size = Math.min(this.canvas.width, this.canvas.height) * 0.3;

        for (let i = 0; i < 200; i++) {
            const t = (i / 200) * Math.PI * 2;
            const x = 16 * Math.sin(t) * Math.sin(t) * Math.sin(t);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            
            points.push({
                x: centerX + x * (size / 20),
                y: centerY + y * (size / 20)
            });
        }
        return points;
    }

    getRandomColor() {
        const colors = ['#ff6b9d', '#ff8e8e', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    handleClick(e) {
        if (this.proposalActive) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // Verificar si se hizo click en el corazón
        const heartCenterX = this.canvas.width / 2;
        const heartCenterY = this.canvas.height / 2;
        const distance = Math.sqrt((clickX - heartCenterX) ** 2 + (clickY - heartCenterY) ** 2);
        const heartRadius = Math.min(this.canvas.width, this.canvas.height) * 0.2;

        if (distance < heartRadius) {
            this.showProposal();
        }
    }

    showProposal() {
        this.proposalActive = true;
        document.getElementById('proposal').classList.remove('hidden');
        
        // Animación de explosión de corazones
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                this.createHeartExplosion();
            }, i * 50);
        }
    }

    createHeartExplosion() {
        const heart = document.createElement('div');
        heart.className = 'heart-explosion';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = Math.random() * window.innerHeight + 'px';
        heart.style.backgroundColor = this.getRandomColor();
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }

    yesResponse() {
        // Celebración épica
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                this.createHeartExplosion();
            }, i * 30);
        }
        alert('EL CORAZÓN NO SE VUELVE LOCO POR CUALQUIERA, Y NO HAY VERDAD MAS SINCERA QUE ESA, POR QUE MI CORAZÓN SE ENCUENTRA LOCO POR TI XIMENA 💖💖💖');
        this.reset();
    }

    noResponse() {
        // El botón "No" se mueve (divertido)
        const noBtn = document.getElementById('noBtn');
        noBtn.style.transform = `translateX(${Math.random() * 200 - 100}px)`;
        setTimeout(() => {
            noBtn.style.transform = '';
        }, 300);
    }

    update() {
        this.particles.forEach(particle => {
            // Movimiento flotante suave
            particle.phase += 0.05;
            particle.x = particle.originalX + Math.sin(particle.phase) * 3;
            particle.y = particle.originalY + Math.cos(particle.phase * 1.3) * 2;
            
            // Efecto de pulso
            particle.size = 3 + Math.sin(Date.now() * 0.01 + particle.index) * 1;
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            this.ctx.save();
            this.ctx.translate(particle.x, particle.y);
            this.ctx.scale(particle.size / 3, particle.size / 3);
            this.ctx.shadowColor = particle.color;
            this.ctx.shadowBlur = 15;
            
            // Dibujar corazoncito
            this.ctx.fillStyle = particle.color;
            this.drawHeart(0, 0, 1);
            this.ctx.restore();
        });
    }

    drawHeart(x, y, size) {
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + size * 5);
        this.ctx.bezierCurveTo(x, y + size * 5, x - size * 6, y + size, x - size * 5, y - size);
        this.ctx.bezierCurveTo(x - size * 5, y - size * 3, x - size * 2, y - size * 5, x, y - size * 6);
        this.ctx.bezierCurveTo(x + size * 2, y - size * 5, x + size * 5, y - size * 3, x + size * 5, y - size);
        this.ctx.bezierCurveTo(x + size * 6, y + size, x, y + size * 5);
        this.ctx.fill();
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }

    reset() {
        setTimeout(() => {
            document.getElementById('proposal').classList.add('hidden');
            this.proposalActive = false;
        }, 3000);
    }
}

// Inicializar cuando carga la página
window.addEventListener('load', () => {
    const canvas = document.getElementById('canvas');
    new ParticleHeart(canvas);
});