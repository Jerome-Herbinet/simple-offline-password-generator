<?php
/**
 * simple-php-password-generator
 * Générateur de mot de passe hors ligne pour le web
 * Respecte la méthode KISS (Keep It Simple, Stupid)
 */

declare(strict_types=1);

// --- Ensembles de caractères ---
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const DEFAULT_SPECIAL = '+/*-=$@!?~#|';
const DEFAULT_LENGTH = 16;
const DEFAULT_WORD_COUNT = 6;
const DEFAULT_SEPARATOR = '-';

// --- Table de temps de piratage (Hive Systems, 12× RTX 5090, bcrypt cost 10) ---
// Format : longueur|sans_spéciaux_col4|avec_spéciaux_col5
// Les colonnes 1-3 du tableau bash ne sont pas utilisées ici.
const TIME_TABLE = [
    4  => ['Instantané', 'Instantané', 'Instantané', 'Instantané', 'Instantané'],
    5  => ['Instantané', 'Instantané', '57 minutes', '2 heures', '4 heures'],
    6  => ['Instantané', '46 minutes', '2 jours', '6 jours', '2 semaines'],
    7  => ['Instantané', '20 heures', '4 mois', '1 an', '2 ans'],
    8  => ['Instantané', '3 semaines', '15 ans', '62 ans', '164 ans'],
    9  => ['2 heures', '2 ans', '791 ans', '3k ans', '11k ans'],
    10 => ['1 jour', '40 ans', '41k ans', '238k ans', '803k ans'],
    11 => ['1 semaine', '1k ans', '2M ans', '14M ans', '56M ans'],
    12 => ['3 mois', '27k ans', '111M ans', '917M ans', '3Md ans'],
    13 => ['3 ans', '705k ans', '5Md ans', '56Md ans', '275Md ans'],
    14 => ['28 ans', '18M ans', '300Md ans', '3Bn ans', '19Bn ans'],
    15 => ['284 ans', '477M ans', '15Bn ans', '218Bn ans', '1Bd ans'],
    16 => ['2k ans', '12Md ans', '812Bn ans', '13Bd ans', '94Bd ans'],
    17 => ['28k ans', '322Md ans', '42Bd ans', '840Bd ans', '6Tn ans'],
    18 => ['284k ans', '8Bn ans', '2Tn ans', '52Tn ans', '463Tn ans'],
];

