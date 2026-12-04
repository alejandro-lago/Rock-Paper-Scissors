"use strict"

//  Constants
const options = ["rock", "paper", "scissors"];

const choices = document.querySelector("#choices");

const rockInp = document.querySelector("#rock");
const paperInp = document.querySelector("#paper");
const scissorInp = document.querySelector("#scissor");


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

function verifyChoice(choice) {
    switch (choice) {
        case options[0]:
        case options[1]:
        case options[2]:
            return true;
        default:
            return false;
    }
}

function getResult(player, cpu) {
    switch (player) {
        case options[0]:    // Rock
            switch (cpu) {
                case options[0]:    // Rock vs Rock = Draw
                    window.alert("Rock vs Rock\nDraw");  
                    break;
                case options[1]:    // Rock vs Paper = CPU
                    window.alert("Rock vs Paper\nYou Lose");  
                    break;; 
                case options[2]:    // Rock vs Scissors = Player
                    window.alert("Rock vs Scissors\nYou Win");  
                    break;
            }
            break;
        case options[1]:    // Paper
            switch (cpu) {
                case options[0]:    // Paper vs Rock = Player
                    window.alert("Paper vs Rock\nYou Win");  
                    break;  
                case options[1]:    // Paper vs Paper = Draw
                    window.alert("Paper vs Paper\nDraw");
                    break; 
                case options[2]:    // Paper vs Scissors = CPU
                    window.alert("Paper vs Scissors\nYou Lose");
                    break;
            }
            break;
        case options[2]:    // Scissors
            switch (cpu) {
                case options[0]:    // Scissors vs Rock = CPU 
                    window.alert("Scissors vs Rock\nYou Lose");
                    break;  
                case options[1]:    // Scissors vs Paper = Player
                    window.alert("Scissors vs Paper\nYou Win");
                    break;   
                case options[2]:    // Scissors vs Scissors = Draw
                    window.alert("Scissors vs Scissors\nDraw");
                    break;   
            }
            break;
    }
}

function game(event) {
    let player = getPlayerChoice(event);
    if(options.includes(player)) {
        let cpu = getComputerChoice();

        /*if(verifyChoice(player)) {
            getResult(player, cpu); 
        } else {
            window.alert("Incorrect choice");
        }*/

        getResult(player, cpu); 
    }
}