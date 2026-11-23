"use strict"

const choices = ["rock", "paper", "scissors"];

game();

function getUserChoice() {
    return Window.prompt("Choose. \nRock, paper or scissors?").toLowerCase();
}

function getComputerChoice() {
    return Math.random(3);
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
                case choices[0]: return 0;  // Rock vs Rock = Tie
                case choices[1]: return 2;  // Rock vs Paper = CPU
                case choices[2]: return 1;  // Rock vs Scissors = Player
            }
        case choices[1]:    // Paper
            switch (cpu) {
                case choices[0]: return 1;  // Paper vs Rock = Player
                case choices[1]: return 0;  // Paper vs Paper = Tie
                case choices[2]: return 2;  // Paper vs Scissors = CPU
            }
        case choices[2]:    // Scissors
            switch (cpu) {
                case choices[0]: return 2;  // Scissors vs Rock = CPU
                case choices[1]: return 1;  // Scissors vs Paper = Player
                case choices[2]: return 0;  // Scissors vs Scissors = Tie
            }
    }
}

function game() {
    let player = getUserChoice();
    let cpu = getComputerChoice();

    if(verifyChoice(player)) {
        getResult(player, cpu);   // 1-Player Wins | 2-CPU Wins | 0-Tie 
    }
}