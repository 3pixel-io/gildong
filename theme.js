(function () {
  const THEME_KEY = 'gildong_theme_v1';

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // localStorage 사용 불가 환경 무시
    }

    document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
      const sunIcon = btn.querySelector('.icon-sun');
      const moonIcon = btn.querySelector('.icon-moon');
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
      btn.setAttribute('title', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');

      if (sunIcon && moonIcon) {
        sunIcon.classList.toggle('hidden', !isDark);
        moonIcon.classList.toggle('hidden', isDark);
      }
    });
  }

  function toggleTheme() {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
  }

  function initThemeButtons() {
    document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
      if (btn.dataset.themeBound === 'true') return;
      btn.dataset.themeBound = 'true';
      btn.addEventListener('click', toggleTheme);
    });
    applyTheme(getSavedTheme());
  }

  document.addEventListener('DOMContentLoaded', initThemeButtons);
  window.addEventListener('pageshow', () => applyTheme(getSavedTheme()));
})();
