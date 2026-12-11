type NavigationWindow = Window & {
  __agNavigationBound?: boolean;
};

const navigationWindow = window as NavigationWindow;

function getMenuElements() {
  return {
    button: document.getElementById('mobile-menu-toggle') as HTMLButtonElement | null,
    drawer: document.getElementById('mobile-nav-drawer') as HTMLElement | null,
  };
}

function setMenuState(open: boolean): void {
  const { button, drawer } = getMenuElements();
  if (!button || !drawer) return;

  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  drawer.hidden = !open;

  const openIcon = button.querySelector<SVGElement>('[data-menu-open-icon]');
  const closeIcon = button.querySelector<SVGElement>('[data-menu-close-icon]');

  openIcon?.classList.toggle('hidden', open);
  closeIcon?.classList.toggle('hidden', !open);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function bindInPageAnchors(): void {
  // The router treats hash links as a fresh history entry with scroll 0, which
  // loses the reader's position when they go back. Handle same-page anchors
  // ourselves so the current position is saved and smooth scrolling stays
  // available without a global `scroll-behavior` that breaks restoration.
  document.addEventListener(
    'click',
    (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      // Leave the skip link to the browser so keyboard focus handling is native.
      if (link.classList.contains('skip-link')) return;

      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname !== location.pathname || url.search !== location.search) return;
      if (!url.hash || url.hash === '#') return;

      let destination: HTMLElement | null = null;
      try {
        destination = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      } catch {
        return;
      }
      if (!destination) return;

      event.preventDefault();

      const index = typeof history.state?.index === 'number' ? history.state.index : 0;
      history.pushState(
        { ...history.state, index, scrollX: window.scrollX, scrollY: window.scrollY },
        '',
        url.hash
      );

      destination.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    { capture: true }
  );
}

function bindNavigationControls(): void {
  if (navigationWindow.__agNavigationBound) return;
  navigationWindow.__agNavigationBound = true;

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const toggle = target.closest('#mobile-menu-toggle');
    if (toggle) {
      const { button } = getMenuElements();
      const isOpen = button?.getAttribute('aria-expanded') === 'true';
      setMenuState(!isOpen);
      return;
    }

    if (target.closest('#mobile-nav-drawer a')) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    const { button } = getMenuElements();
    if (button?.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      button.focus();
    }
  });

  // Reset the drawer to a closed state after each client-side navigation.
  document.addEventListener('astro:page-load', () => {
    setMenuState(false);
  });

  bindInPageAnchors();
}

bindNavigationControls();
