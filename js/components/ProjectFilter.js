export class ProjectFilter {
  constructor(chipSelector = '.filter-chip', projectSelector = '[data-cats]') {
    this.chips = [...document.querySelectorAll(chipSelector)];
    this.projects = [...document.querySelectorAll(projectSelector)];
  }

  init() {
    this.chips.forEach((chip) => {
      chip.addEventListener('click', () => this.applyFilter(chip));
    });
  }

  applyFilter(activeChip) {
    const filter = activeChip.dataset.filter;
    this.chips.forEach((chip) => chip.setAttribute('aria-pressed', 'false'));
    activeChip.setAttribute('aria-pressed', 'true');

    this.projects.forEach((project) => {
      const categories = (project.dataset.cats || '').split(' ').filter(Boolean);
      const show = filter === 'semua' || categories.includes(filter);
      project.hidden = !show;
      if (!show) return;
      project.classList.remove('proj-pop');
      void project.offsetWidth;
      project.classList.add('proj-pop');
    });
  }
}
