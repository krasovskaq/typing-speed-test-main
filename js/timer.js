import { testStates } from "./state.js";
import { updateResults } from "./countResults.js";
import { DOMElements } from "./dom.js";
import { finishTest } from "./test.js";
export function startTimer() {
  testStates.session.startTime = Date.now();
  testStates.session.finishTimer = 0;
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
export function stopTimer() {
  clearInterval(testStates.session.timerId);
  testStates.session.timerId = null;
  testStates.session.isRunning = false;
  testStates.session.finishTimer = Date.now();
  testStates.session.currentIndex = 0;
}
