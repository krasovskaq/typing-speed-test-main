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
}
initApp();

document.addEventListener("keydown", (e) => {
  if (test_states.isRunning === false) return;

  const key = e.key;
  let currentIndex = test_states.currentIndex;

  if (key === "Backspace") {
    test_states.currentIndex = Math.max(0, test_states.currentIndex - 1);
    return;
  } else if (test_states.testText[currentIndex] === key) {
    testField.children[currentIndex].classList.add("test__char--text-correct");
    testField.children[currentIndex].classList.add("test__char--current-text");
    test_states.currentIndex++;
    return;
  } else {
    testField.children[currentIndex].classList.add("test__char--text-wrong");
    testField.children[currentIndex].classList.add("test__char--current-text");
    test_states.currentIndex++;
    return;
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
});
