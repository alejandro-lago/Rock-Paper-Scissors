"use strict"

//  Constants
const choices = ["rock", "paper", "scissors"];

//  Main
game();

//  Functions
function getPlayerChoice() {
    return window.prompt("Choose. \nRock, paper or scissors?").toLowerCase();
}

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    return choices[getRandomInt(choices.length)];
}

function verifyChoice(choice) {
    switch (choice) {
        case choices[0]:
        case choices[1]:
        case choices[2]:
            return true;
        default:
            return false;
    }
}

function getResult(player, cpu) {
    switch (player) {
        case choices[0]:    // Rock
            switch (cpu) {
                case choices[0]:    // Rock vs Rock = Draw
                    window.alert("Rock vs Rock\nDraw");  
                    break;
                case choices[1]:    // Rock vs Paper = CPU
                    window.alert("Rock vs Paper\nYou Lose");  
                    break;; 
                case choices[2]:    // Rock vs Scissors = Player
                    window.alert("Rock vs Scissors\nYou Win");  
                    break;
            }
            break;
        case choices[1]:    // Paper
            switch (cpu) {
                case choices[0]:    // Paper vs Rock = Player
                    window.alert("Paper vs Rock\nYou Win");  
                    break;  
                case choices[1]:    // Paper vs Paper = Draw
                    window.alert("Paper vs Paper\nDraw");
                    break; 
                case choices[2]:    // Paper vs Scissors = CPU
                    window.alert("Paper vs Scissors\nYou Lose");
                    break;
            }
            break;
        case choices[2]:    // Scissors
            switch (cpu) {
                case choices[0]:    // Scissors vs Rock = CPU 
                    window.alert("Scissors vs Rock\nYou Lose");
                    break;  
                case choices[1]:    // Scissors vs Paper = Player
                    window.alert("Scissors vs Paper\nYou Win");
                    break;   
                case choices[2]:    // Scissors vs Scissors = Draw
                    window.alert("Scissors vs Scissors\nDraw");
                    break;   
            }
            break;
    }
}

function game() {
    let player = getPlayerChoice();
    let cpu = getComputerChoice();

    if(verifyChoice(player)) {
        getResult(player, cpu); 
    } else {
        window.alert("Incorrect choice");
    }
}