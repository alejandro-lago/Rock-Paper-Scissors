# Rock, Paper, Scissors

A small browser game built as part of [The Odin Project](https://www.theodinproject.com/) Foundations curriculum. Pick rock, paper, or scissors and play a round against the computer.

<p align="center">
  <img src="img/Rock.svg" alt="Rock" width="90" />
  <img src="img/Paper.svg" alt="Paper" width="90" />
  <img src="img/Scissor.svg" alt="Scissors" width="90" />
</p>

## About

This project was an exercise in wiring up a simple game loop with plain JavaScript:

- Random choice generation for the computer
- Comparing the player's pick against the computer's pick
- Handling all nine win/lose/draw outcomes

No frameworks, no build step — just HTML, CSS, and vanilla JS.

## Features

- Click-to-play interface with custom SVG icons
- Random computer opponent
- Full win/lose/draw logic for every matchup

## Tech Stack

- **HTML5** — semantic page structure
- **CSS3** — Flexbox layout and dark theme
- **JavaScript (ES6)** — game logic and DOM interaction

## Getting Started

Clone the repository and open `index.html` in your browser:

```bash
git clone git@github.com:alejandro-lago/Rock-Paper-Scissors.git
cd Rock-Paper-Scissors
```

That's it — there is no dependency to install and no server to start.

## Project Structure

```
Rock-Paper-Scissors/
├── index.html      # Page markup
├── style.css       # Layout and styling
├── script.js       # Game logic
└── img/            # SVG icons for the three choices
```

## What I Practiced

- Selecting and manipulating DOM elements
- Event handling and event delegation
- Organizing logic into small, single-purpose functions
- Working with arrays and `Math.random()`

## Roadmap

- [ ] Animate the transition between the choice screen and the result
- [ ] Show the computer's pick next to the player's pick
- [ ] Display the result on the page instead of in a browser dialog
- [ ] Add a scoreboard and a best-of-N mode

## Acknowledgements

Assignment and learning path by [The Odin Project](https://www.theodinproject.com/).

## Author

**Alejandro Lago**

- GitHub: [@alejandro-lago](https://github.com/alejandro-lago)
