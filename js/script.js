const GUESS_TYPE_COUNT = 3; // There are 3 possibilities: rock, paper, or scissor
const MAX_ITERATIONS = 10;

// Gets user input, and returns a number between 0 and 2, or null if it failed
function generateUserGuess()
{
    for(let i = 0; i < MAX_ITERATIONS; i++)
    {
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

function PlayRound()
{
    
}

console.log(generateUserGuess());