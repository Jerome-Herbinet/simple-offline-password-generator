// simple-offline-password-generator — Application statique (100% client-side).
// Génération locale avec crypto.getRandomValues(), aucune donnée ne transite par le serveur.

const TRANSLATIONS = {"en": {"title": "Offline password & passphrase generator", "subtitle": "Simple, fast, and based on the KISS principle.", "length_label": "Password length", "length_help": "Default: 16 characters", "special_label": "Special characters", "special_help": "Default: +/*-=$@!?~#|", "include_lower": "Lowercase (a-z)", "include_upper": "Uppercase (A-Z)", "include_digits": "Digits (0-9)", "generate": "Generate password", "generated": "Password generated:", "copy": "Copy", "copied": "Copied!", "copy_manual": "Select and press Ctrl+C (or Cmd+C on macOS).", "strength_label": "Estimated crack time (Hive Systems): %s", "strength_source": "Source: Hive Systems - 12× RTX 5090, bcrypt cost 10", "scale_label": "Severity scale:", "scale_instant": "Instant", "scale_red": "< 2 years", "scale_orange": "2 years to < 5 billion years", "scale_green": "≥ 5 billion years", "time_instant": "instant", "time_minutes": "minutes", "time_hours": "hours", "time_days": "days", "time_day": "day", "time_months": "months", "time_week": "week", "time_weeks": "weeks", "time_years": "years", "time_year": "year", "error_length": "Error: password length must be a positive integer.", "error_charset": "Error: at least one character class must be selected.", "footer": "No passwords stored · Preferences kept in your browser", "theme_to_light": "Light", "theme_to_dark": "Dark", "reset_to": "Reset to %s", "about_origin": "Web port of", "mode_random": "Random password", "mode_passphrase": "Passphrase", "word_count_label": "Number of words", "separator_label": "Separator", "entropy_label": "Estimated entropy: ~%s bits", "lang_label": "Language", "context_local": "Local mode: optimal security — you control the installation, no connection", "context_https": "Online (HTTPS): code passes through your host, which may have a say in it — risk if compromised, even when encrypted", "context_http": "Warning: unencrypted HTTP — transit can be modified. For better security: use HTTPS or install the app locally on your PC"}, "fr": {"title": "Générateur de mot de passe et phrase de passe hors ligne", "subtitle": "Simple, rapide, et basé sur le principe KISS.", "length_label": "Longueur du mot de passe", "length_help": "Défaut : 16 caractères", "special_label": "Caractères spéciaux", "special_help": "Défaut : +/*-=$@!?~#|", "include_lower": "Minuscules (a-z)", "include_upper": "Majuscules (A-Z)", "include_digits": "Chiffres (0-9)", "generate": "Générer le mot de passe", "generated": "Mot de passe généré :", "copy": "Copier", "copied": "Copié !", "copy_manual": "Sélectionnez et faites Ctrl+C (ou Cmd+C sur macOS).", "strength_label": "Temps de piratage estimé (Hive Systems) : %s", "strength_source": "Source : Hive Systems - 12× RTX 5090, bcrypt (10)", "scale_label": "Échelle de gravité :", "scale_instant": "Instantané", "scale_red": "< 2 ans", "scale_orange": "2 ans à < 5 Md ans", "scale_green": "≥ 5 Md ans", "time_instant": "instantané", "time_minutes": "minutes", "time_hours": "heures", "time_days": "jours", "time_day": "jour", "time_months": "mois", "time_week": "semaine", "time_weeks": "semaines", "time_years": "ans", "time_year": "an", "error_length": "Erreur : la longueur doit être un entier positif.", "error_charset": "Erreur : au moins une classe de caractères doit être sélectionnée.", "footer": "Aucun mot de passe stocké · Préférences conservées dans votre navigateur", "theme_to_light": "Clair", "theme_to_dark": "Sombre", "reset_to": "Réinitialiser à %s", "about_origin": "Port web de", "mode_random": "Mot de passe aléatoire", "mode_passphrase": "Phrase de passe", "word_count_label": "Nombre de mots", "separator_label": "Séparateur", "entropy_label": "Entropie estimée : ~%s bits", "lang_label": "Langue", "context_local": "Mode local : sécurité optimale — vous contrôlez l'installation, aucune connexion", "context_https": "En ligne (HTTPS) : le code passe par votre hébergeur, qui peut avoir la main dessus — risque si compromis, même chiffré", "context_http": "Attention : HTTP non chiffré — le transit peut être modifié. Pour plus de sécurité : utilisez HTTPS ou installez l'app en local sur votre PC"}, "it": {"title": "Generatore di password e frasi di password offline", "subtitle": "Semplice, veloce, e basato sul principio KISS.", "length_label": "Lunghezza della password", "length_help": "Predefinita: 16 caratteri", "special_label": "Caratteri speciali", "special_help": "Predefiniti: +/*-=$@!?~#|", "include_lower": "Minuscole (a-z)", "include_upper": "Maiuscole (A-Z)", "include_digits": "Cifre (0-9)", "generate": "Genera password", "generated": "Password generata:", "copy": "Copia", "copied": "Copiato!", "copy_manual": "Seleziona e premi Ctrl+C (o Cmd+C su macOS).", "strength_label": "Tempo di attacco stimato (Hive Systems): %s", "strength_source": "Fonte: Hive Systems - 12× RTX 5090, bcrypt (10)", "scale_label": "Scala di gravità:", "scale_instant": "Istantaneo", "scale_red": "< 2 anni", "scale_orange": "2 anni a < 5 Md anni", "scale_green": "≥ 5 Md anni", "time_instant": "istantaneo", "time_minutes": "minuti", "time_hours": "ore", "time_days": "giorni", "time_day": "giorno", "time_months": "mesi", "time_week": "settimana", "time_weeks": "settimane", "time_years": "anni", "time_year": "anno", "error_length": "Errore: la lunghezza deve essere un numero intero positivo.", "error_charset": "Errore: almeno una classe di caratteri deve essere selezionata.", "footer": "Nessuna password salvata · Preferenze nel tuo browser", "theme_to_light": "Chiaro", "theme_to_dark": "Scuro", "reset_to": "Reset a %s", "about_origin": "Porting web di", "mode_random": "Password casuale", "mode_passphrase": "Frase di password", "word_count_label": "Numero di parole", "separator_label": "Separatore", "entropy_label": "Entropia stimata: ~%s bit", "lang_label": "Lingua", "context_local": "Modalità locale: sicurezza ottimale — controllo dell'installazione, nessuna connessione", "context_https": "Online (HTTPS): il codice passa da un server di hosting (che può avere voce in capitolo) — rischio se compromesso, anche se cifrato", "context_http": "Attenzione: HTTP non cifrato — il traffico può essere modificato. Per maggiore sicurezza: usate HTTPS o installate l'app in locale sul vostro PC"}, "de": {"title": "Offline-Passwort- und Passphrase-Generator", "subtitle": "Einfach, schnell, und basiert auf dem KISS-Prinzip.", "length_label": "Passwortlänge", "length_help": "Standard: 16 Zeichen", "special_label": "Sonderzeichen", "special_help": "Standard: +/*-=$@!?~#|", "include_lower": "Kleinbuchstaben (a-z)", "include_upper": "Großbuchstaben (A-Z)", "include_digits": "Ziffern (0-9)", "generate": "Passwort generieren", "generated": "Passwort generiert:", "copy": "Kopieren", "copied": "Kopiert!", "copy_manual": "Auswählen und Strg+C drücken (oder Cmd+C auf macOS).", "strength_label": "Geschätzte Knackzeit (Hive Systems): %s", "strength_source": "Quelle: Hive Systems - 12× RTX 5090, bcrypt (10)", "scale_label": "Schweregrad-Skala:", "scale_instant": "Sofort", "scale_red": "< 2 Jahre", "scale_orange": "2 Jahre bis < 5 Md Jahre", "scale_green": "≥ 5 Md Jahre", "time_instant": "sofort", "time_minutes": "Minuten", "time_hours": "Stunden", "time_days": "Tage", "time_day": "Tag", "time_months": "Monate", "time_week": "Woche", "time_weeks": "Wochen", "time_years": "Jahre", "time_year": "Jahr", "error_length": "Fehler: Die Passwortlänge muss eine positive ganze Zahl sein.", "error_charset": "Fehler: Mindestens eine Zeichenklasse muss ausgewählt sein.", "footer": "Keine Passwörter gespeichert · Einstellungen in Ihrem Browser", "theme_to_light": "Hell", "theme_to_dark": "Dunkel", "reset_to": "Auf %s zurücksetzen", "about_origin": "Web-Port von", "mode_random": "Zufälliges Passwort", "mode_passphrase": "Passphrase", "word_count_label": "Anzahl der Wörter", "separator_label": "Trennzeichen", "entropy_label": "Geschätzte Entropie: ~%s Bits", "lang_label": "Sprache", "context_local": "Lokaler Modus: optimale Sicherheit — Sie kontrollieren die Installation, keine Verbindung", "context_https": "Online (HTTPS): der Code läuft über Ihren Host, der Mitspracherecht haben kann — Risiko bei Kompromittierung, auch bei Verschlüsselung", "context_http": "Warnung: unverschlüsseltes HTTP — der Transit kann verändert werden. Für mehr Sicherheit: HTTPS verwenden oder die App lokal auf Ihrem PC installieren"}, "es": {"title": "Generador de contraseñas y frases de contraseña sin conexión", "subtitle": "Simple, rápido, y basado en el principio KISS.", "length_label": "Longitud de la contraseña", "length_help": "Predeterminada: 16 caracteres", "special_label": "Caracteres especiales", "special_help": "Predeterminados: +/*-=$@!?~#|", "include_lower": "Minúsculas (a-z)", "include_upper": "Mayúsculas (A-Z)", "include_digits": "Dígitos (0-9)", "generate": "Generar contraseña", "generated": "Contraseña generada:", "copy": "Copiar", "copied": "¡Copiado!", "copy_manual": "Seleccione y pulse Ctrl+C (o Cmd+C en macOS).", "strength_label": "Tiempo de descifrado estimado (Hive Systems): %s", "strength_source": "Fuente: Hive Systems - 12× RTX 5090, bcrypt (10)", "scale_label": "Escala de gravedad:", "scale_instant": "Instantáneo", "scale_red": "< 2 años", "scale_orange": "2 años a < 5 Md años", "scale_green": "≥ 5 Md años", "time_instant": "instantáneo", "time_minutes": "minutos", "time_hours": "horas", "time_days": "días", "time_day": "día", "time_months": "meses", "time_week": "semana", "time_weeks": "semanas", "time_years": "años", "time_year": "año", "error_length": "Error: la longitud debe ser un número entero positivo.", "error_charset": "Error: al menos una clase de caracteres debe estar seleccionada.", "footer": "No se guardan contraseñas · Preferencias en su navegador", "theme_to_light": "Claro", "theme_to_dark": "Oscuro", "reset_to": "Restablecer a %s", "about_origin": "Port web de", "mode_random": "Contraseña aleatoria", "mode_passphrase": "Frase de contraseña", "word_count_label": "Número de palabras", "separator_label": "Separador", "entropy_label": "Entropía estimada: ~%s bits", "lang_label": "Idioma", "context_local": "Modo local: seguridad óptima — control de la instalación, sin conexión", "context_https": "En línea (HTTPS): el código pasa por su hosting, que puede tener voz en el asunto — riesgo si está comprometido, incluso cifrado", "context_http": "Atención: HTTP sin cifrar — el tráfico puede modificarse. Para más seguridad: use HTTPS o instale la app en local en su PC"}, "pt": {"title": "Gerador de senhas e frases de senha offline", "subtitle": "Simples, rápido, e baseado no princípio KISS.", "length_label": "Comprimento da senha", "length_help": "Padrão: 16 caracteres", "special_label": "Caracteres especiais", "special_help": "Padrão: +/*-=$@!?~#|", "include_lower": "Minúsculas (a-z)", "include_upper": "Maiúsculas (A-Z)", "include_digits": "Dígitos (0-9)", "generate": "Gerar senha", "generated": "Senha gerada:", "copy": "Copiar", "copied": "Copiado!", "copy_manual": "Selecione e pressione Ctrl+C (ou Cmd+C no macOS).", "strength_label": "Tempo estimado de quebra (Hive Systems): %s", "strength_source": "Fonte: Hive Systems - 12× RTX 5090, bcrypt (10)", "scale_label": "Escala de gravidade:", "scale_instant": "Instantâneo", "scale_red": "< 2 anos", "scale_orange": "2 anos a < 5 Md anos", "scale_green": "≥ 5 Md anos", "time_instant": "instantâneo", "time_minutes": "minutos", "time_hours": "horas", "time_days": "dias", "time_day": "dia", "time_months": "meses", "time_week": "semana", "time_weeks": "semanas", "time_years": "anos", "time_year": "ano", "error_length": "Erro: o comprimento deve ser um número inteiro positivo.", "error_charset": "Erro: pelo menos uma classe de caracteres deve ser selecionada.", "footer": "Nenhuma senha armazenada · Preferências no seu navegador", "theme_to_light": "Claro", "theme_to_dark": "Escuro", "reset_to": "Redefinir para %s", "about_origin": "Port web de", "mode_random": "Senha aleatória", "mode_passphrase": "Frase de senha", "word_count_label": "Número de palavras", "separator_label": "Separador", "entropy_label": "Entropia estimada: ~%s bits", "lang_label": "Idioma", "context_local": "Modo local: segurança óptima — controlo da instalação, sem ligação", "context_https": "Online (HTTPS): o código passa pelo seu hosting, que pode ter voz no assunto — risco se estiver comprometido, mesmo cifrado", "context_http": "Atenção: HTTP sem encriptação — o trânsito pode ser modificado. Para maior segurança: use HTTPS ou instale a app localmente no seu PC"}};

