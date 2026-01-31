import { DOMElements } from "./dom.js";

export function hideStartModal() {
  DOMElements.modalStart.classList.add("modal-start--disabled");
}
