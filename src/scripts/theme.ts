const STORAGE_KEY = 'ag-theme';
const TRANSITION_CLASS = 'theme-transition';

type Theme = 'light' | 'dark';

type ThemeWindow = Window & {
  __agThemeBound?: boolean;
};

const themeWindow = window as ThemeWindow;

function getTheme(): Theme {
  const attribute = document.documentElement.getAttribute('data-theme');
  if (attribute === 'light' || attribute === 'dark') return attribute;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function syncButtons(theme: Theme): void {
  const isDark = theme === 'dark';

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');

    const sun = button.querySelector<SVGElement>('[data-icon-sun]');
    const moon = button.querySelector<SVGElement>('[data-icon-moon]');
    const label = button.querySelector<HTMLElement>('[data-theme-label]');

    sun?.classList.toggle('hidden', !isDark);
    moon?.classList.toggle('hidden', isDark);

    if (label) {
      label.textContent = isDark ? 'Light' : 'Dark';
    }
  });
}

function applyTheme(theme: Theme, persist: boolean): void {
  const root = document.documentElement;

  root.classList.add(TRANSITION_CLASS);
  root.setAttribute('data-theme', theme);

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* Storage can be unavailable in private modes; the theme still applies. */
    }
  }

  syncButtons(theme);

  window.setTimeout(() => {
    root.classList.remove(TRANSITION_CLASS);
  }, 340);
}

function bindThemeControls(): void {
  if (themeWindow.__agThemeBound) return;
  themeWindow.__agThemeBound = true;

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const toggle = target.closest('[data-theme-toggle]');
    if (!toggle) return;

    applyTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
  });

  // The router replaces the root element's attributes on navigation, which
  // drops `data-theme`. Re-apply it to the incoming document before the swap
  // so client-side navigation never flashes the wrong theme.
  document.addEventListener('astro:before-swap', (event) => {
    const theme = getTheme();
    event.newDocument.documentElement.setAttribute('data-theme', theme);
  });

  document.addEventListener('astro:page-load', () => {
    document.documentElement.setAttribute('data-theme', getTheme());
    syncButtons(getTheme());
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    let stored: string | null = null;

    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* Ignore storage access errors. */
    }

    if (!stored) {
      applyTheme(event.matches ? 'dark' : 'light', false);
    }
  });
}

bindThemeControls();
syncButtons(getTheme());
