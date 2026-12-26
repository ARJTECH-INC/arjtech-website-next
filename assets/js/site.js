(() => {
  const button = document.querySelector('.menu-button');
  const nav = document.querySelector('#primary-nav');
  const closeMenu = (returnFocus = false) => {
    if (!button || !nav) return;
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    if (returnFocus) button.focus();
  };

  if (button && nav) {
    button.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu(true);
      }
    });
  }

  const params = new URLSearchParams(window.location.search);
  const practice = params.get('practice');
  if (practice) {
    document.querySelectorAll('.contact-option').forEach((option) => {
      if (option.dataset.practice === practice) option.classList.add('selected');
    });
  }
})();