// ===== Constantes =====

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const DEFAULT_SPECIAL = '+/*-=$@!?~#|';
const DEFAULT_LENGTH = 16;
const DEFAULT_WORD_COUNT = 6;
const DEFAULT_SEPARATOR = '-';

// ===== Traductions =====
// (injectées ci-dessus par génération depuis la version PHP)

// ===== Détection de la langue =====

let currentLang = 'en';

function detectLanguage() {
    const params = new URLSearchParams(location.search);
    const override = params.get('lang');
    if (override && TRANSLATIONS[override]) return override;
    const langs = navigator.languages || [navigator.language || 'en'];
    for (const l of langs) {
        const code = String(l).substring(0, 2).toLowerCase();
        if (TRANSLATIONS[code]) return code;
    }
    return 'en';
}

function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let str = dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] !== undefined ? TRANSLATIONS.en[key] : key);
    for (let i = 1; i < arguments.length; i++) {
        str = str.replace('%s', arguments[i]);
    }
    return str;
}

// ===== Contexte d'exécution (local / HTTPS / HTTP) =====

function detectContext() {
    const protocol = location.protocol;
    if (protocol === 'file:') return 'local';
    if (protocol === 'https:') return 'https';
    return 'http';
}

function updateContextNotice() {
    const notice = document.getElementById('context-notice');
    if (!notice) return;
    const context = detectContext();
    notice.className = 'context-notice ' + context;
    notice.textContent = t('context_' + context);
}

