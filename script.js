"use strict"

//  Constants
const options = ["rock", "paper", "scissors"];

const choices = document.querySelector("#choices");
const container = document.querySelector("#container");

const divRound = document.createElement("div");
const divScore = document.createElement("div");
const divResult = document.createElement("div");

const paragraphRound = document.createElement("p");
const paragraphScore = document.createElement("p");
const paragraphResult = document.createElement("p");

const victory = "You win 😁";
const lose = "You lose 🫣";

let score = [0, 0];

//  Main
divRound.id = "round";
divScore.id = "score";
divResult.id = "result";

paragraphScore.style["color"] = "white";

choices.addEventListener("click", game);

//  Functions
function game(event) {
    let player = getPlayerChoice(event);
    if(options.includes(player)) {
        let cpu = getComputerChoice();

        getResult(player, cpu);
    }

    paragraphScore.textContent = `${score[0]} | ${score[1]}`;

    if(score.includes(5)) {
        choices.classList.toggle("hidden");

        score[0] === 5
            ? paragraphResult.textContent = `${victory}`
            : paragraphResult.textContent = `${lose}`;
        
        divResult.append(paragraphResult);
        container.append(divResult);
    }
    divRound.append(paragraphRound);
    divScore.append(paragraphScore);
    

    container.append(divRound);
    container.append(divScore);
}

function getPlayerChoice(event) { return event.target.id; }

function getRandomInt(max) { return Math.floor(Math.random() * max); }

function getComputerChoice() { return options[getRandomInt(options.length)]; }

function getResult(player, cpu) {
    switch (player) {
        case options[0]:    // Rock
            switch (cpu) {
                case options[0]:    // Rock vs Rock = Draw
                    roundTie("Rock vs Rock");
                    break;
                case options[1]:    // Rock vs Paper = CPU
                    roundLost("Rock vs Paper");
                    break;; 
                case options[2]:    // Rock vs Scissors = Player
                    roundWin("Rock vs Scissors"); 
                    break;
            }
            break;
        case options[1]:    // Paper
            switch (cpu) {
                case options[0]:    // Paper vs Rock = Player
                    roundWin("Paper vs Rock"); 
                    break;  
                case options[1]:    // Paper vs Paper = Draw
                    roundTie("Paper vs Paper");
                    break; 
                case options[2]:    // Paper vs Scissors = CPU
                    roundLost("Paper vs Scissors");
                    break;
            }
            break;
        case options[2]:    // Scissors
            switch (cpu) {
                case options[0]:    // Scissors vs Rock = CPU 
                    roundLost("Scissors vs Rock");
                    break;  
                case options[1]:    // Scissors vs Paper = Player
                    roundWin("Scissors vs Paper"); 
                    break;   
                case options[2]:    // Scissors vs Scissors = Draw
                    roundTie("Scissors vs Scissors");
                    break;   
            }
            break;
    }
}

function roundWin(fight) {
    score[0]++;
    paragraphRound.textContent = `${fight}`;

    paragraphRound.style["color"] = "green";
}

function roundTie(fight) {
    paragraphRound.textContent = `${fight}`;

    paragraphRound.style["color"] = "white";
}

function roundLost(fight) {
    score[1]++;
    paragraphRound.textContent = `${fight}`;

    paragraphRound.style["color"] = "red";
}