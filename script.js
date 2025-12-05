// Ambil elemen
const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const gameOverBox = document.getElementById('gameOver');
const finalScoreDisplay = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

// Ukuran area dan player Sinchan
const areaWidth = 400, areaHeight = 600;
const sinchanWidth = 60, sinchanHeight = 70;
let sinchanX = (areaWidth / 2) - (sinchanWidth / 2);
const sinchanY = areaHeight - sinchanHeight - 10;
const playerSpeed = 8;

let obstacles = [];
let obstacleInterval = 1200;
let obstacleSpeed = 4.1;

// Status game
let score = 0;
let gameRunning = true;

// Render karakter Sinchan
function renderSinchan() {
    let sinchan = document.querySelector('.sinchan');
    if (!sinchan) {
        sinchan = document.createElement('div');
        sinchan.className = 'sinchan';
        sinchan.innerHTML = `
            <div class="sinchan-ear left"></div>
            <div class="sinchan-ear right"></div>
            <div class="sinchan-head"></div>
            <div class="sinchan-eye left"></div>
            <div class="sinchan-eye right"></div>
            <div class="sinchan-eye-dot left"></div>
            <div class="sinchan-eye-dot right"></div>
            <div class="sinchan-brow left"></div>
            <div class="sinchan-brow right"></div>
            <div class="sinchan-nose"></div>
            <div class="sinchan-mouth"></div>
            <div class="sinchan-body"></div>
            <div class="sinchan-leg left"></div>
            <div class="sinchan-leg right"></div>
        `;
        gameArea.appendChild(sinchan);
    }
    sinchan.style.left = sinchanX + 'px';
    sinchan.style.top = sinchanY + 'px';
}

// Buat obstacle
function spawnObstacle() {
    const obs = {
        x: Math.floor(Math.random() * (areaWidth - 40)),
        y: -40 // di atas layar
    };
    obstacles.push(obs);
    let obsDiv = document.createElement('div');
    obsDiv.className = 'obstacle';
    obsDiv.style.left = obs.x + 'px';
    obsDiv.style.top = obs.y + 'px';
    gameArea.appendChild(obsDiv);
}

// Render obstacle posisi terbaru
function renderObstacles() {
    let obsDivs = document.querySelectorAll('.obstacle');
    obstacles.forEach((obs, i) => {
        if (obsDivs[i]) {
            obsDivs[i].style.left = obs.x + 'px';
            obsDivs[i].style.top = obs.y + 'px';
        }
    });
}

// Update obstacle bergerak ke bawah
function updateObstacles() {
    obstacles.forEach(obs => {
        obs.y += obstacleSpeed;
    });
    // Hapus yang keluar layar
    while (obstacles.length && obstacles[0].y > areaHeight) {
        obstacles.shift();
        const obsDiv = document.querySelector('.obstacle');
        if (obsDiv) obsDiv.remove();
        score++;
        scoreDisplay.textContent = score;
    }
}

// Deteksi tabrakan
function isCollide(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// Cek tabrakan
function checkCollision() {
    const sinchan = {
        x: sinchanX + 5, // offset head & tubuh
        y: sinchanY + 10,
        width: sinchanWidth - 10,
        height: sinchanHeight - 15
    };
    for (let obs of obstacles) {
        const obj = {
            x: obs.x,
            y: obs.y,
            width: 40,
            height: 40
        };
        if (isCollide(sinchan, obj)) {
            return true;
        }
    }
    return false;
}

// Kontrol keyboard
document.addEventListener('keydown', function(e) {
    if (!gameRunning) return;
    if (e.key === "ArrowLeft") {
        sinchanX -= playerSpeed;
        if (sinchanX < 0) sinchanX = 0;
    }
    if (e.key === "ArrowRight") {
        sinchanX += playerSpeed;
        if (sinchanX > areaWidth - sinchanWidth) sinchanX = areaWidth - sinchanWidth;
    }
    renderSinchan();
});

// Loop utama
function gameLoop() {
    if (!gameRunning) return;
    updateObstacles();
    renderObstacles();
    if (checkCollision()) {
        endGame();
        return;
    }
    requestAnimationFrame(gameLoop);
}

// Spawn obstacle otomatis
let obstacleTimer;
function startObstacleSpawn() {
    obstacleTimer = setInterval(() => {
        spawnObstacle();
    }, obstacleInterval);
}

// Game Over
function endGame() {
    gameRunning = false;
    clearInterval(obstacleTimer);
    gameOverBox.classList.remove('hidden');
    finalScoreDisplay.textContent = score;
}

// Restart
restartBtn.onclick = function() {
    resetGame();
};
function resetGame() {
    gameOverBox.classList.add('hidden');
    sinchanX = (areaWidth/2) - (sinchanWidth/2);
    document.querySelectorAll('.obstacle').forEach(obs => obs.remove());
    obstacles = [];
    score = 0;
    scoreDisplay.textContent = score;
    gameRunning = true;
    renderSinchan();
    startObstacleSpawn();
    gameLoop();
}

// Inisialisasi game
renderSinchan();
startObstacleSpawn();
gameLoop();
