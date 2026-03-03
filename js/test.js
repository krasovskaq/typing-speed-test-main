import { testStates, clearStats } from "./state.js";
import { startTimer, stopTimer } from "./timer.js";
import { showStartModal, hideStartModal } from "./startModal.js";
import {
  DOMElements,
  renderTime,
  clearResults,
  toggleBlur,
  toggleRestartPanel,
} from "./dom.js";
import { countResults } from "./countResults.js";
import { showResultModal, hideResultModal } from "./resultModal.js";
import { checkAndSaveHighScore } from "./localStorage.js";
import { setInitialCursor, clearChars } from "./typingText.js";
export function startTest() {
  testStates.session.isRunning = true;
  toggleRestartPanel();
  toggleBlur();
  hideStartModal();
  startTimer();
  setInitialCursor();
}

export function finishTest() {
  stopTimer();

  const { wpm, accuracy } = countResults();

  checkAndSaveHighScore(wpm);
  showResultModal(wpm, accuracy);
}

export function restartTest() {
  if (
    !DOMElements.modalComplete.classList.contains("modal-complete--disabled")
  ) {
    hideResultModal();
  }

  stopTimer();

  clearStats();
  clearResults();

  clearChars();

  renderTime();
  showStartModal();
  toggleBlur();
  toggleRestartPanel();
}
