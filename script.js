let request = "./data.json";

// ===== STATE =====

const testStates = {
  settings: {
    time: 60,
    difficulty: "easy",
    mode: "timed",
  },

  session: {
    isRunning: false,
    currentIndex: 0,
    startTime: 0,
    endTime: 0,
    timerId: null,
  },

  text: {
    raw: "",
    chars: [],
    textByDifficulty: {},
  },

  stats: {
    typed: 0,
    correct: 0,
    wrong: 0,
  },

  states: {
    isFirstGame: true,
    isNewScore: false,
    highScore: 0,
  },
};

const modalCompleteStates = {
  firstTest: {
    icon: "icon-completed",
    header: "Baseline Established!",
    paragraph:
      "You've set the bar. Now the real channel begins—time to beat it!",
    button: "Beat This Score",
  },

  normal: {
    icon: "icon-completed",
    header: "Test Complete!",
    paragraph: "Solid run. Keep pushing to beat your high score.",
    button: "Beat This Score",
  },

  newScore: {
    icon: "icon-new-pb",
    header: "High Score Smashed!",
    paragraph: "You're getting faster. That was incredible typing.",
    button: "Beat This Score",
  },
};
// ===== DOM Elements =====

const DOMElements = {
  info: document.querySelector(".info__settings"),
  difficulty: document.querySelector(".info__settings-difficulty"),
  mode: document.querySelector(".info__settings-mode"),
  start: document.querySelector(".modal-start"),
  testField: document.querySelector(".test"),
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
};

// ===== LOGIC =====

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

async function initApp() {
  const text = await loadText();
  testStates.text.textByDifficulty = await loadText();

  initializeSettings();
  setTime(testStates.settings.mode);

  const score = loadHighScore();
  showHighScore(score);

  const testText = setTestText();
  renderText(testText);
}

function pickRandomText() {
  return testStates.text.textByDifficulty[testStates.settings.difficulty][
    Math.floor(Math.random() * testStates.settings.difficulty.length + 1)
  ].text;
}

// STATES

function setState(value, type) {
  testStates.settings[type] = value;
}

function setTime(value) {
  testStates.settings.mode = value;
}

function setTestText() {
  const text = pickRandomText();
  testStates.text.raw = text;
  testStates.text.chars = testStates.text.raw.toLowerCase().split("");
}

// DOM

function activateButton(button) {
  button.classList.add(`info__button--selected`);
}

function deactivateButton(value) {
  const button = DOMElements.info.querySelector(`[data-value=${value}]`);
  button.classList.remove(`info__button--selected`);
}

function renderText() {
  return (DOMElements.testField.innerHTML = testStates.text.raw
    .split("")
    .map((element) => {
      if (!element.includes(","))
        return `<span class="test__char">${element}</span>`;
    })
    .join(""));
}

function renderTime() {
  const value = testStates.settings.mode;
  if (value === "timed") {
    DOMElements.timer.innerText = "Time: 60";
    return;
  } else if (value === "passage") {
    DOMElements.timer.innerText = "Time: 0";
  }
}
function showResults(wpm, accuracy) {
  const wpmDisplay = document.querySelector(".info__statistics-wpm");
  const accuracyDisplay = document.querySelector(".info__statistics-accuracy");

  wpmDisplay.innerText = `WPM: ${wpm}`;
  accuracyDisplay.innerText = `Accuracy: ${accuracy}`;
}

function showHighScore(score) {
  DOMElements.personalBest.innerText = `Personal best:${score} WPM`;
}
// TYPING

function clearChar(chars, index, status) {
  chars[index].classList.remove(`test__char--text-${status}`);
}

function markChar(chars, index, status) {
  chars[index].classList.add(`test__char--text-${status}`);
}
function handleBackspace(chars) {
  testStates.session.currentIndex = Math.max(
    0,
    testStates.session.currentIndex - 1,
  );
  const index = testStates.session.currentIndex;

  if (chars[index].classList.contains("test__char--text-wrong")) {
    clearChar(chars, index, "wrong");
    testStates.stats.wrong--;
  } else if (chars[index].classList.contains("test__char--text-correct")) {
    clearChar(chars, index, "correct");
    testStates.stats.correct--;
  }
  testStates.states.typed = testStates.stats.correct + testStates.states.wrong;
}

function handleChar(chars, key) {
  const index = testStates.session.currentIndex;
  const text = testStates.text.chars;
  if (text[index] === key) {
    markChar(chars, index, "correct");
    testStates.stats.correct++;
  } else {
    console.log(key);
    markChar(chars, index, "wrong");
    testStates.stats.wrong++;
  }
  testStates.session.currentIndex++;
  testStates.stats.typed = testStates.stats.correct + testStates.stats.wrong;
}

function clearCurrentChar(chars, index) {
  chars[index].classList.remove("test__char--current-text");
}

// COUNTING

function countResults() {
  const currentTime = testStates.session.isRunning
    ? Date.now()
    : testStates.session.endTime;
  const elapsedTime = currentTime - testStates.session.startTime;
  const timeInMinutes = elapsedTime / 60000;

  const correct = testStates.stats.correct;
  const typed = testStates.stats.typed;

  const accuracy = countAccuracy(correct, typed) ?? 0;

  const wpm = countWpm(typed, timeInMinutes) ?? 0;

  return { wpm, accuracy };
}