// ===== Application des traductions à la page =====

function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        el.textContent = t(el.dataset.i18n);
    });
    // Labels dynamiques des boutons reset
    document.querySelectorAll('.btn-reset').forEach(function (btn) {
        btn.textContent = t('reset_to', btn.dataset.default);
    });
    // Labels dynamiques du bouton copy
    const copyBtn = document.getElementById('copy-btn');
    if (copyBtn) {
        copyBtn.dataset.copyLabel = t('copy');
        copyBtn.dataset.copiedLabel = t('copied');
        copyBtn.dataset.manualHint = t('copy_manual');
    }
    document.getElementById('lang').value = currentLang;
    updateContextNotice();
    document.body.classList.remove('i18n-pending');
}

// ===== Aléatoire cryptographiquement secure =====

// Indice aléatoire uniforme dans [0, max), sans biais modulo.
function randomIndex(max) {
    const range = 0x100000000; // 2^32
    const limit = range - (range % max);
    const arr = new Uint32Array(1);
    let x;
    do {
        crypto.getRandomValues(arr);
        x = arr[0];
    } while (x >= limit);
    return x % max;
}

// ===== Génération d'un mot de passe aléatoire =====

function generatePassword(length, special, useLower, useUpper, useDigits) {
    let charset = '';
    if (useLower) charset += LOWERCASE;
    if (useUpper) charset += UPPERCASE;
    if (useDigits) charset += DIGITS;
    charset += special;
    if (charset === '') throw new Error('empty charset');

    const hasSpecial = /[^A-Za-z0-9]/.test(special);
    const required = (useLower && useUpper && useDigits && hasSpecial) ? 4 : 3;

    while (true) {
        let password = '';
        for (let i = 0; i < length; i++) {
            password += charset[randomIndex(charset.length)];
        }
        if (length >= required) {
            if (useLower && !/[a-z]/.test(password)) continue;
            if (useUpper && !/[A-Z]/.test(password)) continue;
            if (useDigits && !/[0-9]/.test(password)) continue;
            if (hasSpecial && /[^A-Za-z0-9]/.test(password) === false) continue;
        }
        return password;
    }
}

