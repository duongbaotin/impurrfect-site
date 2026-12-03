// @ts-nocheck
// Alpine component for the internal /handbook pages: hub keyword filter,
// Dark / Paper theme persistence, 1-tap copy for fenced + inline code, and TOC
// highlight. Registered once from src/alpine.ts.

const THEME_KEY = 'impurrfect-handbook-theme';

let toastTimer = null;

// Zalo's in-app webview blocks navigator.clipboard on older Android builds, so
// the textarea + execCommand path is the real fallback, not a nicety.
function legacyCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-9999px';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, area.value.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

export function registerHandbook(Alpine) {
  Alpine.data('handbookPage', () => ({
    theme: 'dark',
    page: 'hub',
    query: '',
    toast: '',
    _onClick: null,
    _onScroll: null,
    _raf: null,

    init() {
      this.page = this.$el.dataset.handbookPage === 'article' ? 'article' : 'hub';

      let stored = 'dark';
      try {
        stored = localStorage.getItem(THEME_KEY) === 'paper' ? 'paper' : 'dark';
      } catch {}
      this.setTheme(stored, false);

      this._onClick = (event) => this.handleClick(event);
      this.$el.addEventListener('click', this._onClick);

      if (this.page === 'article') {
        this.decorateCodeBlocks();
        this._onScroll = () => {
          if (this._raf) return;
          this._raf = requestAnimationFrame(() => {
            this._raf = null;
            this.highlightToc();
          });
        };
        window.addEventListener('scroll', this._onScroll, { passive: true });
        this.highlightToc();
      }
    },

    destroy() {
      if (this._onClick) this.$el.removeEventListener('click', this._onClick);
      if (this._onScroll) window.removeEventListener('scroll', this._onScroll);
      if (this._raf) cancelAnimationFrame(this._raf);
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
    },

    // --- Hub filter -----------------------------------------------------

    match(el) {
      const needle = this.query.trim().toLowerCase();
      if (!needle) return true;
      return (el.dataset.search || '').includes(needle);
    },

    get hasResults() {
      const needle = this.query.trim().toLowerCase();
      if (!needle) return true;
      return Array.from(this.$el.querySelectorAll('[data-search]')).some((el) =>
        (el.dataset.search || '').includes(needle)
      );
    },

    clearFilter() {
      this.query = '';
    },

    // --- Theme ----------------------------------------------------------

    setTheme(mode, persist = true) {
      this.theme = mode === 'paper' ? 'paper' : 'dark';
      document.documentElement.dataset.handbookTheme = this.theme;
      if (persist) {
        try {
          localStorage.setItem(THEME_KEY, this.theme);
        } catch {}
      }
    },

    toggleTheme() {
      this.setTheme(this.theme === 'dark' ? 'paper' : 'dark');
    },

    // --- 1-tap copy -----------------------------------------------------

    decorateCodeBlocks() {
      this.$el.querySelectorAll('.hb-prose pre').forEach((pre) => {
        if (pre.querySelector('.hb-copy-btn')) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'hb-copy-btn';
        button.dataset.copyPre = 'true';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy khối lệnh này');
        pre.appendChild(button);
      });
    },

    handleClick(event) {
      const button = event.target.closest('[data-copy-pre]');
      if (button) {
        const pre = button.closest('pre');
        const code = pre ? pre.querySelector('code') : null;
        this.copy(code ? code.textContent : pre?.textContent || '', button);
        return;
      }

      const code = event.target.closest('code');
      if (code && !code.closest('pre')) {
        this.copy(code.textContent || '', code);
      }
    },

    copy(text, el) {
      const value = (text || '').replace(/\s+$/, '');
      if (!value) return;

      const done = () => this.flash(el);

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, () => {
          if (legacyCopy(value)) done();
        });
      } else if (legacyCopy(value)) {
        done();
      }
    },

    flash(el) {
      el.setAttribute('data-copied', 'true');

      if (el.classList.contains('hb-copy-btn')) {
        if (!el.dataset.label) el.dataset.label = el.textContent || 'Copy';
        el.textContent = '✓ Đã copy';
        setTimeout(() => {
          el.removeAttribute('data-copied');
          el.textContent = el.dataset.label;
        }, 2000);
      } else {
        setTimeout(() => el.removeAttribute('data-copied'), 2000);
      }

      this.toast = '✓ Đã copy';
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastTimer = null;
        this.toast = '';
      }, 2000);
    },

    // --- Table of contents ---------------------------------------------

    highlightToc() {
      const links = this.$el.querySelectorAll('.hb-toc a[href^="#"]');
      if (!links.length) return;

      const headings = Array.from(
        this.$el.querySelectorAll('.hb-prose :is(h2, h3)[id]')
      );
      if (!headings.length) return;

      let current = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 140) {
          current = heading.id;
        } else {
          break;
        }
      }

      links.forEach((link) => {
        const active = link.getAttribute('href') === `#${current}`;
        if (active) {
          link.setAttribute('data-active', 'true');
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('data-active');
          link.removeAttribute('aria-current');
        }
      });
    },
  }));
}
