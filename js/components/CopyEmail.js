export class CopyEmail {
  constructor(button, email = 'm.mahdavikia06@gmail.com') {
    this.button = button;
    this.email = email;
    this.defaultLabel = button?.textContent ?? 'Salin email';
  }

  init() {
    if (!this.button) return;
    this.button.addEventListener('click', async () => {
      try {
        await navigator.clipboard?.writeText(this.email);
      } finally {
        this.showCopiedState();
      }
    });
  }

  showCopiedState() {
    this.button.textContent = 'Tersalin ✓';
    this.button.classList.add('copied');
    window.setTimeout(() => {
      this.button.textContent = this.defaultLabel;
      this.button.classList.remove('copied');
    }, 2000);
  }
}
