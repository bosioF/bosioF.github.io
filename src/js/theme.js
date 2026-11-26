(function () {
    var root = document.documentElement;

    try {
        var stored = localStorage.getItem('theme');
        var theme = stored === 'light' || stored === 'dark'
            ? stored
            : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        root.setAttribute('data-theme', theme);
    } catch (e) {
        root.setAttribute('data-theme', 'light');
    }

    function setStoredTheme(value) {
        try {
            localStorage.setItem('theme', value);
        } catch (e) {
            /* localStorage unavailable (private mode, etc.) — theme just won't persist */
        }
    }

    function initToggle() {
        var toggle = document.getElementById('themeToggle');
        if (!toggle) return;

        toggle.checked = root.getAttribute('data-theme') === 'dark';

        toggle.addEventListener('change', function () {
            var value = toggle.checked ? 'dark' : 'light';
            root.setAttribute('data-theme', value);
            setStoredTheme(value);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initToggle);
    } else {
        initToggle();
    }
})();
