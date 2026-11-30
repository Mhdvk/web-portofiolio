export class ProjectFilter {
  constructor(chipSelector = '.filter-chip', projectSelector = '[data-cats]') {
    this.chips = [...document.querySelectorAll(chipSelector)];
    this.projects = [...document.querySelectorAll(projectSelector)];
    this.emptyState = document.getElementById('projEmpty');
    this.resetBtn = document.getElementById('projReset');
  }

  init() {
    this.chips.forEach((chip) => {
      chip.addEventListener('click', () => this.applyFilter(chip));
    });
    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => {
        const allChip = this.chips.find((c) => c.dataset.filter === 'semua');
        if (allChip) this.applyFilter(allChip);
      });
    }
  }

  applyFilter(activeChip) {
    const filter = activeChip.dataset.filter;
    this.chips.forEach((chip) => chip.setAttribute('aria-pressed', 'false'));
    activeChip.setAttribute('aria-pressed', 'true');

    let visibleCount = 0;
    this.projects.forEach((project) => {
      const categories = (project.dataset.cats || '').split(' ').filter(Boolean);
      const show = filter === 'semua' || categories.includes(filter);
      project.hidden = !show;
      if (!show) return;
      visibleCount += 1;
      project.classList.remove('proj-pop');
      void project.offsetWidth;
      project.classList.add('proj-pop');
    });

    if (this.emptyState) {
      this.emptyState.hidden = visibleCount > 0;
    }
  }
}