// ===== Génération d'une phrase de passe =====

function generatePassphrase(wordCount, separator, lang) {
    const words = WORDLISTS[lang] || WORDLISTS.en;
    const selected = [];
    for (let i = 0; i < wordCount; i++) {
        selected.push(words[randomIndex(words.length)]);
    }
    const entropyBits = wordCount * Math.log2(words.length);
    return { text: selected.join(separator), entropyBits: entropyBits };
}

// ===== Temps de piratage (Hive Systems, 12× RTX 5090, bcrypt cost 10) =====

const TIME_TABLE = {
    4:  ['Instantané', 'Instantané', 'Instantané', 'Instantané', 'Instantané'],
    5:  ['Instantané', 'Instantané', '57 minutes', '2 heures', '4 heures'],
    6:  ['Instantané', '46 minutes', '2 jours', '6 jours', '2 semaines'],
    7:  ['Instantané', '20 heures', '4 mois', '1 an', '2 ans'],
    8:  ['Instantané', '3 semaines', '15 ans', '62 ans', '164 ans'],
    9:  ['2 heures', '2 ans', '791 ans', '3k ans', '11k ans'],
    10: ['1 jour', '40 ans', '41k ans', '238k ans', '803k ans'],
    11: ['1 semaine', '1k ans', '2M ans', '14M ans', '56M ans'],
    12: ['3 mois', '27k ans', '111M ans', '917M ans', '3Md ans'],
    13: ['3 ans', '705k ans', '5Md ans', '56Md ans', '275Md ans'],
    14: ['28 ans', '18M ans', '300Md ans', '3Bn ans', '19Bn ans'],
    15: ['284 ans', '477M ans', '15Bn ans', '218Bn ans', '1Bd ans'],
    16: ['2k ans', '12Md ans', '812Bn ans', '13Bd ans', '94Bd ans'],
    17: ['28k ans', '322Md ans', '42Bd ans', '840Bd ans', '6Tn ans'],
    18: ['284k ans', '8Bn ans', '2Tn ans', '52Tn ans', '463Tn ans']
};

