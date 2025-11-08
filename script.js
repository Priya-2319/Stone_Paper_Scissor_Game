const choices = document.querySelectorAll(".choice");
const playerChoiceText = document.getElementById("player-choice");
const computerChoiceText = document.getElementById("computer-choice");
const resultText = document.getElementById("result");

const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");
const tieScore = document.getElementById("tie-score");

const resetBtn = document.getElementById("reset-btn");

let scores = { player: 0, computer: 0, tie: 0 };

function getComputerChoice() {
  const options = ["stone", "paper", "scissor"];
  return options[Math.floor(Math.random() * options.length)];
}

function decideWinner(player, computer) {
  if (player === computer) return "tie";

  const wins = {
    stone: "scissor",
    paper: "stone",
    scissor: "paper",
  };

  return wins[player] === computer ? "player" : "computer";
}

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const player = choice.getAttribute("data-choice");
    const computer = getComputerChoice();

    playerChoiceText.textContent = `You: ${player}`;
    computerChoiceText.textContent = `Computer: ${computer}`;

    const result = decideWinner(player, computer);

    if (result === "player") {
      resultText.textContent = "🎉 You Win!";
      scores.player++;
    } else if (result === "computer") {
      resultText.textContent = "🤖 Computer Wins!";
      scores.computer++;
    } else {
      resultText.textContent = "😐 It's a Tie!";
      scores.tie++;
    }

    playerScore.textContent = scores.player;
    computerScore.textContent = scores.computer;
    tieScore.textContent = scores.tie;
  });
});

resetBtn.addEventListener("click", () => {
  scores = { player: 0, computer: 0, tie: 0 };
  playerScore.textContent = 0;
  computerScore.textContent = 0;
  tieScore.textContent = 0;
  playerChoiceText.textContent = "You: —";
  computerChoiceText.textContent = "Computer: —";
  resultText.textContent = "Make your move!";
});
