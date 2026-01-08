// src/js/game.js
import Character from './domain.js';

export default class Game {
  start() {
    console.log('game started');
  }
}

export class GameSavingData {
  constructor() {
    this.data = {};
  }
}

export function readGameSaving() {
  console.log('reading game saving');
}

export function writeGameSaving() {
  console.log('writing game saving');
}
