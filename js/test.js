import { testStates } from "./state.js";
import { startTimer } from "./timer.js";
import { hideStartModal } from "./startModal.js";
import { DOMElements } from "./dom.js";
import { countResults } from "./countResults.js";
import { showResultModal } from "./resultModal.js";
import { checkAndSaveHighScore } from "./localStorage.js";
export function startTest() {
  testStates.session.isRunning = true;
  hideStartModal();
  startTimer();
  setInitialCursor();
}

function setInitialCursor() {
  const chars = DOMElements.testField.children;

  if (testStates.session.currentIndex === 0) {
    chars[0].classList.add("test__char--current-text");
  }
}

export function finishTest() {
  testStates.session.isRunning = false;
  testStates.session.endTime = Date.now();
  clearInterval(testStates.session.timerId);
  const { wpm, accuracy } = countResults();
  console.log(wpm);
  checkAndSaveHighScore(wpm);
  showResultModal(wpm, accuracy);

  //  RESTART
}
