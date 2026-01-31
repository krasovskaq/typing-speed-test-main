import { testStates } from "./state.js";
export function clearChar(chars, index, status) {
  chars[index].classList.remove(`test__char--text-${status}`);
}

export function markChar(chars, index, status) {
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
}

export function handleChar(chars, key) {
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

export function clearCurrentChar(chars, index) {
  chars[index].classList.remove("test__char--current-text");
}
