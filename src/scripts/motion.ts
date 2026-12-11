import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

type MotionWindow = Window & {
  __agMotionBound?: boolean;
};

const motionWindow = window as MotionWindow;
const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

let pageContext: gsap.Context | null = null;
let isFirstPage = true;

function prefersReducedMotion(): boolean {
  return reduceMotionQuery.matches;
}

function clearAnimations(): void {
  pageContext?.revert();
  pageContext = null;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

function buildHeroEntrance(): void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;

  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const meta = hero.querySelectorAll<HTMLElement>('[data-hero-meta]');
  const title = hero.querySelectorAll<HTMLElement>('[data-hero-title]');
  const copy = hero.querySelectorAll<HTMLElement>('[data-hero-copy]');
  const cta = hero.querySelectorAll<HTMLElement>('[data-hero-cta]');
  const foot = hero.querySelectorAll<HTMLElement>('[data-hero-foot]');

  const timeline = gsap.timeline({
    defaults: { ease: 'power3.out' },
  });

  if (header) {
    timeline.from(
      header,
      {
        autoAlpha: 0,
        y: -6,
        duration: 0.4,
        clearProps: 'opacity,visibility,transform',
      },
      0
    );
  }

  if (meta.length) {
    timeline.from(
      meta,
      {
        autoAlpha: 0,
        y: 10,
        duration: 0.35,
        stagger: 0.05,
        clearProps: 'opacity,visibility,transform',
      },
      0.08
    );
  }

  if (title.length) {
    timeline.from(
      title,
      {
        autoAlpha: 0,
        y: 28,
        duration: 0.65,
        clearProps: 'opacity,visibility,transform',
      },
      0.16
    );
  }

  if (copy.length) {
    timeline.from(
      copy,
      {
        autoAlpha: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.06,
        clearProps: 'opacity,visibility,transform',
      },
      0.3
    );
  }

  if (cta.length) {
    timeline.from(
      cta,
      {
        autoAlpha: 0,
        y: 12,
        duration: 0.4,
        stagger: 0.05,
        clearProps: 'opacity,visibility,transform',
      },
      0.44
    );
  }

  if (foot.length) {
    timeline.from(
      foot,
      {
        autoAlpha: 0,
        y: 12,
        duration: 0.5,
        clearProps: 'opacity,visibility,transform',
      },
      0.55
    );
  }
}

function reveal(target: HTMLElement, options: { y?: number; duration?: number } = {}): void {
  // Elements already visible on load are left untouched to avoid a flash of
  // hidden content on direct visits and restored scroll positions.
  if (target.getBoundingClientRect().top < window.innerHeight * 0.9) return;

  gsap.from(target, {
    autoAlpha: 0,
    y: options.y ?? 16,
    duration: options.duration ?? 0.55,
    ease: 'power2.out',
    clearProps: 'opacity,visibility,transform',
    scrollTrigger: {
      trigger: target,
      start: 'top 90%',
      once: true,
    },
  });
}

function buildScrollReveals(): void {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    reveal(element);
  });

  // Case-study body content is authored in MDX, so reveal the primary block
  // elements directly rather than wrapping the entire article (which would
  // hide several screens of content at once).
  document
    .querySelectorAll<HTMLElement>(
      '.prose-editorial > h2, .prose-editorial > figure, .prose-editorial > blockquote, .prose-editorial > table'
    )
    .forEach((element) => {
      reveal(element, { y: 12, duration: 0.5 });
    });
}

function refreshScrollTriggers(): void {
  if (!pageContext) return;

  // ScrollTrigger temporarily scrolls the document to measure trigger
  // positions, which can conflict with Astro's history scroll restoration.
  // Preserve the current position across the synchronous refresh.
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;

  ScrollTrigger.refresh();

  if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
    window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
  }
}

function initCurrentPage(): void {
  clearAnimations();

  if (prefersReducedMotion()) return;

  pageContext = gsap.context(() => {
    if (isFirstPage) {
      buildHeroEntrance();
    }
    buildScrollReveals();
  }, document.body);

  isFirstPage = false;

  requestAnimationFrame(refreshScrollTriggers);

  if (document.fonts?.ready) {
    document.fonts.ready.then(refreshScrollTriggers);
  }
}

function bindMotionLifecycle(): void {
  if (motionWindow.__agMotionBound) return;
  motionWindow.__agMotionBound = true;

  document.addEventListener('astro:before-swap', clearAnimations);
  document.addEventListener('astro:page-load', initCurrentPage);

  reduceMotionQuery.addEventListener('change', (event) => {
    if (event.matches) {
      clearAnimations();
      return;
    }
    initCurrentPage();
  });
}

bindMotionLifecycle();
