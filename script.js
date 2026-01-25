let request = "./data.json";

let test_states = {
  time: 60,
  difficulty: "easy",
  mode: "timed",
  isRunning: false,
  testText: "",
  currentIndex: 0,
  texts: {},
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
  chars[index].classList.remove("test__char--text-wrong");
  chars[index].classList.remove("test__char--text-correct");
}

function handleChar(chars, key) {
  const index = test_states.currentIndex;
  if (test_states.testText[index] === key) {
    chars[index].classList.add("test__char--text-correct");
  } else {
    chars[index].classList.add("test__char--text-wrong");
  }
  test_states.currentIndex++;
}

function clearCurrentChar(chars, index) {
  chars[index].classList.remove("test__char--current-text");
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
  document.activeElement.blur();
});
