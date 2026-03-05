import { initApp } from "./main.js";
import { testStates, clearStats } from "./state.js";
import { startTimer, stopTimer } from "./timer.js";
import { showStartModal, hideStartModal } from "./startModal.js";
import {
  DOMElements,
  renderTime,
  clearResults,
  toggleBlur,
  toggleRestartPanel,
  renderHighScore,
  disableSettingsButtons,
  enableSettingsButtons,
  hideOptionsList,
} from "./dom.js";
import { countResults } from "./countResults.js";
import { showResultModal, hideResultModal } from "./resultModal.js";
import { checkAndSaveHighScore, loadHighScore } from "./localStorage.js";
import { setInitialCursor, clearChars, scrollToTop } from "./typingText.js";
export function startTest() {
  testStates.session.isRunning = true;

  // if mobile ?  {
  hideOptionsList(DOMElements.selects[0]);
  hideOptionsList(DOMElements.selects[1]);
  // }
  disableSettingsButtons();
  toggleRestartPanel();
  toggleBlur();
  hideStartModal();
  startTimer();
  setInitialCursor();
}

export function finishTest() {
  const { wpm, accuracy } = countResults();

  checkAndSaveHighScore(wpm);
  stopTimer();
  showResultModal(wpm, accuracy);
  let score = loadHighScore();
  console.log(wpm, accuracy);
  renderHighScore(score);
  paintAccuracy();
  paintTimer();
}

export function restartTest() {
  testStates.states.isInit = false;
  if (
    !DOMElements.modalComplete.classList.contains("modal-complete--disabled")
  ) {
    hideResultModal();
    initApp();
  }

  stopTimer();

  clearStats();
  clearResults();

  clearChars();

  renderTime();

  showStartModal();
  toggleBlur();
  toggleRestartPanel();
  scrollToTop();
  enableSettingsButtons();
}
