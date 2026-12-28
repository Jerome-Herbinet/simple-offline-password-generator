// simple-php-password-generator — Thème et préférences locales
// Seules la configuration (longueur, caractères spéciaux, classes) et le
// thème sont stockés, dans le localStorage du navigateur. Aucun mot de
// passe généré n'est jamais stocké.

var STORAGE_PREFIX = 'pwgen:';

function storageGet(key) {
    try {
        return localStorage.getItem(STORAGE_PREFIX + key);
    } catch (e) {
        return null;
    }
}

function storageSet(key, value) {
    try {
        localStorage.setItem(STORAGE_PREFIX + key, value);
    } catch (e) {}
}

// --- Thème ---

function toggleTheme() {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    storageSet('theme', next);
}

// --- Préférences du formulaire ---

function savePreferences() {
    var form = document.querySelector('.config-form');
    if (!form) return;
    storageSet('length', form.elements.length.value);
    storageSet('special', form.elements.special.value);
    storageSet('lower', form.elements.lower.checked ? '1' : '0');
    storageSet('upper', form.elements.upper.checked ? '1' : '0');
    storageSet('digits', form.elements.digits.checked ? '1' : '0');
}

function loadPreferences() {
    var form = document.querySelector('.config-form');
    if (!form) return;

    var length = storageGet('length');
    if (length !== null && length !== '') {
        form.elements.length.value = length;
    }

    var special = storageGet('special');
    if (special !== null) {
        form.elements.special.value = special;
    }

    ['lower', 'upper', 'digits'].forEach(function (name) {
        var value = storageGet(name);
        if (value !== null) {
            form.elements[name].checked = value === '1';
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    loadPreferences();

    var form = document.querySelector('.config-form');
    if (form) {
        form.addEventListener('input', savePreferences);
        form.addEventListener('change', savePreferences);
        form.addEventListener('submit', savePreferences);
    }
});

// --- Copie presse-papiers ---

function copyPassword() {
    const passwordEl = document.getElementById('password');
    const copyBtn = document.querySelector('.btn-copy');
    const hintEl = document.getElementById('copy-hint');
    const password = passwordEl.textContent;

    const copyLabel = copyBtn.dataset.copyLabel || 'Copier';
    const copiedLabel = copyBtn.dataset.copiedLabel || 'Copié !';
    const manualHint = copyBtn.dataset.manualHint || '';

    const done = () => {
        copyBtn.textContent = copiedLabel;
        copyBtn.classList.add('copied');
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtn.textContent = copyLabel;
        }, 2000);
    };

    const fallback = () => {
        const range = document.createRange();
        range.selectNodeContents(passwordEl);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try {
            document.execCommand('copy');
            done();
        } catch (e) {
            hintEl.textContent = manualHint;
        }
        selection.removeAllRanges();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(password).then(done).catch(fallback);
    } else {
        fallback();
    }
}
