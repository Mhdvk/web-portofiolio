export class ProjectDialog {
  constructor(projects) {
    this.projects = projects;
    this.dialog = document.getElementById('projDialog');
    this.fields = {
      meta: document.getElementById('dlgMeta'),
      title: document.getElementById('dlgTitle'),
      description: document.getElementById('dlgDesc'),
      role: document.getElementById('dlgRole'),
      features: document.getElementById('dlgFeatures'),
      stack: document.getElementById('dlgStack'),
      links: document.getElementById('dlgLinks'),
    };
  }

  init() {
    if (!this.dialog) return;

    document.getElementById('dlgClose')?.addEventListener('click', () => this.dialog.close());
    this.dialog.addEventListener('click', (event) => {
      if (event.target === this.dialog) this.dialog.close();
    });

    document.querySelectorAll('[data-detail]').forEach((button) => {
      button.addEventListener('click', () => this.open(button.dataset.detail));
    });

    document.querySelectorAll('[data-proj]').forEach((card) => {
      card.addEventListener('click', (event) => {
        if (event.target.closest('a, button')) return;
        this.open(card.dataset.proj);
      });
    });
  }

  open(projectId) {
    const project = this.projects[projectId];
    if (!project || !this.dialog) return;

    this.fields.meta.textContent = project.meta;
    this.fields.title.textContent = project.title;
    this.fields.description.textContent = project.desc;
    this.fields.role.textContent = project.role;
    this.renderFeatures(project.features);
    this.renderStack(project.stack);
    this.renderLinks(project.links);

    this.dialog.scrollTop = 0;
    if (typeof this.dialog.showModal === 'function') {
      if (!this.dialog.open) this.dialog.showModal();
    } else {
      this.dialog.setAttribute('open', '');
    }
  }

  renderFeatures(features) {
    this.fields.features.replaceChildren(...features.map((feature) => {
      const item = document.createElement('li');
      item.textContent = feature;
      return item;
    }));
  }

  renderStack(stack) {
    this.fields.stack.replaceChildren(...stack.map((item) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = item;
      return chip;
    }));
  }

  renderLinks(links) {
    this.fields.links.replaceChildren(...links.map((link) => {
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.target = '_blank';
      anchor.rel = 'noopener';
      anchor.textContent = link.label;
      return anchor;
    }));
  }
}
