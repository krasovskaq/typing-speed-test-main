import { testStates } from "./state.js";

export const DOMElements = {
  personalBest: document.querySelector(".personal-best__scores"),
  info: document.querySelector(".info__settings"),
  selects: document.querySelectorAll(".info__settings-select--mobile"),
  difficulty: document.querySelector(".info__settings-difficulty"),
  mode: document.querySelector(".info__settings-mode"),
  start: document.querySelector(".modal-start"),
  testField: document.querySelector(".test__field"),
  timer: document.querySelector(".info__statistics-time"),
  modalStart: document.querySelector(".modal-start"),
  modalComplete: document.querySelector(".modal-complete"),
  modalCompleteIcon: document.querySelector(".modal-complete__logo-icon"),
  modalCompleteTitle: document.querySelector(".modal-complete__title"),
  modalCompleteParagraph: document.querySelector(".modal-complete__paragraph"),
  modalCompleteWpm: document.querySelector("[data-value='wpm-result'"),
  modalCompleteAccuracy: document.querySelector(
    "[data-value='accuracy-result'",
  ),
  modalCompleteCharacters: document.querySelector(
    "[data-value='characters-result'",
  ),
  modalCompleteButton: document.querySelector(".modal-complete__button"),
  personalBest: document.querySelector(".personal-best__scores"),
  restartButtons: document.querySelectorAll(".restart-button"),
};

export function activateButton(button) {
  button.classList.add(`info__button--selected`);
}

export function deactivateButton(value) {
  const button = DOMElements.info.querySelector(`[data-value=${value}]`);
  button.classList.remove(`info__button--selected`);
}

export function renderText() {
  return (DOMElements.testField.innerHTML = testStates.text.raw
    .split("")
    .map((element) => {
      if (!element.includes(","))
        return `<span class="test__char">${element}</span>`;
    })
    .join(""));
}

export function renderTime() {
  const value = testStates.settings.mode;
  if (value === "timed") {
    DOMElements.timer.innerText = "Time: 60";
    return;
  } else if (value === "passage") {
    DOMElements.timer.innerText = "Time: 0";
  }
}

export function renderHighScore() {
  if (window.innerWidth <= 500) {
    DOMElements.personalBest.innerHTML = `<h3 class="personal-best__scores">
                <span class="personal-best__scores-item">Best:</span> ${testStates.states.highScore} WPM
              </h3>`;
  } else {
    DOMElements.personalBest.innerHTML = `<h3 class="personal-best__scores">
                <span class="personal-best__scores-item">Personal Best:</span> ${testStates.states.highScore} WPM
              </h3>`;
  }
}
export function clearResults() {
  const wpmDisplay = document.querySelector(".info__statistics-wpm");
  const accuracyDisplay = document.querySelector(".info__statistics-accuracy");

  wpmDisplay.innerText = `WPM: 0`;
  accuracyDisplay.innerText = `Accuracy: 100`;
}
export function showResults(wpm, accuracy) {
  const wpmDisplay = document.querySelector(".info__statistics-wpm");
  const accuracyDisplay = document.querySelector(".info__statistics-accuracy");

  wpmDisplay.innerText = `WPM: ${wpm}`;
  accuracyDisplay.innerText = `Accuracy: ${accuracy}`;
}

export function showHighScore(score) {
  DOMElements.personalBest.innerText = `Personal best:${score} WPM`;
}
