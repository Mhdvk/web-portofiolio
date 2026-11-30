export class ThemeToggle {
  constructor(button) {
    this.root = document.documentElement;
    this.button = button;
  }

  init() {
    if (!this.button) return;
    this.button.addEventListener('click', () => {
      this.root.setAttribute('data-theme', this.effectiveTheme() === 'dark' ? 'light' : 'dark');
      this.syncButton();
    });
    this.syncButton();
  }

  effectiveTheme() {
    const theme = this.root.getAttribute('data-theme');
    if (theme === 'dark' || theme === 'light') return theme;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  syncButton() {
    this.button.setAttribute('aria-pressed', this.effectiveTheme() === 'dark' ? 'true' : 'false');
  }
}
