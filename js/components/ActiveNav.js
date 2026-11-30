export class ActiveNav {
  constructor(linkSelector = '.nav a') {
    this.links = [...document.querySelectorAll(linkSelector)];
    this.linkById = new Map(this.links.map((link) => [link.getAttribute('href')?.slice(1), link]));
    this.sections = [...this.linkById.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  }

  init() {
    if (!('IntersectionObserver' in window) || this.sections.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        this.links.forEach((link) => link.classList.remove('active'));
        this.linkById.get(entry.target.id)?.classList.add('active');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    this.sections.forEach((section) => observer.observe(section));
  }
}
