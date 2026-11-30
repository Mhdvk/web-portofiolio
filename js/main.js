import { PROJECTS } from './data/projects.js';
import { SALES_FLOW_STAGES } from './data/salesFlowStages.js';
import { ActiveNav } from './components/ActiveNav.js';
import { CopyEmail } from './components/CopyEmail.js';
import { CurrentYear } from './components/CurrentYear.js';
import { ProjectDialog } from './components/ProjectDialog.js';
import { ProjectFilter } from './components/ProjectFilter.js';
import { SalesFlowStepper } from './components/SalesFlowStepper.js';
import { ScrollReveal } from './components/ScrollReveal.js';
import { ThemeToggle } from './components/ThemeToggle.js';

class PortfolioApp {
  constructor() {
    this.components = [
      new CurrentYear(document.getElementById('year')),
      new ThemeToggle(document.getElementById('themeToggle')),
      new ScrollReveal(),
      new ActiveNav(),
      new CopyEmail(document.getElementById('copyEmail')),
      new ProjectFilter(),
      new SalesFlowStepper(SALES_FLOW_STAGES),
      new ProjectDialog(PROJECTS),
    ];
  }

  init() {
    this.components.forEach((component) => component.init());
  }
}

new PortfolioApp().init();
