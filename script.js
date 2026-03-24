// --- الجزء الأول: الصفحة الأولى (القلوب والوقت) ---
const canvas = document.getElementById('heartCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let hearts = [];
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Heart {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 50;
            this.size = Math.random() * 20 + 10;
            this.speed = Math.random() * 2 + 1;
            this.color = ["#ffffff", "#ff4d6d", "#ffb3c1"][Math.floor(Math.random()*3)];
            this.opacity = Math.random() * 0.8 + 0.2;
        }
        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.bezierCurveTo(this.x-this.size/2, this.y-this.size/2, this.x-this.size, this.y+this.size/3, this.x, this.y+this.size);
            ctx.bezierCurveTo(this.x+this.size, this.y+this.size/3, this.x+this.size/2, this.y-this.size/2, this.x, this.y);
            ctx.fill();
        }
        update() { this.y -= this.speed; if (this.y < -50) this.reset(); }
    }

    function init() { for(let i=0; i<60; i++) hearts.push(new Heart()); }
    function animate() {
        ctx.clearRect(0,0, canvas.width, canvas.height);
        hearts.forEach(h => { h.update(); h.draw(); });
        requestAnimationFrame(animate);
    }
    init(); animate();

    // اختفاء الكلام بعد 5 ثواني (5000ms)
    setTimeout(() => {
        const group = document.getElementById('textGroup');
        if (group) {
            group.classList.add('fade-out');
            setTimeout(() => {
                group.style.display = 'none';
                document.getElementById('btnNext').style.display = 'block';
            }, 1500);
        }
    }, 5000);
}

// --- الجزء الثاني: الصفحة الثانية (الموسيقى، الاعتذار، والفقاعات) ---
const apology = document.getElementById('sorryText');
if (apology) {
    const music = document.getElementById('bgMusic');
    window.addEventListener('click', () => { if(music) music.play(); }, {once: true});

    setInterval(() => {
        const h = document.createElement('div');
        h.innerHTML = '❤️';
        h.className = 'small-heart';
        h.style.left = Math.random() * 60 + 'px';
        const container = document.getElementById('bubbleContainer');
        if(container) container.appendChild(h);
        setTimeout(() => h.remove(), 4000);
    }, 300);

    // ظهور الاعتذار بعد 10 ثواني من فتح الصفحة الثانية
    setTimeout(() => {
        apology.classList.add('animate-sorry');
    }, 10000);
}