function getCrackTime(length, hasSpecial) {
    const col = hasSpecial ? 4 : 3;
    if (length < 4) return 'instant';
    if (length > 18) return '> ' + TIME_TABLE[18][col];
    return TIME_TABLE[length][col];
}

function formatTime(entry) {
    let prefix = '';
    if (entry.startsWith('> ')) {
        prefix = '> ';
        entry = entry.substring(2);
    }
    if (entry === 'Instantané') return prefix + t('time_instant');
    const sci = entry.match(/^(\d+)(Md|Bn|Bd|Tn|k|M) ans$/);
    if (sci) {
        const exponents = { k: '³', M: '⁶', Md: '⁹', Bn: '¹²', Bd: '¹⁵', Tn: '¹⁸' };
        return prefix + sci[1] + ' × 10' + (exponents[sci[2]] || '') + ' ' + t('time_years');
    }
    const simple = entry.match(/^(\d+) (.+)$/);
    if (simple) {
        const unitMap = {
            minutes: 'time_minutes', heures: 'time_hours',
            jours: 'time_days', jour: 'time_day',
            mois: 'time_months', semaines: 'time_weeks',
            semaine: 'time_week', ans: 'time_years', an: 'time_year'
        };
        if (unitMap[simple[2]]) {
            return prefix + simple[1] + ' ' + t(unitMap[simple[2]]);
        }
    }
    return prefix + entry;
}