function countWpm(typed, timeInMinutes) {
  if (typed === 0 || timeInMinutes < 0) return null;
  return Math.round(typed / 5 / timeInMinutes);
}
function countAccuracy(correct, typed) {
  if (typed === 0) return null;
  return Math.round((correct / typed) * 100);
}

function updateResults() {
  const { wpm, accuracy } = countResults();
  showResults(wpm, accuracy);
}
// TIMER

function startTimer() {
  testStates.session.startTime = Date.now();

  if (testStates.settings.mode === "timed") {
    testStates.session.timerId = startCountDown(10);
  } else if (testStates.settings.mode === "passage") {
    testStates.session.timerId = startCountUp(0);
  }

  function startCountDown(startTime) {
    let time = startTime;
    return setInterval(() => {
      time--;
      updateResults();
      DOMElements.timer.innerText = `Time: ${time}`;
      if (time <= 0) {
        finishTest();
      }
    }, 1000);
  }

  function startCountUp(startTime) {
    let time = startTime;
    return setInterval(() => {
      time++;
      updateResults();
      DOMElements.timer.innerText = `Time: ${time}`;
      if (testStates.stats.typed === testStates.text.chars.length) {
        finishTest();
      }
    }, 1000);
  }
}
function stopTimer() {
  clearInterval(testStates.session.timerId);
  testStates.session.timerId = null;
  testStates.session.isRunning = false;
  testStates.session.finishTimer = Date.now();
}

// TEST

function startTest() {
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

function finishTest() {
  testStates.session.isRunning = false;
  testStates.session.endTime = Date.now();
  clearInterval(testStates.session.timerId);
  const { wpm, accuracy } = countResults();
  console.log(wpm);
  checkAndSaveHighScore(wpm);
  showResultModal(wpm, accuracy);

  //  RESTART
}

// START MODAL

function hideStartModal() {
  DOMElements.modalStart.classList.add("modal-start--disabled");
}
// RESULT MODAL
function showResultModal(wpm, accuracy) {
  DOMElements.modalComplete.classList.remove("modal-complete--disabled");

  if (testStates.states.isNewScore === true) {
    showNewScore();
    showHighScore(testStates.states.highScore);
    return;
  }
  if (testStates.states.isFirstGame) {
    showFirstGame();
    testStates.states.isFirstGame = false; // save in storage
  } else {
    showNormalGame();
  }

  DOMElements.modalCompleteWpm.innerText = `WPM: ${wpm}`;
  DOMElements.modalCompleteAccuracy.innerText = `Accuracy: ${accuracy}%`;
  DOMElements.modalCompleteCharacters.innerText = `Characters ${testStates.stats.correct}/${testStates.stats.wrong}`;
}

function showFirstGame() {
  DOMElements.modalCompleteIcon.setAttribute(
    "src",
    `assets/images/${modalCompleteStates.firstTest.icon}.svg`,
  );
  DOMElements.modalCompleteTitle.innerText =
    modalCompleteStates.firstTest.header;
  DOMElements.modalCompleteParagraph.innerText =
    modalCompleteStates.firstTest.paragraph;
  DOMElements.modalCompleteButton.innerText =
    modalCompleteStates.firstTest.button;
}

function showNormalGame() {
  DOMElements.modalCompleteIcon.setAttribute(
    "src",
    `assets/images/${modalCompleteStates.normal.icon}.svg`,
  );
  DOMElements.modalCompleteTitle.innerText = modalCompleteStates.normal.header;
  DOMElements.modalCompleteParagraph.innerText =
    modalCompleteStates.normal.paragraph;
  DOMElements.modalCompleteButton.innerText = modalCompleteStates.normal.button;
}

function showNewScore() {
  DOMElements.modalCompleteIcon.setAttribute(
    "src",
    `assets/images/${modalCompleteStates.newScore.icon}.svg`,
  );
  DOMElements.modalCompleteTitle.innerText =
    modalCompleteStates.newScore.header;
  DOMElements.modalCompleteParagraph.innerText =
    modalCompleteStates.newScore.paragraph;
  DOMElements.modalCompleteButton.innerText =
    modalCompleteStates.newScore.button;
}
// LOCAL STORAGE
function checkAndSaveHighScore(score) {
  if (score <= testStates.states.highScore) return;

  testStates.states.highScore = score;
  testStates.states.isNewScore = true;

  saveHighScore(score);
}
function saveHighScore(score) {
  localStorage.setItem("highScore", JSON.stringify(score));
}

function loadHighScore() {
  const data = localStorage.getItem("highScore");

  return (testStates.states.highScore = JSON.parse(data) ?? 0);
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
// ADD EVENT

document.addEventListener("keydown", handleKeyPress);

DOMElements.info.addEventListener("click", handleSettingsClick);

DOMElements.start.addEventListener("click", (e) => {
  startTest();
  document.activeElement.blur();
});

initApp();
