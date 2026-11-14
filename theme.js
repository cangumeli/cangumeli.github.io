// Apply the saved preference before styles load to avoid a flash of the wrong theme.
(() => {
    const storageKey = 'theme';
    const themes = ['system', 'light', 'dark'];
    const normalize = value => themes.includes(value) ? value : 'system';
    let preference = 'system';

    try {
        preference = normalize(localStorage.getItem(storageKey));
    } catch {
        // The selector still works when browser storage is unavailable.
    }

    const applyTheme = value => {
        preference = normalize(value);
        document.documentElement.dataset.theme = preference;
        document.querySelectorAll('[data-theme-option]').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.themeOption === preference));
        });
    };

    applyTheme(preference);

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(preference);
        const selector = document.querySelector('.theme-selector');
        const mobileLayout = window.matchMedia('(max-width: 768px)');
        const placeSelector = () => {
            if (mobileLayout.matches) {
                document.querySelector('.profile-info').prepend(selector);
            } else {
                document.querySelector('.cv-button-container').append(selector);
            }
        };
        placeSelector();
        mobileLayout.addEventListener('change', placeSelector);
        selector.hidden = false;
        document.querySelectorAll('[data-theme-option]').forEach(button => {
            button.addEventListener('click', () => {
                applyTheme(button.dataset.themeOption);
                try {
                    localStorage.setItem(storageKey, preference);
                } catch {
                    // Keep the current selection for this page even without storage.
                }
            });
        });
    });

    window.addEventListener('storage', event => {
        if (event.key === storageKey || event.key === null) {
            applyTheme(event.newValue);
        }
    });
})();
