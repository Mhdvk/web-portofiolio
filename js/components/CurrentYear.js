export class CurrentYear {
  constructor(element) {
    this.element = element;
  }

  init() {
    if (this.element) this.element.textContent = new Date().getFullYear();
  }
}