function getTimeCategory(entry) {
    entry = entry.replace(/^> /, '');
    if (entry === 'Instantané') return 'instant';
    const sci = entry.match(/^(\d+)(Md|Bn|Bd|Tn|k|M) ans$/);
    if (sci) {
        const suffix = sci[2];
        const mantissa = parseInt(sci[1], 10);
        if (['Bn', 'Bd', 'Tn'].indexOf(suffix) !== -1) return 'green';
        if (suffix === 'Md' && mantissa >= 5) return 'green';
        return 'orange';
    }
    const simple = entry.match(/^(\d+) (.+)$/);
    if (simple) {
        if (simple[2] === 'an') return 'red';
        if (simple[2] === 'ans') return 'orange';
        return 'red';
    }
    return 'red';
}

// ===== Préférences locales (localStorage) =====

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

function savePreferences() {
    const form = document.getElementById('config-form');
    if (!form) return;
    const fields = form.elements;
    const modeInput = form.querySelector('input[name="mode"]:checked');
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
    const form = document.getElementById('config-form');
    if (!form) return;
    const fields = form.elements;

    const mode = storageGet('mode');
    if (mode === 'random' || mode === 'passphrase') {
        const modeRadio = form.querySelector('input[name="mode"][value="' + mode + '"]');
        if (modeRadio) modeRadio.checked = true;
    }

    const length = storageGet('length');
    if (length !== null && /^\d+$/.test(length)) {
        fields.namedItem('length').value = length;
    }
    const special = storageGet('special');
    if (special !== null) {
        fields.namedItem('special').value = special;
    }
    ['lower', 'upper', 'digits'].forEach(function (name) {
        const value = storageGet(name);
        if (value !== null) {
            fields.namedItem(name).checked = value === '1';
        }
    });
    const wordCount = storageGet('word_count');
    if (wordCount !== null && /^\d+$/.test(wordCount)) {
        fields.namedItem('word_count').value = wordCount;
    }
    const separator = storageGet('separator');
    if (separator !== null) {
        fields.namedItem('separator').value = separator;
    }
}

// ===== Thème =====

function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    storageSet('theme', next);
}

// ===== Reset aux valeurs par défaut =====

function updateResetButtons() {
    document.querySelectorAll('.btn-reset').forEach(function (btn) {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        btn.hidden = input.value === btn.dataset.default;
    });
}

function initResetButtons() {
    document.querySelectorAll('.btn-reset').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const input = document.getElementById(btn.dataset.target);
            if (!input) return;
            input.value = btn.dataset.default;
            input.dispatchEvent(new Event('input', { bubbles: true }));
        });
    });
}

// ===== Bascule du mode (aléatoire / phrase de passe) =====

function updateModeVisibility() {
    const form = document.getElementById('config-form');
    if (!form) return;
    const modeInput = form.querySelector('input[name="mode"]:checked');
    const mode = modeInput ? modeInput.value : 'random';
    document.querySelectorAll('.mode-section').forEach(function (section) {
        section.hidden = section.dataset.mode !== mode;
    });
}

// ===== Copie presse-papiers =====

