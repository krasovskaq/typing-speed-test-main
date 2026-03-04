import { testStates } from "./state.js";
import { DOMElements } from "./dom.js";
import { finishTest } from "./test.js";
export function clearChar(chars, index, status) {
  chars[index].classList.remove(`test__char--text-${status}`);
}

function markChar(chars, index, status) {
  if (index === testStates.text.chars.length - 1) return finishTest();
  chars[index].classList.add(`test__char--text-${status}`);
}
export function handleBackspace(chars) {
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
  console.log("state: " + testStates.session.currentIndex);
  console.log("index: " + index);
}

export function handleChar(chars, key) {
  const index = testStates.session.currentIndex;
  console.log("state: " + testStates.session.currentIndex);
  console.log("index: " + index);
  const text = testStates.text.chars;
  if (text[index] === key) {
    markChar(chars, index, "correct");
    testStates.stats.correct++;
  } else {
    markChar(chars, index, "wrong");
    testStates.stats.wrong++;
  }
  testStates.session.currentIndex++;
  testStates.stats.typed = testStates.stats.correct + testStates.stats.wrong;
}

export function clearCurrentChar(chars, index) {
  if (chars[index] === undefined) return;
  chars[index].classList.remove("test__char--current-text");
}

export function setInitialCursor() {
  const chars = DOMElements.testField.children;

  if (testStates.session.currentIndex === 0) {
    chars[0].classList.add("test__char--current-text");
  }
}

export function clearChars() {
  DOMElements.testField.querySelectorAll(".test__char").forEach((children) => {
    children.classList.remove("test__char--current-text");
    children.classList.remove("test__char--text-wrong");
    children.classList.remove("test__char--text-correct");
    console.log(children);
  });
}

export function autoScroll() {
  if (testStates.session.isRunning === false) return;
  let currentChar = DOMElements.testField.querySelector(
    ".test__char--current-text",
  );
  if (currentChar === null) return;

  let rect = currentChar.getBoundingClientRect();
  console.log(
    "RECT BOTTOM " + rect.bottom + " and " + DOMElements.testField.clientHeight,
  );
  console.log(DOMElements.testField.scrollTop);
  if (rect.bottom > 621) {
    DOMElements.testField.scrollTop += 200;
  }
}

export function scrollToTop() {
  DOMElements.testField.scrollTop = 0;
}
