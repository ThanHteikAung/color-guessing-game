var COLORS_ARRAY = ['blue', 'cyan', 'gold',
    'gray', 'green', 'magenta', 'orange', 'red', 'white', 'yellow'
];
var guessCount = 0;

function runGame() {
    let guess = " ";
    let correct = false;
    const targetIndex = Math.floor(Math.random() * COLORS_ARRAY.length);
    const target = COLORS_ARRAY[targetIndex];

    do {
        guess = prompt('I am thinking of one of these colors:\n\n'
            + COLORS_ARRAY.join(", ") + '\n\nWhat color am I thinking of?\n');
        if (guess !== null) {
            if (checkGuess(guess, target) === true) {
                break;
            }
        } else {
            alert("The game has been aborted.")
            break;
        }

    } while (correct === false);



}

function checkGuess(guess, target) {
    let correct = false;
    guessCount++
    if (COLORS_ARRAY.includes(guess)) {
        if (guess === target) {
            alert("Congratuations! You have guessed the color!\n\n" +
                "It took you " + guessCount + " guesses to finish the game!\n\n" +
                "Hit OK to see the color in the background");
            document.body.style.background = guess;
            return true;
        } else if (guess > target) {
            alert("Sorry,your guess is incorrect.\n\n" +
                "Hint:your color is alphabetically higher than mine.\n\n" +
                "Please try again"
            );
        } else {
            alert("Sorry,your guess is incorrect.\n\n" +
                "Hint:your color is alphabetically lower than mine.\n\n" +
                "Please try again"
            );
        }
    } else {
        alert("sorry, I don't recognize your color\n\nPlease try again")
    }
}