function copyPassword() {
    const passwordEl = document.getElementById('password');
    const copyBtn = document.getElementById('copy-btn');
    const hintEl = document.getElementById('copy-hint');
    const password = passwordEl.textContent;

    const done = function () {
        copyBtn.querySelector('span').textContent = copyBtn.dataset.copiedLabel;
        copyBtn.classList.add('copied');
        setTimeout(function () {
            copyBtn.classList.remove('copied');
            copyBtn.querySelector('span').textContent = copyBtn.dataset.copyLabel;
        }, 2000);
    };

    const fallback = function () {
        const range = document.createRange();
        range.selectNodeContents(passwordEl);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try {
            document.execCommand('copy');
            done();
        } catch (e) {
            hintEl.textContent = copyBtn.dataset.manualHint;
        }
        selection.removeAllRanges();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(password).then(done).catch(fallback);
    } else {
        fallback();
    }
}

// ===== Génération et affichage =====

let lastResult = null;

function showError(message) {
    const errorEl = document.getElementById('error');
    errorEl.textContent = message;
    errorEl.hidden = false;
}

function showResult(result) {
    lastResult = result;
    document.getElementById('password').textContent = result.password;
    document.getElementById('result').hidden = false;
    document.getElementById('copy-hint').textContent = '';
    document.getElementById('error').hidden = true;
    renderStrength(result);
}

function renderStrength(result) {
    if (result.mode === 'passphrase') {
        document.getElementById('strength-random').hidden = true;
        const sp = document.getElementById('strength-passphrase');
        sp.hidden = false;
        const label = document.getElementById('entropy-label');
        label.textContent = t('entropy_label', String(Math.round(result.entropyBits)));
        label.className = 'strength-label ' + (result.entropyBits >= 60 ? 'green' : (result.entropyBits >= 40 ? 'orange' : 'red'));
    } else {
        document.getElementById('strength-passphrase').hidden = true;
        const sr = document.getElementById('strength-random');
        sr.hidden = false;
        const label = document.getElementById('strength-label');
        label.textContent = t('strength_label', result.crackTime);
        label.className = 'strength-label ' + result.category;
        document.querySelectorAll('.scale-item').forEach(function (item) {
            item.classList.toggle('active', item.dataset.scale === result.category);
        });
    }
}

function generate() {
    const form = document.getElementById('config-form');
    const fields = form.elements;
    const modeInput = form.querySelector('input[name="mode"]:checked');
    const mode = modeInput ? modeInput.value : 'random';

    if (mode === 'passphrase') {
        const wordCount = Math.min(20, Math.max(1, parseInt(fields.namedItem('word_count').value, 10) || DEFAULT_WORD_COUNT));
        const separator = fields.namedItem('separator').value;
        const result = generatePassphrase(wordCount, separator, currentLang);
        showResult({ mode: 'passphrase', password: result.text, entropyBits: result.entropyBits });
    } else {
        const length = parseInt(fields.namedItem('length').value, 10);
        const special = fields.namedItem('special').value;
        const useLower = fields.namedItem('lower').checked;
        const useUpper = fields.namedItem('upper').checked;
        const useDigits = fields.namedItem('digits').checked;

        if (!length || length < 1) {
            showError(t('error_length'));
            return;
        }
        if (!useLower && !useUpper && !useDigits && special === '') {
            showError(t('error_charset'));
            return;
        }
        const password = generatePassword(length, special, useLower, useUpper, useDigits);
        const hasSpecial = /[^A-Za-z0-9]/.test(special);
        const rawTime = getCrackTime(length, hasSpecial);
        showResult({
            mode: 'random',
            password: password,
            crackTime: formatTime(rawTime),
            category: getTimeCategory(rawTime)
        });
    }
    savePreferences();
}

// ===== Initialisation =====

document.addEventListener('DOMContentLoaded', function () {
    currentLang = detectLanguage();
    applyTranslations();
    loadPreferences();
    initResetButtons();
    updateResetButtons();
    updateModeVisibility();

    const form = document.getElementById('config-form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        generate();
    });
    form.addEventListener('input', function () {
        savePreferences();
        updateResetButtons();
    });
    form.addEventListener('change', function () {
        savePreferences();
        updateResetButtons();
        updateModeVisibility();
    });
    document.getElementById('lang').addEventListener('change', function (e) {
        currentLang = e.target.value;
        applyTranslations();
        if (lastResult) renderStrength(lastResult);
    });
});
