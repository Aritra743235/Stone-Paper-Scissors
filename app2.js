let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll('.choice'); 
let msg = document.querySelector('#msg');
let uScore = document.querySelector('#user-score');
let cScore = document.querySelector('#comp-score');
let button = document.querySelector('#resetBtn');

const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = 'Game was Draw. Play again.';
    msg.style.backgroundColor = '#081b31';
};

const showwinner = (userWin, userChoice, compChoice) => {
     if (userWin) {
        userScore++;
        uScore.innerText = userScore;
        msg.innerText = `You won! Your ${userChoice} beats ${compChoice}.`
        msg.style.backgroundColor = 'green';
     } else {
        compScore++;
        cScore.innerText = compScore;
        msg.innerText = `You lost. Your ${compChoice} beats ${userChoice}.`
        msg.style.backgroundColor = 'red';
     };
};

const playGame = (userChoice) => {
       const compChoice = genCompChoice();

      if (userChoice === compChoice) {
          drawGame();
      } else {
        let userWin = true;
        if (userChoice === 'rock') {
            userWin = compChoice === 'paper' ? false : true;
        } else if (userChoice === 'paper') {
            userWin = compChoice === 'scissors' ? false : true;
        } else {
            userWin = compChoice === 'rock' ? false : true;
        };

        showwinner(userWin, userChoice, compChoice);
      };
};

choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice= choice.getAttribute('id');
        playGame(userChoice);
    });
});

const resetGame = () => {
    userScore = 0;
    compScore = 0;
    uScore.innerText = userScore;
    cScore.innerText = compScore;
    msg.innerText = "Game reset. Play again.";
    msg.style.backgroundColor = "#081b31";
};

button.addEventListener("click", resetGame);

