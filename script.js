
let boxes = document.querySelectorAll('.box');

let resetButton = document.querySelector('#reset-button');
let newGameBtn = document.querySelector('#new-btn');

let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');

let turnText = document.querySelector('#turn-text');

let playerO = document.querySelector('#player-o');
let playerX = document.querySelector('#player-x');

let count = 0;

let turnO = true;


const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];


const updateTurn = () => {

    if (turnO) {

        turnText.innerText = "PLAYER O'S TURN";

        playerO.classList.add('active');
        playerX.classList.remove('active');

    } else {

        turnText.innerText = "PLAYER X'S TURN";

        playerX.classList.add('active');
        playerO.classList.remove('active');

    }

};


boxes.forEach((box) => {

    box.addEventListener('click', () => {

        if (turnO) {

            box.innerText = 'O';
            box.classList.add('o');

            turnO = false;

        } else {

            box.innerText = 'X';
            box.classList.add('x');

            turnO = true;

        }


        count++;


        box.disabled = true;

        updateTurn();


        let winnerFound = checkWinner();

        if (!winnerFound) {
            drawGame();
        }

    });

});

const resetGame = () => {

    turnO = true;

    count = 0;

    enableBoxes();

    msgContainer.classList.add('hide');

    updateTurn();

};


const disableBoxes = () => {

    for (let box of boxes) {

        box.disabled = true;

    }

};



const enableBoxes = () => {

    for (let box of boxes) {

        box.disabled = false;

        box.innerText = '';

        box.classList.remove('o', 'x');

    }

};



const showWinner = (winner) => {

    msg.innerText = `Winner is ${winner}`;

    msgContainer.classList.remove('hide');

    turnText.innerText = 'GAME OVER';

    disableBoxes();


    playerO.classList.remove('active');

    playerX.classList.remove('active');

};



const drawGame = () => {

    if (count === 9) {

        msg.innerText = 'Game is Draw!';

        msgContainer.classList.remove('hide');

        turnText.innerText = 'GAME OVER';

        disableBoxes();

        playerO.classList.remove('active');

        playerX.classList.remove('active');

    }

};


const checkWinner = () => {

    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;

        let pos2Val = boxes[pattern[1]].innerText;

        let pos3Val = boxes[pattern[2]].innerText;


        if (
            pos1Val !== '' &&
            pos2Val !== '' &&
            pos3Val !== ''
        ) {

            if (
                pos1Val === pos2Val &&
                pos2Val === pos3Val
            ) {

                showWinner(pos1Val);

                return true;

            }

        }

    }

    return false;

};


newGameBtn.addEventListener('click', resetGame);

resetButton.addEventListener('click', resetGame);
