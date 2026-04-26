const ROUNDS_COUNT = 5; // There are 5 total rounds played each game
const GUESS_TYPE_COUNT = 3; // There are 3 possibilities: rock, paper, or scissor
const MAX_ITERATIONS = 10;

// global variables
let UserScore = 0;
let ComputerScore = 0;

// Gets user input, and returns a number between 0 and 2, or null if it failed
function generateUserGuess()
{
    // Iterate with a limit as a safeguard
    for(let i = 0; i < MAX_ITERATIONS; i++)
    {
        // Try parse input and return numerical value
        switch(prompt("What's your input?", "'Rock', 'Paper', or 'Scissors'"))
        {
            case 'Rock':
                return 0;
            case 'Paper':
                return 1;
            case 'Scissors':
                return 2;
            default:
                alert("You've entered and unexpected input, please guess again");
        }
    }
    // Could not get an input
    return null; 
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

// Returns whether the round is resolved (winner has been declared)
function playRound()
{
    // Get inputs
    let userGuess = generateUserGuess();
    let computerGuess = generateComputerGuess();
    
    // Check whether round was a stalemate
    if(userGuess == computerGuess)
        return false;
    
    // Compare to find the winner
    let result = getWinner(userGuess, computerGuess);
    if(result === true)
    {
        // The user has won
        UserScore++;
        alert("You have won!");
        return true;
    }
    // The computer has won
    ComputerScore++;
    alert("You have lost!");
    return true;
}

function playGame()
{
    UserScore = 0;
    ComputerScore = 0;
    for(let round = 0; round < ROUNDS_COUNT; round++)
    {
        // Try resolve
        while(true)
        {
            // Resolve, or continue
            if(playRound())
                break;
            // Round resulted in a stalemate
            alert("You both guessed the same, try again!");
        }
    }
}

// Entry
while(true)
{
    // Reset
    playGame();
    // Display result
    alert(`Your score: ${UserScore}\nComputer score: ${ComputerScore}`);
    // Try stop
    if(prompt('Would you like to play again?', "'Yes', 'No'") === 'No')
        break;
}