let request = "./data.json";

let test_states = {
  time: 60,
  difficulty: "easy",
  mode: "timed",
  isRunning: false,
};

// DOM
const info = document.querySelector(".info__settings");
const difficulty = document.querySelector(".info__settings-difficulty");
const mode = document.querySelector(".info__settings-mode");
const start = document.querySelector(".modal-start");
const testField = document.querySelector(".test");

async function loadText() {
  try {
    const response = await fetch(request);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
  }
}
async function initializeText() {
  const test_texts = await loadText();
  console.log(test_texts);
  const text =
    test_texts[test_states.difficulty][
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

function setText() {
  const main = document.querySelector(".test");
  const text = initializeText().then((data) => data);
  main.innerText = text;
}
initializeSettings();
initializeText();
// add events and blooping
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
  }
});

start.addEventListener("click", (e) => {});
// initialize test