// --- Traductions ---
const TRANSLATIONS = [
    'en' => [
        'title' => 'Offline password & passphrase generator',
        'subtitle' => 'Simple, fast, and based on the KISS principle.',
        'length_label' => 'Password length',
        'length_help' => 'Default: 16 characters',
        'special_label' => 'Special characters',
        'special_help' => 'Default: +/*-=$@!?~#|',
        'include_lower' => 'Lowercase (a-z)',
        'include_upper' => 'Uppercase (A-Z)',
        'include_digits' => 'Digits (0-9)',
        'generate' => 'Generate password',
        'generated' => 'Password generated:',
        'copy' => 'Copy',
        'copied' => 'Copied!',
        'copy_manual' => 'Select and press Ctrl+C (or Cmd+C on macOS).',
        'strength_label' => 'Estimated crack time (Hive Systems): %s',
        'strength_source' => 'Source: Hive Systems - 12× RTX 5090, bcrypt cost 10',
        'scale_label' => 'Severity scale:',
        'scale_instant' => 'Instant',
        'scale_red' => '< 2 years',
        'scale_orange' => '2 years to < 5 billion years',
        'scale_green' => '≥ 5 billion years',
        'time_instant' => 'instant',
        'time_minutes' => 'minutes',
        'time_hours' => 'hours',
        'time_days' => 'days',
        'time_day' => 'day',
        'time_months' => 'months',
        'time_week' => 'week',
        'time_weeks' => 'weeks',
        'time_years' => 'years',
        'time_year' => 'year',
        'error_length' => 'Error: password length must be a positive integer.',
        'error_charset' => 'Error: at least one character class must be selected.',
        'footer' => 'No passwords stored · Preferences kept in your browser',
        'theme_to_light' => 'Light',
        'theme_to_dark' => 'Dark',
        'reset_to' => 'Reset to %s',
        'about_origin' => 'Web port of',
        'mode_random' => 'Random password',
        'mode_passphrase' => 'Passphrase',
        'word_count_label' => 'Number of words',
        'separator_label' => 'Separator',
        'entropy_label' => 'Estimated entropy: ~%s bits',
        'lang_label' => 'Language',
    ],
    'fr' => [
        'title' => 'Générateur de mot de passe et phrase de passe hors ligne',
        'subtitle' => 'Simple, rapide, et basé sur le principe KISS.',
        'length_label' => 'Longueur du mot de passe',
        'length_help' => 'Défaut : 16 caractères',
        'special_label' => 'Caractères spéciaux',
        'special_help' => 'Défaut : +/*-=$@!?~#|',
        'include_lower' => 'Minuscules (a-z)',
        'include_upper' => 'Majuscules (A-Z)',
        'include_digits' => 'Chiffres (0-9)',
        'generate' => 'Générer le mot de passe',
        'generated' => 'Mot de passe généré :',
        'copy' => 'Copier',
        'copied' => 'Copié !',
        'copy_manual' => 'Sélectionnez et faites Ctrl+C (ou Cmd+C sur macOS).',
        'strength_label' => 'Temps de piratage estimé (Hive Systems) : %s',
        'strength_source' => 'Source : Hive Systems - 12× RTX 5090, bcrypt (10)',
        'scale_label' => 'Échelle de gravité :',
        'scale_instant' => 'Instantané',
        'scale_red' => '< 2 ans',
        'scale_orange' => '2 ans à < 5 Md ans',
        'scale_green' => '≥ 5 Md ans',
        'time_instant' => 'instantané',
        'time_minutes' => 'minutes',
        'time_hours' => 'heures',
        'time_days' => 'jours',
        'time_day' => 'jour',
        'time_months' => 'mois',
        'time_week' => 'semaine',
        'time_weeks' => 'semaines',
        'time_years' => 'ans',
        'time_year' => 'an',
        'error_length' => 'Erreur : la longueur doit être un entier positif.',
        'error_charset' => 'Erreur : au moins une classe de caractères doit être sélectionnée.',
        'footer' => 'Aucun mot de passe stocké · Préférences conservées dans votre navigateur',
        'theme_to_light' => 'Clair',
        'theme_to_dark' => 'Sombre',
        'reset_to' => 'Réinitialiser à %s',
        'about_origin' => 'Port web de',
        'mode_random' => 'Mot de passe aléatoire',
        'mode_passphrase' => 'Phrase de passe',
        'word_count_label' => 'Nombre de mots',
        'separator_label' => 'Séparateur',
        'entropy_label' => 'Entropie estimée : ~%s bits',
        'lang_label' => 'Langue',
    ],
    'it' => [
        'title' => 'Generatore di password e frasi di password offline',
        'subtitle' => 'Semplice, veloce, e basato sul principio KISS.',
        'length_label' => 'Lunghezza della password',
        'length_help' => 'Predefinita: 16 caratteri',
        'special_label' => 'Caratteri speciali',
        'special_help' => 'Predefiniti: +/*-=$@!?~#|',
        'include_lower' => 'Minuscole (a-z)',
        'include_upper' => 'Maiuscole (A-Z)',
        'include_digits' => 'Cifre (0-9)',
        'generate' => 'Genera password',
        'generated' => 'Password generata:',
        'copy' => 'Copia',
        'copied' => 'Copiato!',
        'copy_manual' => 'Seleziona e premi Ctrl+C (o Cmd+C su macOS).',
        'strength_label' => 'Tempo di attacco stimato (Hive Systems): %s',
        'strength_source' => 'Fonte: Hive Systems - 12× RTX 5090, bcrypt (10)',
        'scale_label' => 'Scala di gravità:',
        'scale_instant' => 'Istantaneo',
        'scale_red' => '< 2 anni',
        'scale_orange' => '2 anni a < 5 Md anni',
        'scale_green' => '≥ 5 Md anni',
        'time_instant' => 'istantaneo',
        'time_minutes' => 'minuti',
        'time_hours' => 'ore',
        'time_days' => 'giorni',
        'time_day' => 'giorno',
        'time_months' => 'mesi',
        'time_week' => 'settimana',
        'time_weeks' => 'settimane',
        'time_years' => 'anni',
        'time_year' => 'anno',
        'error_length' => 'Errore: la lunghezza deve essere un numero intero positivo.',
        'error_charset' => 'Errore: almeno una classe di caratteri deve essere selezionata.',
        'footer' => 'Nessuna password salvata · Preferenze nel tuo browser',
        'theme_to_light' => 'Chiaro',
        'theme_to_dark' => 'Scuro',
        'reset_to' => 'Reset a %s',
        'about_origin' => 'Porting web di',
        'mode_random' => 'Password casuale',
        'mode_passphrase' => 'Frase di password',
        'word_count_label' => 'Numero di parole',
        'separator_label' => 'Separatore',
        'entropy_label' => 'Entropia stimata: ~%s bit',
        'lang_label' => 'Lingua',
    ],
    'de' => [
        'title' => 'Offline-Passwort- und Passphrase-Generator',
        'subtitle' => 'Einfach, schnell, und basiert auf dem KISS-Prinzip.',
        'length_label' => 'Passwortlänge',
        'length_help' => 'Standard: 16 Zeichen',
        'special_label' => 'Sonderzeichen',
        'special_help' => 'Standard: +/*-=$@!?~#|',
        'include_lower' => 'Kleinbuchstaben (a-z)',
        'include_upper' => 'Großbuchstaben (A-Z)',
        'include_digits' => 'Ziffern (0-9)',
        'generate' => 'Passwort generieren',
        'generated' => 'Passwort generiert:',
        'copy' => 'Kopieren',
        'copied' => 'Kopiert!',
        'copy_manual' => 'Auswählen und Strg+C drücken (oder Cmd+C auf macOS).',
        'strength_label' => 'Geschätzte Knackzeit (Hive Systems): %s',
        'strength_source' => 'Quelle: Hive Systems - 12× RTX 5090, bcrypt (10)',
        'scale_label' => 'Schweregrad-Skala:',
        'scale_instant' => 'Sofort',
        'scale_red' => '< 2 Jahre',
        'scale_orange' => '2 Jahre bis < 5 Md Jahre',
        'scale_green' => '≥ 5 Md Jahre',
        'time_instant' => 'sofort',
        'time_minutes' => 'Minuten',
        'time_hours' => 'Stunden',
        'time_days' => 'Tage',
        'time_day' => 'Tag',
        'time_months' => 'Monate',
        'time_week' => 'Woche',
        'time_weeks' => 'Wochen',
        'time_years' => 'Jahre',
        'time_year' => 'Jahr',
        'error_length' => 'Fehler: Die Passwortlänge muss eine positive ganze Zahl sein.',
        'error_charset' => 'Fehler: Mindestens eine Zeichenklasse muss ausgewählt sein.',
        'footer' => 'Keine Passwörter gespeichert · Einstellungen in Ihrem Browser',
        'theme_to_light' => 'Hell',
        'theme_to_dark' => 'Dunkel',
        'reset_to' => 'Auf %s zurücksetzen',
        'about_origin' => 'Web-Port von',
        'mode_random' => 'Zufälliges Passwort',
        'mode_passphrase' => 'Passphrase',
        'word_count_label' => 'Anzahl der Wörter',
        'separator_label' => 'Trennzeichen',
        'entropy_label' => 'Geschätzte Entropie: ~%s Bits',
        'lang_label' => 'Sprache',
    ],
    'es' => [
        'title' => 'Generador de contraseñas y frases de contraseña sin conexión',
        'subtitle' => 'Simple, rápido, y basado en el principio KISS.',
        'length_label' => 'Longitud de la contraseña',
        'length_help' => 'Predeterminada: 16 caracteres',
        'special_label' => 'Caracteres especiales',
        'special_help' => 'Predeterminados: +/*-=$@!?~#|',
        'include_lower' => 'Minúsculas (a-z)',
        'include_upper' => 'Mayúsculas (A-Z)',
        'include_digits' => 'Dígitos (0-9)',
        'generate' => 'Generar contraseña',
        'generated' => 'Contraseña generada:',
        'copy' => 'Copiar',
        'copied' => '¡Copiado!',
        'copy_manual' => 'Seleccione y pulse Ctrl+C (o Cmd+C en macOS).',
        'strength_label' => 'Tiempo de descifrado estimado (Hive Systems): %s',
        'strength_source' => 'Fuente: Hive Systems - 12× RTX 5090, bcrypt (10)',
        'scale_label' => 'Escala de gravedad:',
        'scale_instant' => 'Instantáneo',
        'scale_red' => '< 2 años',
        'scale_orange' => '2 años a < 5 Md años',
        'scale_green' => '≥ 5 Md años',
        'time_instant' => 'instantáneo',
        'time_minutes' => 'minutos',
        'time_hours' => 'horas',
        'time_days' => 'días',
        'time_day' => 'día',
        'time_months' => 'meses',
        'time_week' => 'semana',
        'time_weeks' => 'semanas',
        'time_years' => 'años',
        'time_year' => 'año',
        'error_length' => 'Error: la longitud debe ser un número entero positivo.',
        'error_charset' => 'Error: al menos una clase de caracteres debe estar seleccionada.',
        'footer' => 'No se guardan contraseñas · Preferencias en su navegador',
        'theme_to_light' => 'Claro',
        'theme_to_dark' => 'Oscuro',
        'reset_to' => 'Restablecer a %s',
        'about_origin' => 'Port web de',
        'mode_random' => 'Contraseña aleatoria',
        'mode_passphrase' => 'Frase de contraseña',
        'word_count_label' => 'Número de palabras',
        'separator_label' => 'Separador',
        'entropy_label' => 'Entropía estimada: ~%s bits',
        'lang_label' => 'Idioma',
    ],
    'pt' => [
        'title' => 'Gerador de senhas e frases de senha offline',
        'subtitle' => 'Simples, rápido, e baseado no princípio KISS.',
        'length_label' => 'Comprimento da senha',
        'length_help' => 'Padrão: 16 caracteres',
        'special_label' => 'Caracteres especiais',
        'special_help' => 'Padrão: +/*-=$@!?~#|',
        'include_lower' => 'Minúsculas (a-z)',
        'include_upper' => 'Maiúsculas (A-Z)',
        'include_digits' => 'Dígitos (0-9)',
        'generate' => 'Gerar senha',
        'generated' => 'Senha gerada:',
        'copy' => 'Copiar',
        'copied' => 'Copiado!',
        'copy_manual' => 'Selecione e pressione Ctrl+C (ou Cmd+C no macOS).',
        'strength_label' => 'Tempo estimado de quebra (Hive Systems): %s',
        'strength_source' => 'Fonte: Hive Systems - 12× RTX 5090, bcrypt (10)',
        'scale_label' => 'Escala de gravidade:',
        'scale_instant' => 'Instantâneo',
        'scale_red' => '< 2 anos',
        'scale_orange' => '2 anos a < 5 Md anos',
        'scale_green' => '≥ 5 Md anos',
        'time_instant' => 'instantâneo',
        'time_minutes' => 'minutos',
        'time_hours' => 'horas',
        'time_days' => 'dias',
        'time_day' => 'dia',
        'time_months' => 'meses',
        'time_week' => 'semana',
        'time_weeks' => 'semanas',
        'time_years' => 'anos',
        'time_year' => 'ano',
        'error_length' => 'Erro: o comprimento deve ser um número inteiro positivo.',
        'error_charset' => 'Erro: pelo menos uma classe de caracteres deve ser selecionada.',
        'footer' => 'Nenhuma senha armazenada · Preferências no seu navegador',
        'theme_to_light' => 'Claro',
        'theme_to_dark' => 'Escuro',
        'reset_to' => 'Redefinir para %s',
        'about_origin' => 'Port web de',
        'mode_random' => 'Senha aleatória',
        'mode_passphrase' => 'Frase de senha',
        'word_count_label' => 'Número de palavras',
        'separator_label' => 'Separador',
        'entropy_label' => 'Entropia estimada: ~%s bits',
        'lang_label' => 'Idioma',
    ],
];

