import { testStates } from "./state.js";
import { DOMElements } from "./dom.js";
import { showHighScore } from "./dom.js";
export const modalCompleteStates = {
  firstTest: {
    icon: "icon-completed",
    header: "Baseline Established!",
    paragraph:
      "You've set the bar. Now the real challenge begins—time to beat it.",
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

export function showResultModal(wpm, accuracy) {
  DOMElements.modalComplete.classList.remove("modal-complete--disabled");

  if (testStates.states.isNewScore === true) {
    showNewScore();
    showHighScore(testStates.states.highScore);
    return;
  }
  if (testStates.states.highScore === 0) {
    showFirstGame(); // save in storage
  } else {
    showNormalGame();
  }

  DOMElements.modalCompleteWpm.innerHTML = `WPM: <span class='modal-complete__test-result-span text-white'>${wpm}</span>`;
  DOMElements.modalCompleteAccuracy.innerHTML = `Accuracy: <span class='modal-complete__test-result-span text-red'>${accuracy}%</span>`;
  DOMElements.modalCompleteCharacters.innerHTML = `Characters <span class='modal-complete__test-result-span'><span class='text-green'>${testStates.stats.correct}</span>/<span class='text-red'>${testStates.stats.wrong}</span></span>`;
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
  DOMElements.modalCompleteButton.innerHTML = `${modalCompleteStates.firstTest.button}<img class='modal-complete__button-icon' src="assets/images/icon-restart.svg" />`;
}

function showNormalGame() {
  DOMElements.modalCompleteIcon.setAttribute(
    "src",
    `assets/images/${modalCompleteStates.normal.icon}.svg`,
  );
  DOMElements.modalCompleteTitle.innerText = modalCompleteStates.normal.header;
  DOMElements.modalCompleteParagraph.innerText =
    modalCompleteStates.normal.paragraph;
  DOMElements.modalCompleteButton.innerHTML = `${modalCompleteStates.normal.button}<img class='modal-complete__button-icon' src="assets/images/icon-restart.svg" />`;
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
  DOMElements.modalCompleteButton.innerHTML = `${modalCompleteStates.newScore.button}<img class='modal-complete__button-icon' src="assets/images/icon-restart.svg" />`;
}

export function hideResultModal() {
  DOMElements.modalComplete.classList.toggle("modal-complete--disabled");
}
