import { pickRandomText } from "./main.js";
export const testStates = {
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
    isInit: true,
  },
};

export function setState(value, type) {
  testStates.settings[type] = value;
}

export function setTime(value) {
  testStates.settings.mode = value;
}

export function setTestText() {
  const text = pickRandomText();
  testStates.text.raw = text;
  testStates.text.chars = testStates.text.raw.toLowerCase().split("");
}

export function clearStats() {
  testStates.stats.typed = 0;
  testStates.stats.correct = 0;
  testStates.stats.wrong = 0;
}
