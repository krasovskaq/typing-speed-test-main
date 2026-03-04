import { testStates, setState, setTime, setTestText } from "./state.js";
import {
  DOMElements,
  activateButton,
  deactivateButton,
  hideOptionsList,
  renderHighScore,
  renderText,
  renderTime,
  showOptionsList,
  renderSelectButton,
} from "./dom.js";

import {
  handleBackspace,
  handleChar,
  clearCurrentChar,
  autoScroll,
} from "./typingText.js";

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
  const difficulty = testStates.settings.difficulty;
  const timeMode = testStates.settings.mode;
  const selectedButton = document.querySelector(
    `.info__settings-difficulty-button[data-value=${difficulty}]`,
  );
  const selectedMode = document.querySelector(
    `.info__settings-mode-button[data-value=${timeMode}]`,
  );

  activateButton(selectedButton);
  activateButton(selectedMode);
  renderSelectButton("difficulty", difficulty);
  renderSelectButton("mode", timeMode);
}

export function pickRandomText() {
  let difficulty =
    testStates.text.textByDifficulty[testStates.settings.difficulty];
  let randomIndex = Math.floor(
    Math.random() * testStates.settings.difficulty.length + 1,
  );
  let pickedText = testStates.text.raw;

  while (pickedText === difficulty[randomIndex].text) {
    randomIndex = Math.floor(
      Math.random() * testStates.settings.difficulty.length + 1,
    );
  }
  return difficulty[randomIndex].text;
}

export async function initApp() {
  const text = await loadText();
  testStates.text.textByDifficulty = await loadText();
  testStates.states.isNewScore = false;

  initializeSettings();
  setTime(testStates.settings.mode);

  let testText;
  if (testStates.states.isInit) {
    testText = setTestText();
  } else {
    testText = testStates.text.chars;
  }
  const score = loadHighScore();

  const difficulty = testStates.settings.difficulty;
  const time = testStates.settings.time;
  renderText(testText);
  renderHighScore(score);

  console.log(testStates.text.raw);
  console.log(testStates.text.chars);
  console.log(testText);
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
    testStates.settings.difficulty = value;
  } else if (type === "mode") {
    setTime(value);
    renderTime();
    testStates.settings.mode = value;
  }
}

function handleSettingsChange(e) {
  let button = e.target;
  if (button.tagName !== "BUTTON") {
    return;
  }
  let attribute = button.dataset.open;
  if (attribute == "false") {
    showOptionsList(button);
  } else {
    hideOptionsList(button);
  }

  // let select = e.target;
  // let selectedValue = e.target.value;
  // console.log(e.target.value);
  // if (e.target.getAttribute("name") === "difficulty") {
  //   setState(selectedValue, "difficulty");
  //   setTestText();
  //   renderText();
  // } else if (e.target.getAttribute("name") === "mode") {
  //   setState(selectedValue, "mode");
  //   setTime(selectedValue);
  //   renderTime();
  // }
}

function handleInputClick(e) {
  let label = e.target;
  let input = label.parentElement.querySelector(".info__settings-select-input");
  console.log(input);
  if (input) {
    console.log(input.getAttribute("value"));

    let type = input.getAttribute("name");
    let value = input.getAttribute("value");

    setState(type, value);
    renderSelectButton(type, value);
    if (type === "difficulty") {
      setTestText();
      renderText();
      hideOptionsList(DOMElements.selects[0]);
      testStates.settings.difficulty = value;
    } else if (type === "mode") {
      setTime(value);
      renderTime();
      hideOptionsList(DOMElements.selects[1]);
      testStates.settings.mode = value;
    }
  }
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

DOMElements.selects.forEach((button) =>
  button.addEventListener("click", (e) => handleSettingsChange(e)),
);

DOMElements.optionsInputs.forEach((input) =>
  input.addEventListener("click", (e) => handleInputClick(e)),
);

window.addEventListener("keydown", () => autoScroll());
window.addEventListener("resize", () => renderHighScore());
initApp();
