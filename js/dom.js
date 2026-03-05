import { testStates } from "./state.js";

export const DOMElements = {
  personalBest: document.querySelector(".personal-best__scores"),
  info: document.querySelector(".info__settings"),
  selects: document.querySelectorAll(".info__settings-select--mobile"),
  difficultySelectors: document.querySelectorAll(".info__settings--mobile"),
  difficulty: document.querySelector(".info__settings-difficulty"),
  optionsInputs: document.querySelectorAll(".info__settings-select-label"),
  options: document.querySelectorAll(".info__settings-select-options"),
  mode: document.querySelector(".info__settings-mode"),
  start: document.querySelector(".modal-start"),
  testField: document.querySelector(".test__field"),
  restartPanel: document.querySelector(".test__restart-panel--disabled"),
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
    .map((element, index) => {
      if (!element.includes(","))
        return `<span class="test__char" id="char-${index}">${element}</span>`;
    })
    .join(""));
}

export function renderTime() {
  const value = testStates.settings.mode;
  if (value === "timed") {
    DOMElements.timer.innerHTML = `Time: <span class="info__statistics-span">0:60</span>`;
    return;
  } else if (value === "passage") {
    DOMElements.timer.innerHTML = `Time: <span class="info__statistics-span">0:00</span>
    `;
  }
}

export function renderTimer(time) {
  let minutes = 0;
  let seconds = 0;
  if (time <= 60) {
    minutes = 0;
    seconds = time.toString().padStart(2, "0");
  } else {
    minutes = Math.floor(time / 60);
    seconds = (time % 60).toString().padStart(2, "0");
  }
  DOMElements.timer.innerHTML = `Time: <span class="info__statistics-span text-yellow">${minutes}:${seconds}</span>`;
}
export function renderHighScore(score) {
  if (window.innerWidth <= 500) {
    DOMElements.personalBest.innerHTML = `<span class="personal-best__scores-item">Best: </span> ${score ?? 0} WPM`;
  } else {
    DOMElements.personalBest.innerHTML = `<span class="personal-best__scores-item">Personal Best: </span> ${score ?? 0} WPM`;
  }
}
export function clearResults() {
  const wpmDisplay = document.querySelector(".info__statistics-wpm");
  const accuracyDisplay = document.querySelector(".info__statistics-accuracy");

  wpmDisplay.innerHTML = `WPM: <span class="info__statistics-span">0</span>`;
  accuracyDisplay.innerHTML = `Accuracy: <span class="info__statistics-span">100%</span>`;
}
export function showResults(wpm, accuracy) {
  const wpmDisplay = document.querySelector(".info__statistics-wpm");
  const accuracyDisplay = document.querySelector(".info__statistics-accuracy");

  wpmDisplay.innerHTML = `WPM:  <span class="info__statistics-span">${wpm}</span>`;
  accuracyDisplay.innerHTML = `Accuracy: <span class="info__statistics-span text-red">${accuracy}%</span>`;
}

export function showOptionsList(button) {
  button.setAttribute("data-open", "true");
  let type = button.dataset.type;
  if (type === "difficulty") {
    DOMElements.options[0].classList.remove(
      "info__settings-select-options--disabled",
    );
  } else {
    DOMElements.options[1].classList.remove(
      "info__settings-select-options--disabled",
    );
  }

  // img rotate 90
}

export function hideOptionsList(button) {
  button.setAttribute("data-open", "false");
  let type = button.dataset.type;
  if (type === "difficulty") {
    DOMElements.options[0].classList.add(
      "info__settings-select-options--disabled",
    );
  } else {
    DOMElements.options[1].classList.add(
      "info__settings-select-options--disabled",
    );
  }

  // img rotate 0
}

export function toggleBlur() {
  DOMElements.testField.classList.toggle("test__field--blurry");
}

export function toggleRestartPanel() {
  DOMElements.restartPanel.classList.toggle("test__restart-panel--disabled");
}

export function renderSelectButton(type, value) {
  if (type === "difficulty") {
    DOMElements.selects[0].innerHTML = `
    <p class="info__settings-difficulty-selected">${value.slice(0, 1).toUpperCase() + value.slice(1)}</p>
    <img class="info__settings-difficulty-arrow" src="assets/images/icon-down-arrow.svg" alt="down-arrow-icon">
     `;
  } else {
    DOMElements.selects[1].innerHTML = `
    <p class="info__settings-time-selected">${value.slice(0, 1).toUpperCase() + value.slice(1)}</p>
    <img class="info__settings-time-arrow" src="assets/images/icon-down-arrow.svg" alt="down-arrow-icon">
     `;
  }
}

export function disableSettingsButtons() {
  DOMElements.selects[0].setAttribute("disabled", true);
  DOMElements.selects[1].setAttribute("disabled", true);
  DOMElements.mode
    .querySelectorAll("button")
    .forEach((button) => button.setAttribute("disabled", true));
  DOMElements.difficulty
    .querySelectorAll("button")
    .forEach((button) => button.setAttribute("disabled", true));
}

export function enableSettingsButtons() {
  DOMElements.selects[0].removeAttribute("disabled");
  DOMElements.selects[1].removeAttribute("disabled");
  DOMElements.mode
    .querySelectorAll("button")
    .forEach((button) => button.removeAttribute("disabled"));
  DOMElements.difficulty
    .querySelectorAll("button")
    .forEach((button) => button.removeAttribute("disabled"));
}
