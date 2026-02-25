import { testStates } from "./state.js";
import { DOMElements, renderHighScore } from "./dom.js";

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

  if (
    testStates.states.isNewScore === true &&
    testStates.states.isFirstGame === false
  ) {
    showNewScore();
    renderHighScore(testStates.states.highScore);
    return;
  }
  if (testStates.states.isFirstGame) {
    showFirstGame();
  } else {
    showNormalGame();
  }

  DOMElements.modalCompleteWpm.innerHTML = `WPM: <span class='modal-complete__test-result-span text-white'>${wpm ?? 0}</span>`;
  DOMElements.modalCompleteAccuracy.innerHTML = `Accuracy: <span class='modal-complete__test-result-span text-red'>${accuracy ?? 0}%</span>`;
  DOMElements.modalCompleteCharacters.innerHTML = `Characters <span class='modal-complete__test-result-span'><span class='text-green'>${testStates.stats.correct ?? 0}</span>/<span class='text-red'>${testStates.stats.wrong ?? 0}</span></span>`;
}

function showFirstGame() {
  DOMElements.modalCompleteTitle.innerText =
    modalCompleteStates.firstTest.header;
  DOMElements.modalCompleteParagraph.innerText =
    modalCompleteStates.firstTest.paragraph;
  DOMElements.modalCompleteButton.innerHTML = `${modalCompleteStates.firstTest.button}<img class='modal-complete__button-icon' src="assets/images/icon-restart.svg" />`;
  DOMElements.modalComplete.classList.add("modal-complete--normal");
}

function showNormalGame() {
  DOMElements.modalCompleteTitle.innerText = modalCompleteStates.normal.header;
  DOMElements.modalCompleteParagraph.innerText =
    modalCompleteStates.normal.paragraph;
  DOMElements.modalCompleteButton.innerHTML = `${modalCompleteStates.normal.button}<img class='modal-complete__button-icon' src="assets/images/icon-restart.svg" />`;
  DOMElements.modalComplete.classList.add("modal-complete--normal");
}

function showNewScore() {
  DOMElements.modalCompleteTitle.innerText =
    modalCompleteStates.newScore.header;
  DOMElements.modalCompleteParagraph.innerText =
    modalCompleteStates.newScore.paragraph;
  DOMElements.modalCompleteButton.innerHTML = `${modalCompleteStates.newScore.button}<img class='modal-complete__button-icon' src="assets/images/icon-restart.svg" />`;
  DOMElements.modalComplete.classList.add("modal-complete--new-score");
  DOMElements.modalComplete.classList.remove("modal-complete__logo-icon");
  DOMElements.modalCompleteIcon.classList.add(
    "modal-complete__logo-icon-new-score",
  );
}

export function hideResultModal() {
  DOMElements.modalComplete.classList.toggle("modal-complete--disabled");
  DOMElements.modalComplete.classList.remove("modal-complete--normal");
  DOMElements.modalComplete.classList.remove("modal-complete--new-score");
  DOMElements.modalComplete.classList.add("modal-complete__logo-icon");
  DOMElements.modalCompleteIcon.classList.remove(
    "modal-complete__logo-icon-new-score",
  );
}
