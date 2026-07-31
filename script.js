// Game State
let score = 0;
let currentRound = 1;
let questionCount = 1;
let soundEnabled = true;
let isDarkTheme = true;

let timerInterval = null;
let currentTimer = 0;
let currentQuestion = null;
let currentCategoryName = null;
let activeCategories = [...categories];

// Game Timer & Stats
let gameTimerSeconds = 15 * 60; // 15 minutes
let gameTimerInterval = null;
let categoryStats = {};

function updateGameTimerDisplay() {
    const min = Math.floor(gameTimerSeconds / 60);
    const sec = gameTimerSeconds % 60;
    const displayStr = `${min}:${sec < 10 ? '0' : ''}${sec}`;
    const badge = document.querySelector('.game-timer-badge');
    
    const displayEl = document.getElementById('game-timer-display');
    if(displayEl) displayEl.textContent = displayStr;
    
    if(badge) {
        if (gameTimerSeconds <= 60) {
            badge.classList.remove('warning');
            badge.classList.add('critical');
        } else if (gameTimerSeconds <= 300) {
            badge.classList.add('warning');
            badge.classList.remove('critical');
        } else {
            badge.classList.remove('warning', 'critical');
        }
    }
}

function startGameTimer() {
    clearInterval(gameTimerInterval);
    gameTimerSeconds = 15 * 60;
    updateGameTimerDisplay();
    
    gameTimerInterval = setInterval(() => {
        gameTimerSeconds--;
        updateGameTimerDisplay();
        if (gameTimerSeconds <= 0) {
            clearInterval(gameTimerInterval);
            showWinnerScreen(); // Time's up
        }
    }, 1000);
}

// Audio Elements
const audioElements = {
    tick: document.getElementById('audio-tick'),
    click: document.getElementById('audio-click'),
    ding: document.getElementById('audio-ding'),
    buzzer: document.getElementById('audio-buzzer'),
    sparkle: document.getElementById('audio-sparkle'),
    applause: document.getElementById('audio-applause')
};

// Set Audio Sources (to be placed in assets/)
audioElements.tick.src = 'assets/tick.mp3';
audioElements.click.src = 'assets/click.mp3';
audioElements.ding.src = 'assets/ding.mp3';
audioElements.buzzer.src = 'assets/buzzer.mp3';
audioElements.sparkle.src = 'assets/sparkle.mp3';
audioElements.applause.src = 'assets/applause.mp3';

function playSound(soundName) {
    if (soundEnabled && audioElements[soundName]) {
        audioElements[soundName].currentTime = 0;
        audioElements[soundName].play().catch(() => {}); // Catch if user hasn't interacted yet
    }
}

// DOM Elements
const wheelCanvas = document.getElementById('wheel-canvas');
const ctx = wheelCanvas.getContext('2d');
const btnSpin = document.getElementById('btn-spin');
const btnTheme = document.getElementById('btn-theme');
const btnSound = document.getElementById('btn-sound');
const btnFullscreen = document.getElementById('btn-fullscreen');
const btnResetGame = document.getElementById('btn-reset-game');
const btnResetQuestions = document.getElementById('btn-reset-questions');

const playerCard = document.getElementById('player-card');
const playerScoreDisp = document.getElementById('player-score');
const currentRoundDisp = document.getElementById('current-round-display');
const questionCounterDisp = document.getElementById('question-counter-display');

const questionCard = document.getElementById('question-card');
const emptyState = document.getElementById('question-empty-state');
const qCategory = document.getElementById('q-category');
const qTitle = document.getElementById('q-title');
const qCodeContainer = document.getElementById('code-container');
const qCode = document.getElementById('q-code');
const qOptions = document.getElementById('q-options');
const qExplanationContainer = document.getElementById('explanation-container');
const qExplanation = document.getElementById('q-explanation');
const correctedCodeContainer = document.getElementById('corrected-code-container');
const qCorrectedCode = document.getElementById('q-corrected-code');

const btnReveal = document.getElementById('btn-reveal');
const btnNext = document.getElementById('btn-next');
const timerDisplay = document.getElementById('timer-display');
const timerCircle = document.querySelector('.progress-ring__circle');
const timerCircumference = 26 * 2 * Math.PI;

const eventModal = document.getElementById('event-modal');
const eventTitle = document.getElementById('event-title');
const eventDesc = document.getElementById('event-desc');
const eventIcon = document.getElementById('event-icon');
const btnCloseEvent = document.getElementById('btn-close-event');

