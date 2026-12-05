let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScoreSpan = document.querySelector("#user-score");
const computerScoreSpan = document.querySelector("#computer-score");

const genComputerChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
};

const drawGame = () => {
  msg.innerText = "It's a tie! play again!";
  msg.style.backgroundColor = "#9f56a6";
};

const showWinner = (userWin) => {
  if (userWin) {
    userScore++;
    userScoreSpan.innerText = userScore;
    console.log("User wins!");
    msg.innerText = "You win!";
    msg.style.backgroundColor = "green";
  } else {
    computerScore++;
    computerScoreSpan.innerText = computerScore;
    console.log("Computer wins!");
    msg.innerText = "Computer wins!";
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("User chose: ", userChoice);
  const computerChoice = genComputerChoice();
  console.log("Computer chose: ", computerChoice);

  if (userChoice === computerChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock" && computerChoice === "paper") {
      userWin = false;
    } else if (userChoice === "paper" && computerChoice === "scissors") {
      userWin = false;
    } else if (userChoice === "scissors" && computerChoice === "rock") {
      userWin = false;
    }
    showWinner(userWin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
