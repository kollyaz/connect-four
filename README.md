# Frontend Mentor - Connect Four game solution

This is a solution to the [Connect Four game challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/connect-four-game-6G8QVH923s). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the game rules
- Play a game of Connect Four against another human player (alternating turns on the same computer)
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- See the discs animate into their position when a move is made
- Play against the computer

### Screenshot

![](./screenshots/screenshot-1.png)

![](./screenshots/screenshot-2.png)

![](./screenshots/screenshot-3.png)

![](./screenshots/screenshot-4.png)

![](./screenshots/screenshot-5.png)

### Links

- Live Site URL: [Connect Four](https://connect-four-game-gamma-one.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework

### What I learned

This project was a great exercise in building a full interactive game with React. Key learnings include:

**Component architecture** — I extracted reusable components (`ScoreCard`, `PauseMenu`, `GameScreen`) to keep the codebase DRY and maintainable:

```jsx
// Reusable ScoreCard eliminates duplicated markup
<ScoreCard icon={playerOne} label="Player 1" score={redScore} iconPosition="left" />
<ScoreCard icon={playerTwo} label="CPU" score={yellowScore} iconPosition="right" />
```

**Custom hooks** — Separating game logic (`useGameState`), timer logic (`useGameTimer`), and AI behavior (`useGameAI`) into custom hooks kept the main App component clean and focused on routing:

```js
const gameState = useGameState(gameMode);
const timer = useGameTimer(gameState.handleTimeout, isActive, gameState.isPaused);
const ai = useGameAI(isAITurn, gameMode);
```

**Minimax AI with Alpha-Beta Pruning** — Implementing a game AI that uses the minimax algorithm with alpha-beta pruning for strategic play, balanced with a random move probability to keep it beatable:

```js
const getAIMove = (board, aiPlayer, opponent) => {
  if (Math.random() < 0.45) {
    return validMoves[Math.floor(Math.random() * validMoves.length)];
  }
  return minimax(board, 2, -Infinity, Infinity, true, aiPlayer, opponent).col;
};
```

### Continued development

- Add online multiplayer support via WebSockets
- Implement difficulty levels for the AI (easy/medium/hard)
- Add sound effects and haptic feedback
- Persist game scores across sessions using localStorage

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
