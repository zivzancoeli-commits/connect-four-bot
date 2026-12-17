# Connect Four Bot

## What it is
It's Connect Four but with a bot you play against. It looks ahead a certain number of moves and assigns each choice a score based on where it can lead. You can change the difficulty and easy mode has a tendency to choose the middle due to a bias on the score ranking.

## How to play
1. Go to https://zivzancoeli-commits.github.io/connect-four-bot/
2. Choose a difficulty
3. Make a move
4. Win (or lose)
5. Reset it with the reset button

## How to change the difficulty
The difficulty is chosen based on the number of moves it looks ahead so to change it press F12 which should open up the console, then type difficulty = 1;, or more, for it to look only one move ahead and 12 for it to look 12 moves ahead. Easy is 3 moves ahead, medium is 5, and hard is 8. The amount of moves it has to calculate is 7 to the power of the moves it looks ahead so the further it looks ahead the longer it takes to play. It doesn't have GPU acceleration due to my lack of GPU and coding skill so it takes a while to calculate.

## How to win
If you can't beat it then watch it for setting up diagonals which it does a lot more than other moves, it prefers the center due to the bias so abuse it and make it appear to be a better move in the center when it really sets you up for the win, and lastly, it has the tendency to not notice diagonal wins for the player making it the best option for you so set up lots of diagonal attacks.