// --- Détection de la langue ---
function detectLanguage(): string
{
    // Priorité : paramètre GET > Accept-Language > défaut (en)
    if (isset($_GET['lang']) && array_key_exists($_GET['lang'], TRANSLATIONS)) {
        return $_GET['lang'];
    }
    $accept = $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '';
    if ($accept !== '') {
        // Parse Accept-Language: fr-FR,fr;q=0.9,en;q=0.8
        $parts = explode(',', $accept);
        foreach ($parts as $part) {
            $lang = trim(explode(';', $part)[0]);
            $code = strtolower(substr($lang, 0, 2));
            if (array_key_exists($code, TRANSLATIONS)) {
                return $code;
            }
        }
    }
    return 'en';
}

// --- Génération du mot de passe ---
function generatePassword(int $length, string $special, bool $useLower, bool $useUpper, bool $useDigits): string
{
    $charset = '';
    if ($useLower) $charset .= LOWERCASE;
    if ($useUpper) $charset .= UPPERCASE;
    if ($useDigits) $charset .= DIGITS;
    $charset .= $special;

    if ($charset === '') {
        throw new InvalidArgumentException('Charset vide');
    }

    $hasSpecial = preg_match('/[^A-Za-z0-9]/', $special) === 1;
    $required = ($useLower && $useUpper && $useDigits && $hasSpecial) ? 4 : 3;

    $max = strlen($charset);
    while (true) {
        $password = '';
        for ($i = 0; $i < $length; $i++) {
            $password .= $charset[random_int(0, $max - 1)];
        }
        // Vérifier la diversité si la longueur le permet
        if ($length >= $required) {
            if ($useLower && !preg_match('/[a-z]/', $password)) continue;
            if ($useUpper && !preg_match('/[A-Z]/', $password)) continue;
            if ($useDigits && !preg_match('/[0-9]/', $password)) continue;
            if ($hasSpecial && !preg_match('/[^A-Za-z0-9]/', $password)) continue;
        }
        return $password;
    }
}

