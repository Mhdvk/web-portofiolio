export class ScrollReveal {
  constructor(cardSelector = '.proj-card, .proj-featured, .ach-card, .skill-box, .lang-card, .now-box, .org-row, .edu-row') {
    this.cardSelector = cardSelector;
  }

  init() {
    document.querySelectorAll(this.cardSelector).forEach((el) => el.classList.add('reveal'));
    const elements = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    elements.forEach((el) => observer.observe(el));
  }
}
