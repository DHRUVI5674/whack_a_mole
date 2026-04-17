const scoreDisplay = document.querySelector('#score');
const timeLeftDisplay = document.querySelector('#timeLeft');
const maxScoreDisplay = document.querySelector('#maxScore');
const startBtn = document.querySelector('#startBtn');
const moles = document.querySelectorAll('.mole');
const holes = document.querySelectorAll('.hole');
const whack = document.getElementById('whackmsg');
const whackscore = document.getElementById('whackscore');
const hitScore = document.querySelector('#hitScore');
//Required variables
var score = 0;
var time = 30;
var bestScore = 0;
var playgame = false;
var gameId = null;
let moleStartTime = 0;
let fastestHit = sessionStorage.getItem('fastestHit') || null;

//Function to start the game
function onLoad() {
    var temp = localStorage.getItem('highScoreMole');
    if (temp != null) {
        bestScore = parseInt(temp);
    }
    else {
        bestScore = 0;
    }
};

function displayContent() {
    scoreDisplay.textContent = score;
    timeLeftDisplay.textContent = time;
    maxScoreDisplay.textContent = bestScore;
    hitScore.textContent = score;
}

function webLoad() {
    onLoad();
    displayContent();
}

function endGame() {
    clearInterval(gameId);
    startBtn.disabled = false;  //button enable beacuse value = false;
    playgame = false;
    if (score > bestScore) {
        localStorage.setItem('highScoreMole', score);
        bestScore = score;
        // score = 0;
        scoreDisplay.style.textShadow = "0px 15px 30px white";
        displayContent();
        alert(`you've scored max value the previous one : ${score}`);
    }
    else {
        alert(`you're current score is : ${score}`);
    }
    startBtn.textContent = "Play Again";
    displayContent();
}

function randomTime(min, max) {
    return Math.floor(Math.random() * (max - min) + max);
}

function randomHole() {
    var index = Math.floor(Math.random() * holes.length);  //if we change boxes we don't ahev to change length at each place
    console.log(holes[index]);
    return holes[index];
}

function popGame() {
    moleStartTime = Date.now();
    var timer = time < 10 ? randomTime(250, 600) : randomTime(500, 1000);;
    var hole = randomHole();
    console.log(hole);
    var mole = hole.querySelector('.mole');
    if (playgame) {
        mole.classList.add('up');
        setTimeout(function () {
            mole.classList.remove('up');
            popGame();
        }, timer);
    }
}
function updateFastestDisplay() {
    const display = document.getElementById("fastestHit");
    if (fastestHit) {
        display.textContent = `Fastest: ${fastestHit} ms`;
    } else {
        display.textContent = "Fastest: -- ms";
    }
}

function startGame() {
    time = 30;
    whack.style.display = 'none';
    startBtn.textContent = "Start Game";
    // score = 0;
    startBtn.disabled = true;
    playgame = true;
    displayContent();
    popGame();
    sessionStorage.setItem('lastScore', score);
    sessionStorage.getItem('lastScore');
    whackscore.style.display = "block";
    whackscore.textContent = `Last Game Score :${score}`;
    displayContent();
    gameId = setInterval(function () {
        time--;

        if (time == 0) {

            endGame();
        }
        if (score > 50) {
            scoreDisplay.style.color = 'gold';
            displayContent();
        }
        displayContent();
    }, 1000)
}

function bonk(event) {
    if (!event.isTrusted) return;
    if (playgame == false) return;
    const timeTaken = Date.now() - moleStartTime;  // ms difference

    if (!fastestHit || timeTaken < fastestHit) {
        fastestHit = timeTaken;
        sessionStorage.setItem('fastestHit', fastestHit);
    }

    updateFastestDisplay();
    if (event.target.classList.contains('up')) {
        score++;
        localStorage.setItem('hitScoredisplay', score);
        localStorage.getItem('hitScoredisplay');
        hitScore = score;
        displayContent();
        whack.style.display = 'block';
        whack.textContent = '"Whack!"';
        setTimeout(function () {
            whack.textContent = "";
        }, 1000);
        event.target.classList.remove('up');
        event.target.classList.add('bonked');
        setTimeout(function () {
            event.target.classList.remove('bonked');
        }, 300);
    }
}
webLoad();

moles.forEach((box) => {
    box.addEventListener('click', bonk);
})


startBtn.addEventListener('click', startGame);

//setTimeOut -->  if we want to apply function to wait for some time and apply

// const scoreDisplay = document.querySelector('#score');
// const timeLeftDisplay = document.querySelector('#timeLeft');
// const startBtn = document.querySelector('#startBtn');
// const moles = document.querySelectorAll('.mole');
// const holes = document.querySelectorAll('.hole');