// --- Mode phrase de passe ---

function loadWordlist(string $lang): array
{
    $path = __DIR__ . '/words/' . $lang . '.txt';
    if (!is_readable($path)) {
        $path = __DIR__ . '/words/en.txt';
    }
    $words = [];
    foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '') {
            continue;
        }
        // Format diceware : "11111 mot" (index + mot) ou simplement "mot"
        if (preg_match('/^\d{5}\s+(.*)$/', $line, $m)) {
            $line = trim($m[1]);
        }
        $words[] = $line;
    }
    return $words;
}

// Retourne [passphrase, entropie_en_bits, taille_de_la_wordlist]
function generatePassphrase(int $wordCount, string $separator, string $lang): array
{
    $words = loadWordlist($lang);
    $max = count($words) - 1;
    $selected = [];
    for ($i = 0; $i < $wordCount; $i++) {
        $selected[] = $words[random_int(0, $max)];
    }
    $entropyBits = $wordCount * log(count($words), 2);
    return [implode($separator, $selected), $entropyBits, count($words)];
}

// --- Temps de piratage ---
function getCrackTime(int $length, bool $hasSpecial): string
{
    $column = $hasSpecial ? 4 : 3; // index dans le tableau (0-based, les 4 premières sont les colonnes bash 1-4)
    // En fait, dans le bash : time_column=5 si spécial, 4 sinon
    // Le tableau PHP a 5 entrées (index 0-4), correspondant aux colonnes bash 1-5
    // bash colonne 4 = index PHP 3, bash colonne 5 = index PHP 4
    $col = $hasSpecial ? 4 : 3;

    if ($length < 4) {
        return 'instant';
    }
    if ($length > 18) {
        $entry = TIME_TABLE[18][$col];
        return '> ' . $entry;
    }
    return TIME_TABLE[$length][$col];
}

