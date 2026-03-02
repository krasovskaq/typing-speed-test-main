import { testStates } from "./state.js";
import { showResults } from "./dom.js";
export function countResults() {
  let timeMode = testStates.settings.mode;
  console.log(timeMode);
  let timeInMinutes;
  if (timeMode === "timed") {
    timeInMinutes = 1;
  } else {
    const currentTime = testStates.session.isRunning
      ? Date.now()
      : testStates.session.endTime;
    const elapsedTime = currentTime - testStates.session.startTime;
    timeInMinutes = elapsedTime / 60000;
  }

  const correct = testStates.stats.correct;
  const typed = testStates.stats.typed;
  const wrong = testStates.stats.wrong;
  const accuracy = countAccuracy(correct, typed) ?? 0;

  const wpm = countWpm(typed, timeInMinutes) ?? 0;

  return { wpm, accuracy };
}

export function countWpm(typed, timeInMinutes) {
  if (typed === 0 || timeInMinutes <= 0) return 0;
  return Math.round(typed / 5 / timeInMinutes);
}

export function countAccuracy(correct, typed) {
  if (typed === 0) return 0;
  return Math.round((correct / typed) * 100);
}

export function updateResults() {
  const { wpm, accuracy } = countResults();
  showResults(wpm, accuracy);
}
