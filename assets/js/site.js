(() => {
  const button = document.querySelector('.menu-button');
  const nav = document.querySelector('#primary-nav');
  if (button && nav) {
    button.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });
  }

  const workspaceUrl = ['https:', '', 'workspace.arjtech.ca', ''].join('/');
  document.querySelectorAll('.external-workspace-link').forEach((link) => {
    if (!link.href.startsWith('mailto:')) {
      link.href = workspaceUrl;
      link.rel = 'noopener noreferrer';
    }
  });

  const params = new URLSearchParams(window.location.search);
  const practice = params.get('practice');
  if (practice) {
    document.querySelectorAll('.contact-option').forEach((option) => {
      if (option.href.toLowerCase().includes(practice.toLowerCase())) {
        option.classList.add('selected');
      }
    });
  }
})();
