# Simple offline password & passphrase generator

Offline password and passphrase generator, 100% client-side (JavaScript).
Static, offline-capable, and based on the KISS principle.

Web port of [simple-offline-linux-password-generator](https://github.com/Jerome-Herbinet/simple-offline-linux-password-generator),
the Bash offline password generator for GNU/Linux, with a modern, friendly UI
instead of the terminal.

## Features

- Configurable password length (16 characters by default)
- Lowercase, uppercase, digits, and configurable special characters
- Toggleable character classes (checkboxes)
- Conditional reset to the default values, with the target value shown in the
  button label (as in the bash version)
- Passphrase mode: generate memorable word-based passphrases from wordlists
  embedded in the app, one per interface language
- One-click copy to clipboard
- Dark theme by default, with a light/dark toggle (saved in local storage)
- Your preferences (mode, length, special characters, character classes, word
  count, separator) and theme persist across tabs and browser restarts via
  local storage (no cookie). Generated passwords are never stored.
- Multilingual interface (en, fr, it, de, es, pt) with automatic browser
  language detection
- Diversity guarantee for enabled character classes
- Estimated crack time based on the Hive Systems table (random password mode),
  or estimated entropy in bits (passphrase mode)
- Cryptographically secure randomness (`crypto.getRandomValues()`)
- **100% client-side**: passwords are generated locally in your browser and
  never transit through a server. The app works served online **and** opened
  locally as a file, with no network connection at all.

## Screenshots

| Password generator | Generated password |
| --- | --- |
| <img width="652" height="775" alt="FireShot Capture 011 - Générateur de mot de passe et phrase de passe hors ligne - " src="https://github.com/user-attachments/assets/05cdfc50-16a8-4611-bfaa-fb9d89323af0" /> | <img width="652" height="990" alt="FireShot Capture 012 - Générateur de mot de passe et phrase de passe hors ligne - " src="https://github.com/user-attachments/assets/b76eb6c4-86e4-4b62-908e-80566847f800" /> |

| Passphrase generator | Generated passphrase |
| --- | --- |
| <img width="652" height="681" alt="FireShot Capture 013 - Générateur de mot de passe et phrase de passe hors ligne - " src="https://github.com/user-attachments/assets/5cad77a6-a508-442a-96ec-21d6330269a2" /> | <img width="652" height="870" alt="FireShot Capture 014 - Générateur de mot de passe et phrase de passe hors ligne - " src="https://github.com/user-attachments/assets/347c6328-c835-4cbf-990d-d54928236705" /> |

## Usage

### Served online

Serve the static files (`index.html`, `app.js`, `words.js`, `style.css`) with
any web server — no PHP required. For local development:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

### Offline, as a local file

Download the files and open `index.html` directly in your browser
(`file://`). The wordlists are embedded in `words.js`, so no server and no
network connection are needed at all — the generation is 100% local.

## Languages

The interface auto-detects the browser language (`navigator.language`).
Supported languages:

- English (`en`)
- French (`fr`)
- Italian (`it`)
- German (`de`)
- Spanish (`es`)
- Portuguese (`pt`)

You can also force a language with a query parameter:

```
index.html?lang=fr
```

Or use the language selector in the header (applied immediately, without
reloading the page).

## Robustness estimate

The diversity guarantee includes lowercase, uppercase, digits, and symbols when
enabled, provided the length is long enough; otherwise, it is skipped.

In **random password mode**, the crack-time indicator uses the Hive Systems
table (12× RTX 5090, bcrypt cost 10). Large values use scientific notation,
for example `94 × 10¹⁵ years`. Lengths above 18 use the row-18 estimate
prefixed by `>`.

In **passphrase mode**, the indicator shows the estimated entropy in bits
(word count × log2(wordlist size)).

Colors match the tables:

- Purple: instantaneous
- Red: less than 2 years (or low entropy)
- Orange: 2 years to less than 5 billion years (or medium entropy)
- Green: 5 billion years or more (or high entropy)

## Copying the password

The password can be copied to the clipboard with one click using the browser's
Clipboard API, with a fallback to `document.execCommand('copy')` for older
browsers.

## Passphrase mode

The passphrase mode generates a sequence of words joined by a configurable
separator (default `-`), drawn at random with a CSPRNG from wordlists embedded
in `words.js` — no network access, including when opened as a local file. The
wordlist follows the interface language (fallback: English). The strength
indicator shows the estimated entropy in bits.

Wordlist sources and licenses (from the
[ulif/diceware](https://github.com/ulif/diceware) project):

- **en**: EFF Large Wordlist — CC-BY-3.0 (Electronic Frontier Foundation)
- **fr**: CC0-1.0 (Tango)
- **de**: CC-BY-3.0 (Uli Fouquet)
- **es**: CC-BY-4.0 (victordargallo)
- **it**: CC-BY-4.0 (victordargallo)
- **pt**: pt-br list — CC-BY-3.0 (drebs)

CC-BY wordlists require attribution, provided here. CC0 is public domain.
The regeneration procedure is documented in the header of `words.js`.

## Prerequisites

- A modern web browser (Web Crypto API)
- No PHP, no server-side code — static files only

## Development

This project was developed with assistance from **Mistral Code**.

## About

- **Version**: 2.0.0
- **Origin**: web port of [simple-offline-linux-password-generator](https://github.com/Jerome-Herbinet/simple-offline-linux-password-generator) (Bash, GNU/Linux)
- **License**: [GPL-3.0-or-later](LICENSE) — GNU General Public License v3.0 or later
- **Development**: with assistance from **Mistral Code**.
