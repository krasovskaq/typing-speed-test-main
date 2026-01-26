let request = "./data.json";

let test_states = {
  time: 60,
  isRunning: false,
  difficulty: "easy",
  mode: "timed",
  currentIndex: 0,
  testText: [],
  texts: {},
  totalTyped: 0,
  correct: 0,
  wrong: 0,
  startTime: 0,
  endTime: 0,
};

// DOM
const info = document.querySelector(".info__settings");
const difficulty = document.querySelector(".info__settings-difficulty");
const mode = document.querySelector(".info__settings-mode");
const start = document.querySelector(".modal-start");
const testField = document.querySelector(".test");
const timer = document.querySelector(".info__statistics-time");

async function loadText() {
  try {
    const response = await fetch(request);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
  }
}
async function initApp() {
  const texts = await loadText();

  test_states.texts = texts;
  initializeSettings();
  setTime(test_states.mode);
  setText();
}

function initializeText() {
  const text =
    test_states.texts[test_states.difficulty][
      Math.floor(Math.random() * test_states.difficulty.length + 1)
    ].text;
  testField.innerText = text;

  return text;
}

// activate & deactivate button

function activateButton(button) {
  button.classList.add(`info__button--selected`);
}

function deactivateButton(value) {
  const button = document.querySelector(`[data-value=${value}]`);
  button.classList.remove(`info__button--selected`);
}
// set states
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
// get settings and set it to states
function setState(value, type) {
  test_states[type] = value;
}

// set test by settings

async function setText() {
  const text = initializeText();
  testField.innerHTML = text
    .split("")
    .map((element) => {
      if (!element.includes(","))
        return `<span class="test__char">${element}</span>`;
    })
    .join("");
  test_states.testText = text.toLowerCase().split("");
}

function setTime(value) {
  test_states.mode = value;
  if (value === "timed") {
    timer.innerText = "Time: 60";
    return;
  } else if (value === "passage") {
    timer.innerText = "Time: 0";
  }
}

function startTest() {
  test_states.isRunning = true;
  setInitialCursor();
}

function setInitialCursor() {
  const chars = testField.children;

  if (test_states.currentIndex === 0) {
    chars[0].classList.add("test__char--current-text");
  }
}
initApp();

function handleBackspace(chars) {
  test_states.currentIndex = Math.max(0, test_states.currentIndex - 1);
  const index = test_states.currentIndex;
  if (chars[index].classList.contains("test__char--text-wrong")) {
    chars[index].classList.remove("test__char--text-wrong");
    removeWrong();
  } else if (chars[index].classList.contains("test__char--text-correct")) {
    chars[index].classList.remove("test__char--text-correct");
    removeCorrect();
  }

  countTyped();
}

function handleChar(chars, key) {
  const index = test_states.currentIndex;
  if (test_states.testText[index] === key) {
    chars[index].classList.add("test__char--text-correct");
    countRight();
  } else {
    chars[index].classList.add("test__char--text-wrong");
    countWrong();
  }
  test_states.currentIndex++;
  countTyped();
}

function clearCurrentChar(chars, index) {
  chars[index].classList.remove("test__char--current-text");
}

function countRight() {
  test_states.correct++;
}
function countWrong() {
  test_states.wrong++;
}
function countTyped() {
  test_states.totalTyped = test_states.correct + test_states.wrong;
}
function countResults() {
  const currentTime = Date.now();
  const elapsedTime = currentTime - test_states.startTime;
  const timeInMinutes = elapsedTime / 60000;

  const correct = test_states.correct;
  const typed = test_states.totalTyped;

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

function removeCorrect() {
  test_states.correct--;
}

function removeWrong() {
  test_states.wrong--;
}

function showResults(wpm, accuracy) {
  const wpmDisplay = document.querySelector(".info__statistics-wpm");
  const accuracyDisplay = document.querySelector(".info__statistics-accuracy");

  wpmDisplay.innerText = `WPM: ${wpm}`;
  accuracyDisplay.innerText = `Accuracy: ${accuracy}`;
}

function startTimer() {
  test_states.startTime = Date.now();

  if (test_states.mode === "timed") {
    let time = 60;
    setInterval(() => {
      time--;
      document.querySelector(".info__statistics-time").innerText =
        `Time: ${time}`;
      const { wpm, accuracy } = countResults();
      showResults(wpm, accuracy);
    }, 1000);
  } else if (test_states.mode === "passage") {
    let time = 0;
    setInterval(() => {
      time++;
      document.querySelector(".info__statistics-time").innerText =
        `Time: ${time}`;
    }, 1000);
  }
}

function Timer() {
  let time = 60;
  time--;
  console.log(1);
  document.querySelector(".info__statistics-time").innerText = `Time: ${time}`;
}
function finishTimer() {
  test_states.isRunning = false;
  test_states.finishTimer = Date.now();
}

document.addEventListener("keydown", (e) => {
  if (!test_states.isRunning) return;

  const key = e.key;
  const chars = testField.children;
  let index = test_states.currentIndex;

  clearCurrentChar(chars, index);

  if (key === "Backspace") {
    handleBackspace(chars);
  } else {
    handleChar(chars, key);
  }

  const newIndex = test_states.currentIndex;

  if (chars[newIndex]) {
    chars[newIndex].classList.add("test__char--current-text");
  }
});
// add events and bubbling
info.addEventListener("click", (e) => {
  let button = e.target;
  console.log(button);
  if (button.tagName !== "BUTTON") {
    return;
  }
  const { value, type } = button.dataset;
  console.log(value, type);
  deactivateButton(test_states[type]);
  setState(value, type);
  activateButton(button);
  if (type === "difficulty") {
    setText();
  } else if (type === "mode") {
    setTime(value);
  }
});

// initialize test
start.addEventListener("click", (e) => {
  startTest();
  startTimer();
  document.activeElement.blur();
});
