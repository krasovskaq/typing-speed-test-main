import { testStates, setState, setTime, setTestText } from "./state.js";
import {
  DOMElements,
  activateButton,
  deactivateButton,
  renderText,
  renderTime,
  showHighScore,
} from "./dom.js";

import { handleBackspace, handleChar, clearCurrentChar } from "./typingText.js";

import { startTest, restartTest } from "./test.js";

import { loadHighScore } from "./localStorage.js";

let request = "./data.json";

//  INITIALIZE

async function loadText() {
  try {
    const response = await fetch(request);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
  }
}

function initializeSettings() {
  const selectedButton = document.querySelector(
    `.info__settings-difficulty-button[data-value="easy"]`,
  );
  const selectedMode = document.querySelector(
    `.info__settings-mode-button[data-value="timed"]`,
  );
  activateButton(selectedButton);
  activateButton(selectedMode);
}

export function pickRandomText() {
  return testStates.text.textByDifficulty[testStates.settings.difficulty][
    Math.floor(Math.random() * testStates.settings.difficulty.length + 1)
  ].text;
}

async function initApp() {
  const text = await loadText();
  testStates.text.textByDifficulty = await loadText();

  initializeSettings();
  setTime(testStates.settings.mode);

  const score = loadHighScore();
  showHighScore(score);

  const testText = setTestText();
  renderText(testText);
  handleResize();
}

// ===== EVENTS =====

// EVENTS FUNCTIONS

function handleKeyPress(e) {
  if (!testStates.session.isRunning) return;

  const key = e.key;
  const chars = DOMElements.testField.children;
  let index = testStates.session.currentIndex;

  clearCurrentChar(chars, index);

  if (key === "Backspace") {
    handleBackspace(chars);
  } else {
    handleChar(chars, key);
  }

  const newIndex = testStates.session.currentIndex;

  if (chars[newIndex]) {
    chars[newIndex].classList.add("test__char--current-text");
  }
}

function handleSettingsClick(e) {
  let button = e.target;
  if (button.tagName !== "BUTTON") {
    return;
  }
  const { type, value } = button.dataset;
  deactivateButton(testStates.settings[type]);
  setState(value, type);
  activateButton(button);
  if (type === "difficulty") {
    setTestText();
    renderText();
  } else if (type === "mode") {
    setTime(value);
    renderTime();
  }
}

function handleSettingsChange(e) {
  let select = e.target;
  let selectedValue = e.target.value;
  console.log(e.target.value);
  if (e.target.getAttribute("name") === "difficulty") {
    setState(selectedValue, "difficulty");
    setTestText();
    renderText();
  } else if (e.target.getAttribute("name") === "mode") {
    setState(selectedValue, "mode");
    setTime(selectedValue);
    renderTime();
  }
}

function handleResize() {
  if (window.innerWidth <= 500) {
    DOMElements.personalBest.innerHTML = `<h3 class="personal-best__scores">
              <span class="personal-best__scores-item">Best:</span> WPM
            </h3>`;
  } else {
    DOMElements.personalBest.innerText = `<h3 class="personal-best__scores">
              <span class="personal-best__scores-item">Personal Best:</span> WPM
            </h3>`;
  }
  //  to init/ render fun
}
document.addEventListener("keydown", handleKeyPress);

DOMElements.info.addEventListener("click", handleSettingsClick);

DOMElements.start.addEventListener("click", (e) => {
  startTest();
  document.activeElement.blur();
});

DOMElements.restartButtons.forEach((button) =>
  button.addEventListener("click", () => restartTest()),
);

DOMElements.selects.forEach((element) =>
  element.addEventListener("change", (e) => handleSettingsChange(e)),
);

window.addEventListener("resize", () => handleResize());
initApp();
