let rockBtn = document.getElementById("rock");
let paperBtn = document.getElementById("paper");
let scissorsBtn = document.getElementById("scissors");

// Score elements
let userScoreEl = document.getElementById("user-score");
let compScoreEl = document.getElementById("comp-score");
let resultMsg = document.getElementById("result-msg");

// Scores
let userScore = 0;
let compScore = 0;

// Function to get computer choice
function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3); // 0, 1, or 2
  if (randomNumber === 0) {
    return "rock";
  } else if (randomNumber === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

// Function to play one round
function playRound(userChoice) {
  let computerChoice = getComputerChoice();
  let winner = "";

  // Compare choices
  if (userChoice === computerChoice) {
    winner = "tie";
  } else if (userChoice === "rock" && computerChoice === "scissors") {
    winner = "user";
  } else if (userChoice === "paper" && computerChoice === "rock") {
    winner = "user";
  } else if (userChoice === "scissors" && computerChoice === "paper") {
    winner = "user";
  } else {
    winner = "computer";
  }

  // Update scores and result message (only once per click)
  if (winner === "user") {
    userScore++;
    resultMsg.innerText =
      "You win! " + userChoice + " beats " + computerChoice;
  } else if (winner === "computer") {
    compScore++;
    resultMsg.innerText =
      "You lose! " + computerChoice + " beats " + userChoice;
  } else {
    resultMsg.innerText = "It's a tie!";
  }

  // Update the score display
  userScoreEl.innerText = userScore;
  compScoreEl.innerText = compScore;
}

// Add click events
rockBtn.addEventListener("click", function () {
  playRound("rock");
});

paperBtn.addEventListener("click", function () {
  playRound("paper");
});

scissorsBtn.addEventListener("click", function () {
  playRound("scissors");
});
