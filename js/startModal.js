import { DOMElements } from "./dom.js";

export function showStartModal() {
  DOMElements.modalStart.classList.remove("modal-start--disabled");
}
export function hideStartModal() {
  DOMElements.modalStart.classList.add("modal-start--disabled");
}
