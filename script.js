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

// NB : form.elements.length est masqué par la propriété length de
// HTMLCollection (ça retourne un nombre). namedItem() force l'accès
// au champ nommé, pour length comme pour les autres.
function savePreferences() {
    var form = document.querySelector('.config-form');
    if (!form) return;
    var fields = form.elements;
    var modeInput = form.querySelector('input[name="mode"]:checked');
    storageSet('mode', modeInput ? modeInput.value : 'random');
    storageSet('length', fields.namedItem('length').value);
    storageSet('special', fields.namedItem('special').value);
    storageSet('lower', fields.namedItem('lower').checked ? '1' : '0');
    storageSet('upper', fields.namedItem('upper').checked ? '1' : '0');
    storageSet('digits', fields.namedItem('digits').checked ? '1' : '0');
    storageSet('word_count', fields.namedItem('word_count').value);
    storageSet('separator', fields.namedItem('separator').value);
}

function loadPreferences() {
    var form = document.querySelector('.config-form');
    if (!form) return;
    var fields = form.elements;

    var mode = storageGet('mode');
    if (mode === 'random' || mode === 'passphrase') {
        var modeRadio = form.querySelector('input[name="mode"][value="' + mode + '"]');
        if (modeRadio) modeRadio.checked = true;
    }

    var length = storageGet('length');
    if (length !== null && /^\d+$/.test(length)) {
        fields.namedItem('length').value = length;
    }

    var special = storageGet('special');
    if (special !== null) {
        fields.namedItem('special').value = special;
    }

    ['lower', 'upper', 'digits'].forEach(function (name) {
        var value = storageGet(name);
        if (value !== null) {
            fields.namedItem(name).checked = value === '1';
        }
    });

    var wordCount = storageGet('word_count');
    if (wordCount !== null && /^\d+$/.test(wordCount)) {
        fields.namedItem('word_count').value = wordCount;
    }

    var separator = storageGet('separator');
    if (separator !== null) {
        fields.namedItem('separator').value = separator;
    }
}

// --- Reset aux valeurs par défaut ---
// Comme dans la version bash : le reset n'est proposé que lorsque la
// valeur courante diffère du défaut, et le libellé affiche la cible.

function updateResetButtons() {
    document.querySelectorAll('.btn-reset').forEach(function (btn) {
        var input = document.getElementById(btn.dataset.target);
        if (!input) return;
        btn.hidden = input.value === btn.dataset.default;
    });
}

function initResetButtons() {
    document.querySelectorAll('.btn-reset').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var input = document.getElementById(btn.dataset.target);
            if (!input) return;
            input.value = btn.dataset.default;
            // Déclenche la sauvegarde des préférences et la mise à jour
            // de la visibilité des boutons via les listeners du formulaire.
            input.dispatchEvent(new Event('input', { bubbles: true }));
        });
    });
}

// --- Bascule du mode (mot de passe aléatoire / phrase de passe) ---

function updateModeVisibility() {
    var form = document.querySelector('.config-form');
    if (!form) return;
    var modeInput = form.querySelector('input[name="mode"]:checked');
    var mode = modeInput ? modeInput.value : 'random';
    document.querySelectorAll('.mode-section').forEach(function (section) {
        section.hidden = section.dataset.mode !== mode;
    });
}

document.addEventListener('DOMContentLoaded', function () {
    loadPreferences();
    initResetButtons();
    updateResetButtons();
    updateModeVisibility();

    var form = document.querySelector('.config-form');
    if (form) {
        form.addEventListener('input', function () {
            savePreferences();
            updateResetButtons();
        });
        form.addEventListener('change', function () {
            savePreferences();
            updateResetButtons();
            updateModeVisibility();
        });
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
