const container = document.querySelector("#container")
const rock = document.querySelector("#rock")
const paper = document.querySelector("#paper")
const scissors = document.querySelector("#scissors")


const div = document.createElement("div")
container.appendChild(div)
const para1 = document.createElement("h3")
const para2 = document.createElement("h3")
const para3 = document.createElement("h3")
const para4 = document.createElement("h3")
const para5 = document.createElement("h2")
const restartButton = document.createElement("button");


function getComputerChoice() {
    const choice = ["rock", "paper", "scissors"];
    return choice[Math.floor(Math.random() * 3)];
}

let humanScore = 0;
let computerScore = 0;
let tie = 0;
let gameOver = false;

function score() {
    para5.innerHTML = `
    <span>You: ${humanScore}</span>
    <span>Computer: ${computerScore}</span>
    <span>Tie: ${tie}</span>
`;
    div.appendChild(para5)
}

function restart() {
    restartButton.textContent = "Play Again";
    div.appendChild(restartButton)
    restartButton.addEventListener("click", function () {
        location.reload();
    });
}

function game() {
    gameOver = true;
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
}

function playRound(humanChoice, computerChoice) {
    if (gameOver) return;

    para1.textContent = `You picked ${humanChoice}`;
    div.appendChild(para1)
    para2.textContent = `Computer picked ${computerChoice}`;
    div.appendChild(para2)

    if (humanChoice === computerChoice) {
        para3.textContent = "Its a Tie";
        div.appendChild(para3)
        tie++;
        score()
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        para3.textContent = `You Win! ${humanChoice} beats ${computerChoice}`;
        div.appendChild(para3)
        humanScore++;
        score()
    } else {
        para3.textContent = `You Lose ${computerChoice} beats ${humanChoice}`;
        div.appendChild(para3)
        computerScore++;
        score()
    }

    if (humanScore === 5) {
        game()
        para4.textContent = `You Win. You had ${humanScore} and computer had ${computerScore}. `
        div.appendChild(para4)
        restart()
    } else if (computerScore === 5) {
        game()
        para4.textContent = `You Lose. You had ${humanScore} and computer had ${computerScore}`
        div.appendChild(para4)
        restart()
    }
}

rock.addEventListener("click", function () {
    playRound("rock", getComputerChoice())
})
paper.addEventListener("click", function () {
    playRound("paper", getComputerChoice())
})
scissors.addEventListener("click", function () {
    playRound("scissors", getComputerChoice())
})

