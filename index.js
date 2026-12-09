function getComputerChoice() {
    const choice = ["rock", "paper", "scissors"];
    return choice[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
    let input = prompt("rock paper or scissors And check results in Console");
    return input.toLowerCase().trim(); //handle typo and cancel
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        console.log(`the human picked ${humanChoice}`);
        console.log(`the computer picked ${computerChoice}`);

        if (humanChoice === computerChoice) {
            console.log("Its a Tie");
            console.log("");
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            console.log(`You Win! ${humanChoice} beats ${computerChoice}`);
            console.log("");
            humanScore++;
        } else {
            console.log(`You Lose ${computerChoice} beats ${humanChoice}`);
            console.log("");
            computerScore++;
        }
    }



    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

    if (humanScore === computerScore) {
        console.log(`After 5 rounds its a Tie. You had ${humanScore} and computer had ${computerScore}. At least you did not lose.`)
    } else if (humanScore > computerScore) {
        console.log(`After 5 rounds You won. You had ${humanScore} and computer had ${computerScore}`)
    } else {
        console.log(`After 5 rounds You lost: you had ${humanScore} and computer had ${computerScore}. Next Time.q`)
    }

}


playGame()