function formatTime(string $entry, array $t): string
{
    $prefix = '';
    if (str_starts_with($entry, '> ')) {
        $prefix = '> ';
        $entry = substr($entry, 2);
    }
    if ($entry === 'Instantané') {
        return $prefix . $t['time_instant'];
    }
    // Format scientifique : "94Bd ans", "3Md ans", "2Tn ans", etc.
    if (preg_match('/^(\d+)(Md|Bn|Bd|Tn|k|M) ans$/', $entry, $m)) {
        $mantissa = $m[1];
        $suffix = $m[2];
        $exponents = ['k' => '³', 'M' => '⁶', 'Md' => '⁹', 'Bn' => '¹²', 'Bd' => '¹⁵', 'Tn' => '¹⁸'];
        $exp = $exponents[$suffix] ?? '';
        return $prefix . $mantissa . ' × 10' . $exp . ' ' . $t['time_years'];
    }
    // Format simple : "57 minutes", "2 heures", "1 an", etc.
    if (preg_match('/^(\d+) (.+)$/', $entry, $m)) {
        $number = $m[1];
        $unit = $m[2];
        $unitMap = [
            'minutes' => 'time_minutes', 'heures' => 'time_hours',
            'jours' => 'time_days', 'jour' => 'time_day',
            'mois' => 'time_months', 'semaines' => 'time_weeks',
            'semaine' => 'time_week', 'ans' => 'time_years', 'an' => 'time_year',
        ];
        if (isset($unitMap[$unit])) {
            return $prefix . $number . ' ' . $t[$unitMap[$unit]];
        }
    }
    return $prefix . $entry;
}

