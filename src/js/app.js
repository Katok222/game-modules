// src/js/app.js
import Game, { GameSavingData, readGameSaving as loadGame, writeGameSaving as saveGame } from './game.js';

const game = new Game();
game.start();

const saveData = new GameSavingData();
loadGame();
saveGame();
