"use strict"

//  Constants
const options = ["rock", "paper", "scissors"];

const choices = document.querySelector("#choices");
const results = document.querySelector("#result");

const rockInp = document.querySelector("#rock");
const paperInp = document.querySelector("#paper");
const scissorInp = document.querySelector("#scissor");

const result = document.createElement("p");

const victory = "You win 😁";
const lose = "You lose 🫣";
const tie = "Tie 🦗";

//  Main
choices.addEventListener("click", game);

//  Functions
function getPlayerChoice(event) {
    return event.target.id;
}

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    return options[getRandomInt(options.length)];
}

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
    result.textContent = `${fight} : ${victory}`;
    result.style["color"] = "green";
    results.append(result);
}

function roundTie(fight) {
    result.textContent = `${fight} : ${tie}`;
    result.style["color"] = "white";
    results.append(result);
}

function roundLost(fight) {
    result.textContent = `${fight} : ${lose}`;
    result.style["color"] = "red";
    results.append(result);
}

function game(event) {
    let player = getPlayerChoice(event);
    if(options.includes(player)) {
        let cpu = getComputerChoice();

        getResult(player, cpu); 
    }
}