export class SalesFlowStepper {
  constructor(stages, buttonSelector = '.flow-step') {
    this.stages = stages;
    this.buttons = [...document.querySelectorAll(buttonSelector)];
    this.title = document.getElementById('flowTitle');
    this.description = document.getElementById('flowDesc');
  }

  init() {
    this.buttons.forEach((button) => {
      button.addEventListener('click', () => this.selectStage(button));
    });
  }

  selectStage(activeButton) {
    const stage = this.stages[Number.parseInt(activeButton.dataset.stage, 10)];
    this.buttons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
    activeButton.setAttribute('aria-pressed', 'true');
    if (!stage || !this.title || !this.description) return;
    this.title.textContent = stage.t;
    this.description.textContent = stage.d;
  }
}
