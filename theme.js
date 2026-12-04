// Apply the saved choice before styles load to avoid a flash of the wrong theme.
// Without a saved choice the page follows the system setting.
(() => {
    const storageKey = 'theme';
    const root = document.documentElement;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    const normalize = value => (value === 'light' || value === 'dark') ? value : 'system';

    let saved = null;
    try {
        saved = localStorage.getItem(storageKey);
    } catch {
        // The toggle still works for this page when browser storage is unavailable.
    }
    root.dataset.theme = normalize(saved);

    const effectiveTheme = () => {
        const theme = root.dataset.theme;
        if (theme === 'light' || theme === 'dark') return theme;
        return systemDark.matches ? 'dark' : 'light';
    };

    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('theme-toggle').addEventListener('click', () => {
            const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
            root.dataset.theme = next;
            try {
                localStorage.setItem(storageKey, next);
            } catch {
                // Keep the choice for this page even without storage.
            }
        });
    });

    window.addEventListener('storage', event => {
        if (event.key === storageKey || event.key === null) {
            root.dataset.theme = normalize(event.newValue);
        }
    });
})();
