let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns
const nextLabel = document.getElementById('next-lbl');
const gameOverLabel = document.getElementById('game-over-lbl');

//initalize the game by setting the value inside next-lbl to nextPlayer
//hint: you could use innerText for this 
nextLabel.innerText = nextPlayer;
gameOverLabel.innerHTML = '';

//This call will create the buttons needed for the gameboard.
createGameBoard()

function createGameBoard()
{
    // Programatically add a button with square brackets enclosing an empty space to each cell in the gameboard
    for (let cellIdx = 1; cellIdx <= 9; cellIdx++)
    {
        const cell = document.getElementById(`c${cellIdx}`);
        if (!cell)
        {
            continue;
        }

        const button = document.createElement('button');
        button.innerText = '[ ]';
        cell.innerHTML = '';
        cell.appendChild(button);
    }

    // Programatically add 'takeCell' as an event listener to all the buttons on the board
    let btns = document.querySelectorAll('#gameboard button');

    for (let i=0; i<btns.length; i++)
    {
        /*
            Assign an event listener to each of the buttons in btns.
            The event to listen for should be 'click'. You will need to pass 
            the event to takeCell. Review the slides for the trick on how to ]
            pass a parameter.
        */
        btns[i].addEventListener('click', (event) => takeCell(event));
    }
}

// This function will be used to respond to a click event on any of the board buttons.
function takeCell(event)
{
    /*
        When the button is clicked, the space inside its square brackets is replaced by the value in the nextPlayer before switching it
    */
    const button = event.target;
    button.innerText = button.innerText.replace(' ', nextPlayer);
    button.disabled = true;

    // Make sure the button is clickable only once (I didn't mention how to do that, look it up :) )

    nextPlayer = nextPlayer === 'X' ? 'O' : 'X';
    nextLabel.innerText = nextPlayer;

    // Check if the game is over
    if (isGameOver())
    {
        // let the label with the id 'game-over-lbl' display the words 'Game Over' inside <h1> element
        gameOverLabel.innerHTML = '<h1>Game Over</h1>';
    }

    // I'll leave declaring the winner for your intrinsic motivation, it's not required for this assignment 
}

function isGameOver()
{
    // This function returns true if all the buttons are disabled and false otherwise 
    const btns = document.querySelectorAll('#gameboard button');
    if (btns.length === 0)
    {
        return false;
    }

    for (let i = 0; i < btns.length; i++)
    {
        if (!btns[i].disabled)
        {
            return false;
        }
    }

    return true;
}