function getTimeCategory(string $entry): string
{
    $entry = preg_replace('/^> /', '', $entry);
    if ($entry === 'Instantané') return 'instant';
    if (preg_match('/^(\d+)(Md|Bn|Bd|Tn|k|M) ans$/', $entry, $m)) {
        $suffix = $m[2];
        $mantissa = (int)$m[1];
        if (in_array($suffix, ['Bn', 'Bd', 'Tn'])) return 'green';
        if ($suffix === 'Md' && $mantissa >= 5) return 'green';
        return 'orange';
    }
    if (preg_match('/^(\d+) (.+)$/', $entry, $m)) {
        $unit = $m[2];
        if ($unit === 'an') return 'red';
        if ($unit === 'ans') return 'orange';
        return 'red';
    }
    return 'red';
}

// --- Logique principale ---
$lang = detectLanguage();
$t = TRANSLATIONS[$lang];

$error = null;
$password = null;
$crackTime = null;
$category = null;
$entropyBits = null;

$mode = 'random';
$length = DEFAULT_LENGTH;
$special = DEFAULT_SPECIAL;
$useLower = true;
$useUpper = true;
$useDigits = true;
$wordCount = DEFAULT_WORD_COUNT;
$separator = DEFAULT_SEPARATOR;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $mode = ($_POST['mode'] ?? 'random') === 'passphrase' ? 'passphrase' : 'random';
    $length = filter_input(INPUT_POST, 'length', FILTER_VALIDATE_INT);
    $special = $_POST['special'] ?? DEFAULT_SPECIAL;
    $useLower = isset($_POST['lower']);
    $useUpper = isset($_POST['upper']);
    $useDigits = isset($_POST['digits']);
    $wordCount = min(20, max(1, (int)($_POST['word_count'] ?? DEFAULT_WORD_COUNT)));
    $separator = isset($_POST['separator']) ? (string)$_POST['separator'] : DEFAULT_SEPARATOR;

    if ($mode === 'passphrase') {
        [$password, $entropyBits] = generatePassphrase($wordCount, $separator, $lang);
        $category = $entropyBits >= 60 ? 'green' : ($entropyBits >= 40 ? 'orange' : 'red');
    } elseif ($length === false || $length < 1) {
        $error = $t['error_length'];
        $length = DEFAULT_LENGTH;
    } elseif (!$useLower && !$useUpper && !$useDigits && $special === '') {
        $error = $t['error_charset'];
    } else {
        try {
            $password = generatePassword($length, $special, $useLower, $useUpper, $useDigits);
            $hasSpecial = preg_match('/[^A-Za-z0-9]/', $special) === 1;
            $rawTime = getCrackTime($length, $hasSpecial);
            $crackTime = formatTime($rawTime, $t);
            $category = getTimeCategory($rawTime);
        } catch (InvalidArgumentException $e) {
            $error = $t['error_charset'];
        }
    }
}
?>
<!DOCTYPE html>
<html lang="<?= htmlspecialchars($lang) ?>" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($t['title']) ?></title>
    <link rel="stylesheet" href="style.css?v=7">
    <script>
        // Applique le thème sauvegardé avant le rendu pour éviter un flash.
        // Thème sombre par défaut.
        (function () {
            var theme = 'dark';
            try {
                theme = localStorage.getItem('pwgen:theme') || 'dark';
            } catch (e) {}
            document.documentElement.setAttribute('data-theme', theme);
        })();
    </script>