const winnerModal = document.getElementById('winner-modal');
const winnerTeamName = document.getElementById('winner-team-name');
const winnerScoreVal = document.getElementById('winner-score-val');
const btnPlayAgain = document.getElementById('btn-play-again');

const quoteContainer = document.getElementById('quote-container');
const quoteText = quoteContainer.querySelector('.quote-text');
const quotes = [
    "Every interview starts with strong fundamentals.",
    "Today's array question could be tomorrow's interview question.",
    "Keep solving. Keep improving.",
    "Master the basics, crack the placements.",
    "Bugs are just undocumented features waiting to be fixed."
];

// Initialize Timer Circle
timerCircle.style.strokeDasharray = `${timerCircumference} ${timerCircumference}`;
timerCircle.style.strokeDashoffset = timerCircumference;

function setTimerProgress(percent) {
    const offset = timerCircumference - percent / 100 * timerCircumference;
    timerCircle.style.strokeDashoffset = offset;
    
    if (percent > 60) timerCircle.style.stroke = "var(--success)";
    else if (percent > 30) timerCircle.style.stroke = "var(--accent)";
    else timerCircle.style.stroke = "var(--error)";
}

// Wheel Variables
let currentAngle = 0;
let spinVelocity = 0;
let isSpinning = false;
let animationFrame;

// Draw Wheel
function drawWheel() {
    if (activeCategories.length === 0) return; // Prevent division by zero if empty
    const numSlices = activeCategories.length;
    const sliceAngle = (Math.PI * 2) / numSlices;
    const centerX = wheelCanvas.width / 2;
    const centerY = wheelCanvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;

    ctx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

    for (let i = 0; i < numSlices; i++) {
        const angle = currentAngle + i * sliceAngle;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, angle, angle + sliceAngle);
        ctx.closePath();
        
        ctx.fillStyle = activeCategories[i].color;
        ctx.fill();
        
        // Add subtle border
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(255,255,255,0.5)";
        ctx.stroke();

        // Draw Text
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        ctx.font = "bold 16px Poppins";
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 4;
        ctx.fillText(activeCategories[i].name, radius - 20, 5);
        ctx.restore();
    }
}

drawWheel();

// Spin Logic
function spinWheel() {
    if (isSpinning) return;
    if (activeCategories.length === 0) {
        showWinnerScreen();
        return;
    }
    playSound('click');
    isSpinning = true;
    btnSpin.disabled = true;
    btnSpin.classList.remove('pulse-anim');
    
    // Reset state
    emptyState.style.display = 'none';
    questionCard.style.display = 'none';
    quoteContainer.style.display = 'block';
    
    // Pick a random quote
    quoteText.textContent = quotes[Math.floor(Math.random() * quotes.length)];
    
    // Target velocity and deceleration
    spinVelocity = 0.5 + Math.random() * 0.2; // random initial velocity
    let deceleration = 0.002 + Math.random() * 0.001; // random deceleration
    
    let lastTickAngle = currentAngle;
    
    function animateSpin() {
        currentAngle += spinVelocity;
        
        // Tick sound logic
        const sliceAngle = (Math.PI * 2) / activeCategories.length;
        if (Math.abs(currentAngle - lastTickAngle) >= sliceAngle) {
            playSound('tick');
            lastTickAngle = currentAngle;
        }

        spinVelocity -= deceleration;

        if (spinVelocity <= 0) {
            spinVelocity = 0;
            isSpinning = false;
            determineWinner();
            return;
        }

        drawWheel();
        animationFrame = requestAnimationFrame(animateSpin);
    }
    animateSpin();
}

btnSpin.addEventListener('click', spinWheel);

function determineWinner() {
    drawWheel();
    const sliceAngle = (Math.PI * 2) / activeCategories.length;
    // The pointer is at the top (-90 degrees or 270 degrees)
    // We calculate which slice is under the pointer.
    let normalizedAngle = currentAngle % (Math.PI * 2);
    if (normalizedAngle < 0) normalizedAngle += Math.PI * 2;
    
    const pointerAngle = (Math.PI * 1.5); // Top of the circle (270 degrees in radians)
    let relativeAngle = pointerAngle - normalizedAngle;
    if (relativeAngle < 0) relativeAngle += Math.PI * 2;

    const winningIndex = Math.floor(relativeAngle / sliceAngle);
    const winningCategory = activeCategories[winningIndex];
    
    currentCategoryName = winningCategory.name;
    
    setTimeout(() => {
        handleCategorySelection(winningCategory);
    }, 500);
}

