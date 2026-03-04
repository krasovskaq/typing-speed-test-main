import { testStates } from "./state.js";

export function checkAndSaveHighScore(score) {
  let highScore = loadHighScore();
  if (highScore != 0 && testStates.states.isFirstGame === true) {
    testStates.states.isFirstGame = false;
  }

  if (score <= highScore) return;

  testStates.states.isNewScore = true;
  saveHighScore(score);
}
function saveHighScore(score) {
  localStorage.setItem("highScore", JSON.stringify(score));
}

export function loadHighScore() {
  const data = localStorage.getItem("highScore") ?? 0;
  console.log(data);
  return (testStates.states.highScore = JSON.parse(data) ?? 0);
}
