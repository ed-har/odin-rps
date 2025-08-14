function getComputerChoice() {
    const randomNumber = Math.random();
    if (randomNumber < 0.33) return "rock";
    if (randomNumber < 0.66) return "paper";
    return "scissor";
}

function playRound(playerChoice, computerChoice) {
    const result = document.querySelector("#result");
    if (playerChoice == computerChoice) {
        result.textContent = "Draw!";
        return "draw";
    };
    let playerHasWon = (
        playerChoice == "rock" && computerChoice == "scissor"
        || playerChoice == "paper" && computerChoice == "rock"
        || playerChoice == "scissor" && computerChoice == "paper");
    if (playerHasWon) {
        result.textContent = `You win! ${playerChoice} beats ${computerChoice}.`;
    } else {
        result.textContent = `You lose! ${computerChoice} beats ${playerChoice}.`;
    }
    return playerHasWon;
}

const gamePoint = 3;
let playerScore = 0;
let computerScore = 2;

function updateScore(roundResult) {
    if (roundResult === 'draw') return;
    if (roundResult === 'game-end') {
        playerScore = 0;
        computerScore = 0;
    } else {
        roundResult ? playerScore++ : computerScore++;
    }
    document.querySelector("#player-score > span").textContent = playerScore;
    document.querySelector("#computer-score > span").textContent = computerScore;
};

function checkGameEnd() {
    const resultNode = document.querySelector("#result");
    const hasGameEnd = playerScore === gamePoint || computerScore === gamePoint;
    if (playerScore === gamePoint) {
        resultNode.textContent = "You won the game!";
    } else if (computerScore == gamePoint) {
        resultNode.textContent = "You lost the game :(";
    }
    if (hasGameEnd) toggleButton();
};

function handleChoice(e) {
    const playerChoice = e.target.textContent.toLowerCase();
    const roundResult = playRound(playerChoice, getComputerChoice());
    updateScore(roundResult);
    checkGameEnd();
};

function handleRestart() {
    updateScore("game-end");
    toggleButton();
}

function toggleButton() {
    document.querySelector("#player-choice").classList.toggle("hidden")
    document.querySelector("#restart").classList.toggle("hidden")
}

const choiceClick = document.querySelector("#player-choice");
choiceClick.addEventListener("click", (e) => handleChoice(e));

const restartClick = document.querySelector("#restart");
restartClick.addEventListener("click", (e) => handleRestart(e));