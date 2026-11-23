"use strict"

const choices = ["rock", "paper", "scissors"];

function getUserChoice() {
    return Window.prompt("Choose. \nRock, paper or scissors?").toLowerCase();
}

function getComputerChoice() {
    return Math.random(3);
}