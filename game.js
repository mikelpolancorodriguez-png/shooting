
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const menu = document.getElementById('menu');
const playBtn = document.getElementById('play-btn');
const leaderboardList = document.getElementById('leaderboard-list');

let target = { x: 0, y: 0, size: 50 };
let score = 0;
let gameActive = false;
let targetTimer;
let gameSpeed = 2000; // time allowed per target in ms
let leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];

function drawTarget() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(target.x, target.y, target.size, 0, Math.PI * 2);
    ctx.fillStyle = 'red';
    ctx.fill();
}

function newTarget() {
    target.x = Math.random() * (canvas.width - 100) + 50;
    target.y = Math.random() * (canvas.height - 100) + 50;
    drawTarget();
    startTimer();
}

function startTimer() {
    clearTimeout(targetTimer);
    targetTimer = setTimeout(() => {
        endGame();
    }, gameSpeed);
}

canvas.addEventListener('click', (e) => {
    if (!gameActive) return;
    const dx = e.clientX - target.x;
    const dy = e.clientY - target.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < target.size) {
        score++;
        gameSpeed = Math.max(500, gameSpeed - 100); // faster each hit
        newTarget();
    }
});

function endGame() {
    gameActive = false;
    clearTimeout(targetTimer);
    leaderboard.push(score);
    leaderboard.sort((a, b) => b - a);
    leaderboard = leaderboard.slice(0, 5);
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
    showLeaderboard();
    menu.style.display = 'flex';
}

function showLeaderboard() {
    leaderboardList.innerHTML = '';
    leaderboard.forEach((s, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${s}`;
        leaderboardList.appendChild(li);
    });
}

playBtn.addEventListener('click', () => {
    menu.style.display = 'none';
    score = 0;
    gameSpeed = 2000;
    gameActive = true;
    newTarget();
});

showLeaderboard();