</head>
<body>
    <div class="container">
        <header>
            <h1><?= htmlspecialchars($t['title']) ?></h1>
            <p class="subtitle"><?= htmlspecialchars($t['subtitle']) ?></p>
            <p class="oss-badge"><a href="https://github.com/Jerome-Herbinet/simple-offline-php-password-generator">Open Source · GPL-3.0-or-later</a></p>
            <div class="header-controls">
                <div class="lang-switch">
                    <label for="lang"><?= htmlspecialchars($t['lang_label']) ?>:</label>
                    <select id="lang" onchange="location.href='?lang=' + this.value">
                        <?php foreach (TRANSLATIONS as $code => $_): ?>
                        <option value="<?= $code ?>" <?= $code === $lang ? 'selected' : '' ?>><?= strtoupper($code) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <button type="button" class="btn-theme" id="theme-toggle" onclick="toggleTheme()"
                    title="<?= htmlspecialchars($t['theme_to_light'] . ' / ' . $t['theme_to_dark']) ?>">
                    <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                    <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                    <span class="label-to-light"><?= htmlspecialchars($t['theme_to_light']) ?></span>
                    <span class="label-to-dark"><?= htmlspecialchars($t['theme_to_dark']) ?></span>
                </button>
            </div>
        </header>

        <form method="POST" class="config-form">
            <fieldset class="mode-switch">
                <label class="checkbox"><input type="radio" name="mode" value="random" <?= $mode !== 'passphrase' ? 'checked' : '' ?>> <?= htmlspecialchars($t['mode_random']) ?></label>
                <label class="checkbox"><input type="radio" name="mode" value="passphrase" <?= $mode === 'passphrase' ? 'checked' : '' ?>> <?= htmlspecialchars($t['mode_passphrase']) ?></label>
            </fieldset>

            <div class="mode-section" data-mode="random" <?= $mode === 'passphrase' ? 'hidden' : '' ?>>
                <div class="form-group">
                    <label for="length"><?= htmlspecialchars($t['length_label']) ?></label>
                    <div class="input-with-reset">
                        <input type="number" id="length" name="length" value="<?= htmlspecialchars((string)$length) ?>" min="1" max="128" required>
                        <button type="button" class="btn-reset" data-target="length" data-default="<?= DEFAULT_LENGTH ?>" hidden><?= htmlspecialchars(sprintf($t['reset_to'], (string) DEFAULT_LENGTH)) ?></button>
                    </div>
                    <small><?= htmlspecialchars($t['length_help']) ?></small>
                </div>

                <div class="form-group">
                    <label for="special"><?= htmlspecialchars($t['special_label']) ?></label>
                    <div class="input-with-reset">
                        <input type="text" id="special" name="special" value="<?= htmlspecialchars($special) ?>">
                        <button type="button" class="btn-reset" data-target="special" data-default="<?= htmlspecialchars(DEFAULT_SPECIAL) ?>" hidden><?= htmlspecialchars(sprintf($t['reset_to'], DEFAULT_SPECIAL)) ?></button>
                    </div>
                    <small><?= htmlspecialchars($t['special_help']) ?></small>
                </div>

                <fieldset class="charset-fieldset">
                    <legend></legend>
                    <label class="checkbox"><input type="checkbox" name="lower" <?= $useLower ? 'checked' : '' ?>> <?= htmlspecialchars($t['include_lower']) ?></label>
                    <label class="checkbox"><input type="checkbox" name="upper" <?= $useUpper ? 'checked' : '' ?>> <?= htmlspecialchars($t['include_upper']) ?></label>
                    <label class="checkbox"><input type="checkbox" name="digits" <?= $useDigits ? 'checked' : '' ?>> <?= htmlspecialchars($t['include_digits']) ?></label>
                </fieldset>
            </div>

            <div class="mode-section" data-mode="passphrase" <?= $mode !== 'passphrase' ? 'hidden' : '' ?>>
                <div class="form-group">
                    <label for="word_count"><?= htmlspecialchars($t['word_count_label']) ?></label>
                    <div class="input-with-reset">
                        <input type="number" id="word_count" name="word_count" value="<?= htmlspecialchars((string)$wordCount) ?>" min="1" max="20" required>
                        <button type="button" class="btn-reset" data-target="word_count" data-default="<?= DEFAULT_WORD_COUNT ?>" hidden><?= htmlspecialchars(sprintf($t['reset_to'], (string) DEFAULT_WORD_COUNT)) ?></button>
                    </div>
                </div>

                <div class="form-group">
                    <label for="separator"><?= htmlspecialchars($t['separator_label']) ?></label>
                    <div class="input-with-reset">
                        <input type="text" id="separator" name="separator" value="<?= htmlspecialchars($separator) ?>">
                        <button type="button" class="btn-reset" data-target="separator" data-default="<?= htmlspecialchars(DEFAULT_SEPARATOR) ?>" hidden><?= htmlspecialchars(sprintf($t['reset_to'], DEFAULT_SEPARATOR)) ?></button>
                    </div>
                </div>
            </div>

            <?php if ($error): ?>
            <div class="error"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>

            <button type="submit" class="btn-primary"><?= htmlspecialchars($t['generate']) ?></button>
        </form>

        <?php if ($password !== null): ?>
        <section class="result">
            <h2><?= htmlspecialchars($t['generated']) ?></h2>
            <div class="password-display">
                <code id="password"><?= htmlspecialchars($password) ?></code>
                <button type="button" class="btn-copy" onclick="copyPassword()"
                    data-copy-label="<?= htmlspecialchars($t['copy']) ?>"
                    data-copied-label="<?= htmlspecialchars($t['copied']) ?>"
                    data-manual-hint="<?= htmlspecialchars($t['copy_manual']) ?>"><?= htmlspecialchars($t['copy']) ?></button>
            </div>
            <p class="copy-hint" id="copy-hint"></p>

            <div class="strength">
                <?php if ($mode === 'passphrase'): ?>
                <p class="strength-label <?= $category ?>">
                    <?= htmlspecialchars(sprintf($t['entropy_label'], (string) round($entropyBits))) ?>
                </p>
                <?php else: ?>
                <p class="strength-label <?= $category ?>">
                    <?= htmlspecialchars(sprintf($t['strength_label'], $crackTime)) ?>
                </p>
                <p class="strength-source"><?= htmlspecialchars($t['strength_source']) ?></p>
                <div class="scale">
                    <span class="scale-item instant <?= $category === 'instant' ? 'active' : '' ?>">▶ <?= htmlspecialchars($t['scale_instant']) ?></span>
                    <span class="scale-item red <?= $category === 'red' ? 'active' : '' ?>">▶ <?= htmlspecialchars($t['scale_red']) ?></span>
                    <span class="scale-item orange <?= $category === 'orange' ? 'active' : '' ?>">▶ <?= htmlspecialchars($t['scale_orange']) ?></span>
                    <span class="scale-item green <?= $category === 'green' ? 'active' : '' ?>">▶ <?= htmlspecialchars($t['scale_green']) ?></span>
                </div>
                <?php endif; ?>
            </div>
        </section>
        <?php endif; ?>

        <footer>
            <p><?= htmlspecialchars($t['footer']) ?></p>
            <p class="about">
                <a href="https://github.com/Jerome-Herbinet/simple-offline-php-password-generator">GitHub</a>
                · v1.1.0
                · <?= htmlspecialchars($t['about_origin']) ?>
                <a href="https://github.com/Jerome-Herbinet/simple-linux-offline-password-generator">simple-linux-offline-password-generator</a>
                · GPL-3.0-or-later
            </p>
        </footer>
    </div>

    <script src="script.js?v=4"></script>
</body>
</html>