function handleCategorySelection(category) {
    if (category.name === "Lucky Spin") {
        playSound('sparkle');
        handleLuckySpin();
    } else {
        showQuestionCard(category);
    }
}

function handleLuckySpin() {
    const event = luckySpinEvents[Math.floor(Math.random() * luckySpinEvents.length)];
    
    eventTitle.textContent = event.title;
    eventDesc.textContent = event.desc;
    
    if(event.type === 'INSTANT_BONUS') {
        eventIcon.textContent = '🎁';
        score += 30;
        updateScoreBoard();
    } else {
        eventIcon.textContent = '🎲';
    }
    
    eventModal.classList.add('active');
    
    // In a real scenario, you'd save states like DOUBLE_POINTS for the next question.
    // For simplicity, we just show the modal and move to next turn if applicable.
}

btnCloseEvent.addEventListener('click', () => {
    eventModal.classList.remove('active');
    nextTurn();
});

// Syntax Highlighting simple helper
function highlightCode(codeStr) {
    if (!codeStr) return '';
    return codeStr
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\b(int|boolean|double|float|char|void|public|static|new|for|if|else|return|class)\b/g, "<span class='kw'>$1</span>")
        .replace(/\b([0-9]+)\b/g, "<span class='num'>$1</span>")
        .replace(/(".*?")/g, "<span class='str'>$1</span>")
        .replace(/(\/\/.*)/g, "<span class='com'>$1</span>");
}

