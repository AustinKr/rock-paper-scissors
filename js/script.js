const ROUNDS_COUNT = 5; // There are 5 total rounds played each game
const GUESS_TYPE_COUNT = 3; // There are 3 possibilities: rock, paper, or scissor
const MAX_ITERATIONS = 10;

// global variables
let UserScore = 0;
let ComputerScore = 0;

function displayContent(selector, content)
{
    let element = document.querySelector(selector);
    element.classList.remove("final-result-color");
    element.textContent = content;
    return element;
}

// Returns a random number between 0 and 2
function generateComputerGuess()
{
    return Math.floor(Math.random() * GUESS_TYPE_COUNT);
}
// Determines whether userA has beaten userB based on the given code values
function getWinner(userA, userB)
{
    // Winning cases for userA
    let rock = userA === 0 && userB == 2; // rock beats scissors
    let paper = userA === 1 && userB == 0; // paper beats rock
    let scissors = userA === 2 && userB == 1; // scissors beats paper
    return rock || paper || scissors;
}
// Returns result of the round 
function playRound(userGuess)
{
    let computerGuess = generateComputerGuess();
    
    // Check whether round was a stalemate
    if(userGuess == computerGuess)
        return -1;

    // Compare to find the winner
    let result = getWinner(userGuess, computerGuess);
    if(result === true)
    {
        // The user has won
        UserScore++;
        return 1;
    }
    // The computer has won
    ComputerScore++;
    return 0;
}

function parseTextInput(text)
{
    switch(text)
    {
        case 'Rock':
            return 0;
        case 'Paper':
            return 1;
        case 'Scissors':
            return 2;
    }

    return -1;
}

function ResetGame()
{
    let finalResult = "The game was a stalemate";
    if(UserScore > ComputerScore)
        finalResult = "You have won the game!";
    else if(ComputerScore > UserScore)
        finalResult = "You have lost the game";
    displayContent("#result-display", finalResult)
        .classList.add("final-result-color");

    UserScore = 0;
    ComputerScore = 0;
}

// Entry point
let container = document.querySelector(".buttons-container");
container.addEventListener("click", (event) => {
    let input = parseTextInput(event.target.textContent);
    let result = playRound(input);
    switch(result)
    {
        case 0:
            displayContent("#result-display", "You have lost");
            break;
        case 1:
            displayContent("#result-display", "You have won");
            break;
        default:
            displayContent("#result-display", "You both guessed the same, try again!");
    }
    
    displayContent("#score-display", UserScore.toString() + ":" + ComputerScore.toString());

    if(ComputerScore + UserScore == ROUNDS_COUNT)
        ResetGame();
});