function showQuestionCard(category) {
    quoteContainer.style.display = 'none';
    const pool = questionPool[category.name];
    if (!pool || pool.length === 0) {
        // No more questions in this category
        eventTitle.textContent = "Great Job!";
        eventDesc.textContent = `You have done great in ${category.name}!`;
        eventIcon.textContent = '🌟';
        eventModal.classList.add('active');
        
        // Remove category from active pool
        const catIndex = activeCategories.findIndex(c => c.name === category.name);
        if (catIndex > -1) {
            activeCategories.splice(catIndex, 1);
            drawWheel();
        }
        
        btnSpin.disabled = false;
        btnSpin.classList.add('pulse-anim');
        emptyState.style.display = 'flex';
        return;
    }
    
    currentQuestion = pool.pop();
    
    // Setup UI
    qCategory.textContent = category.name;
    qCategory.style.backgroundColor = category.color;
    qTitle.textContent = currentQuestion.title;
    
    if (currentQuestion.code) {
        qCodeContainer.style.display = 'block';
        qCode.innerHTML = highlightCode(currentQuestion.code);
    } else {
        qCodeContainer.style.display = 'none';
    }
    
    qOptions.innerHTML = '';
    
    let selectedOptionIndex = null;
    
    currentQuestion.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<strong>${String.fromCharCode(65 + idx)}.</strong>&nbsp; ${opt}`;
        
        btn.onclick = () => {
            playSound('click');
            // Remove selection from all
            document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedOptionIndex = idx;
            btnReveal.disabled = false;
        };
        
        qOptions.appendChild(btn);
    });
    
    qExplanationContainer.style.display = 'none';
    btnReveal.disabled = true;
    btnReveal.style.display = 'inline-block';
    btnNext.style.display = 'none';
    
    questionCard.style.display = 'flex';
    
    // Initialize stats for this category if not present
    if (!categoryStats[category.name]) {
        categoryStats[category.name] = { total: 0, correct: 0 };
    }
    categoryStats[category.name].total++;
    
    // Start Timer
    let maxTime = 20;
    if (category.name === 'Rapid Fire') maxTime = 8;
    if (category.name === 'Coding Challenge') maxTime = 60;
    
    startTimer(maxTime);
}

function startTimer(seconds) {
    clearInterval(timerInterval);
    currentTimer = seconds;
    timerDisplay.textContent = currentTimer;
    setTimerProgress(100);
    
    timerInterval = setInterval(() => {
        currentTimer--;
        timerDisplay.textContent = currentTimer;
        setTimerProgress((currentTimer / seconds) * 100);
        
        if (currentTimer <= 0) {
            clearInterval(timerInterval);
            playSound('buzzer');
            timerDisplay.textContent = "0";
            // Disable options
            document.querySelectorAll('.option-btn').forEach(b => {
                b.disabled = true;
                b.style.opacity = '0.5';
            });
            btnReveal.disabled = false; // Allow revealing even if not selected
        }
    }, 1000);
}

btnReveal.addEventListener('click', () => {
    clearInterval(timerInterval); // Stop timer
    btnReveal.style.display = 'none';
    btnNext.style.display = 'inline-block';
    
    const optionsBtns = document.querySelectorAll('.option-btn');
    optionsBtns.forEach(b => b.disabled = true);
    
    let selectedBtn = document.querySelector('.option-btn.selected');
    let selectedIndex = selectedBtn ? Array.from(optionsBtns).indexOf(selectedBtn) : -1;
    
    // Highlight correct
    optionsBtns[currentQuestion.correctIndex].classList.add('correct');
    
    if (selectedIndex !== -1 && selectedIndex !== currentQuestion.correctIndex) {
        selectedBtn.classList.add('wrong');
        playSound('buzzer');
        
        if (currentCategoryName === 'Risk Round') {
            score -= 20; // Penalty
            updateScoreBoard();
        }
    } else if (selectedIndex === currentQuestion.correctIndex) {
        playSound('ding');
        let pts = 10;
        if (currentCategoryName === 'Bonus Round') pts = 30;
        if (currentCategoryName === 'Risk Round') pts = 40;
        score += pts;
        if (categoryStats[currentCategoryName]) {
            categoryStats[currentCategoryName].correct++;
        }
        updateScoreBoard();
    }
    
    // Show explanation
    qExplanation.innerHTML = currentQuestion.explanation.replace(/\n/g, '<br>');
    if (currentQuestion.correctedCode) {
        correctedCodeContainer.style.display = 'block';
        qCorrectedCode.innerHTML = highlightCode(currentQuestion.correctedCode);
    } else {
        correctedCodeContainer.style.display = 'none';
    }
    qExplanationContainer.style.display = 'block';
});

btnNext.addEventListener('click', () => {
    nextTurn();
});

function nextTurn() {
    questionCount++;
    currentRound = questionCount;
    
    updateHeaderUI();
    
    questionCard.style.display = 'none';
    emptyState.style.display = 'flex';
    btnSpin.disabled = false;
    btnSpin.classList.add('pulse-anim');
}

// UI Updates
function updateHeaderUI() {
    if(currentRoundDisp) currentRoundDisp.textContent = currentRound;
    if(questionCounterDisp) questionCounterDisp.textContent = questionCount - 1; // Since nextTurn increments immediately, we display completed questions
}

function updateScoreBoard() {
    playerScoreDisp.textContent = score;
}

// Theme and Settings
btnTheme.addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    document.body.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
    btnTheme.textContent = isDarkTheme ? '☀️' : '🌙';
});

btnSound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btnSound.textContent = soundEnabled ? '🔊' : '🔇';
});

btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.error(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
});

// Helper to rebuild question pools with 5 random questions per category
function rebuildQuestionPools() {
    categories.forEach(cat => {
        let catQuestions = questionsDB.filter(q => q.category === cat.name);
        shuffleArray(catQuestions);
        questionPool[cat.name] = catQuestions.slice(0, 5);
    });
    activeCategories = [...categories];
    drawWheel();
}

btnResetGame.addEventListener('click', () => {
    if(confirm("Are you sure you want to reset the entire game? Scores will be lost.")) {
        score = 0;
        currentRound = 1;
        questionCount = 1;
        categoryStats = {};
        rebuildQuestionPools();
        updateScoreBoard();
        updateHeaderUI();
        questionCard.style.display = 'none';
        emptyState.style.display = 'flex';
        btnSpin.disabled = false;
        btnSpin.classList.add('pulse-anim');
        clearInterval(timerInterval);
        startGameTimer(); // Restart the 15m timer
    }
});

btnResetQuestions.addEventListener('click', () => {
    if(confirm("Refill all question pools and reset the wheel?")) {
        rebuildQuestionPools();
        alert("Questions reset successfully. Each category now has 5 new random questions.");
    }
});

// Final Winner Screen
function showWinnerScreen() {
    clearInterval(gameTimerInterval); // Stop game timer
    clearInterval(timerInterval); // Stop question timer if running
    playSound('applause');
    
    winnerScoreVal.textContent = score;
    
    // Generate results body
    const resultsBody = document.getElementById('results-body');
    if (resultsBody) {
        resultsBody.innerHTML = '';
        let statsHtml = '';
        const playedCategories = Object.keys(categoryStats);
        
        if (playedCategories.length === 0) {
            statsHtml = '<div class="results-summary">You didn\'t play any rounds yet!</div>';
        } else {
            playedCategories.forEach(catName => {
                const stats = categoryStats[catName];
                const percent = Math.round((stats.correct / stats.total) * 100);
                
                let badgeClass = 'improve';
                let badgeText = 'Needs Improvement';
                
                if (percent >= 80) {
                    badgeClass = 'strong';
                    badgeText = 'Strong';
                } else if (percent >= 50) {
                    badgeClass = 'good';
                    badgeText = 'Good';
                }
                
                statsHtml += `
                    <div class="result-category">
                        <div class="result-cat-info">
                            <span class="result-cat-name">${catName}</span>
                            <span class="result-cat-stats">${stats.correct} / ${stats.total} Correct (${percent}%)</span>
                        </div>
                        <div class="result-badge ${badgeClass}">${badgeText}</div>
                    </div>
                `;
            });
            statsHtml += '<div class="results-summary">Great effort! Focus on the "Needs Improvement" fields to master arrays.</div>';
        }
        resultsBody.innerHTML = statsHtml;
    }
    
    winnerModal.classList.add('active');
    
    triggerConfetti();
}

btnPlayAgain.addEventListener('click', () => {
    winnerModal.classList.remove('active');
    btnResetGame.click();
});

// Lightweight Confetti using Canvas
const confettiCanvas = document.getElementById('confetti-canvas');
const ctxConfetti = confettiCanvas.getContext('2d');
let confettiParticles = [];
let confettiAnimation;

function resizeConfetti() {
    confettiCanvas.width = winnerModal.querySelector('.modal-content').clientWidth;
    confettiCanvas.height = winnerModal.querySelector('.modal-content').clientHeight;
}
window.addEventListener('resize', resizeConfetti);

function triggerConfetti() {
    resizeConfetti();
    confettiParticles = [];
    const colors = ['#f4b860', '#4caf50', '#2f6b7d', '#4e8c8a', '#e35d5d'];
    
    for(let i=0; i<100; i++) {
        confettiParticles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * 100, // density
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.floor(Math.random() * 10) - 10,
            tiltAngleIncrement: (Math.random() * 0.07) + 0.05,
            tiltAngle: 0
        });
    }
    
    let angle = 0;
    
    function drawConfetti() {
        ctxConfetti.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        angle += 0.01;
        
        for(let i=0; i<100; i++) {
            let p = confettiParticles[i];
            p.tiltAngle += p.tiltAngleIncrement;
            p.y += (Math.cos(angle + p.d) + 1 + p.r / 2) / 2;
            p.x += Math.sin(angle);
            p.tilt = Math.sin(p.tiltAngle) * 15;
            
            if (p.y > confettiCanvas.height) {
                p.x = Math.random() * confettiCanvas.width;
                p.y = -10;
                p.tilt = Math.floor(Math.random() * 10) - 10;
            }
            
            ctxConfetti.beginPath();
            ctxConfetti.lineWidth = p.r;
            ctxConfetti.strokeStyle = p.color;
            ctxConfetti.moveTo(p.x + p.tilt + p.r, p.y);
            ctxConfetti.lineTo(p.x + p.tilt, p.y + p.tilt + p.r);
            ctxConfetti.stroke();
        }
        confettiAnimation = requestAnimationFrame(drawConfetti);
    }
    drawConfetti();
}

// Initial Update
updateHeaderUI();
startGameTimer();
document.body.setAttribute('data-theme', 'dark');
btnTheme.textContent = '☀️';

// Sprinkles Background Animation
function createSprinkle() {
    const sprinkle = document.createElement('div');
    sprinkle.classList.add('sprinkle');
    sprinkle.style.left = Math.random() * 100 + 'vw';
    sprinkle.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5s to 10s falling time
    // Use professional colors for sprinkles
    const colors = ['#3B82F6', '#60A5FA', '#FBBF24', '#10B981', '#34D399'];
    sprinkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    // Random slight tilt initially
    sprinkle.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    document.body.appendChild(sprinkle);
    
    // Cleanup after animation completes
    setTimeout(() => {
        if (sprinkle.parentNode) {
            sprinkle.remove();
        }
    }, 10000); // Max animation time is 10s
}

// Generate a new sprinkle randomly every 800ms to 2000ms
function scheduleNextSprinkle() {
    createSprinkle();
    setTimeout(scheduleNextSprinkle, Math.random() * 1200 + 800);
}
scheduleNextSprinkle();
