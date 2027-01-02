# Simple PHP offline password & passphrase generator

Offline password and passphrase generator for the web, written in PHP.
Simple, fast, and based on the KISS principle.

A web port of [simple-linux-offline-password-generator](https://github.com/Jerome-Herbinet/simple-linux-offline-password-generator),
with a modern, friendly UI instead of the terminal.

## Features

- Configurable password length (16 characters by default)
- Lowercase, uppercase, digits, and configurable special characters
- Toggleable character classes (checkboxes)
- Conditional reset to the default length and special characters, with the
  target value shown in the button label (as in the bash version)
- One-click copy to clipboard
- Dark theme by default, with a light/dark toggle (saved in local storage)
- Your length, special-character and character-class preferences persist across
  tabs and browser restarts via local storage (no cookie). Generated passwords
  are never stored.
- Sober, colorful status messages
- Generate another password anytime by clicking Generate again — settings are reused
- Passphrase mode: generate memorable word-based passphrases from wordlists
  built into the project (fully offline), one per interface language
- Multilingual interface (en, fr, it, de, es, pt) with automatic browser detection
- Diversity guarantee for enabled character classes
- Estimated crack time based on the Hive Systems table, with matching colors and a severity scale
- Cryptographically secure randomness (`random_int`)
- Passwords are generated server-side and never stored (no database, no logs of generated passwords)

## Screenshots

| Screenshot 1 | Screenshot 2 |
| --- | --- |
| <img width="605" height="651" alt="2026-12-28_22-25" src="https://github.com/user-attachments/assets/043b5eb0-bb2e-48c2-be82-976bc2d4682c" /> | <img width="605" height="895" alt="2026-12-29_12-01" src="https://github.com/user-attachments/assets/e9e422f9-54f4-4f79-9c97-61a948bdf5ef" /> |

## Usage

```bash
php -S localhost:8000
```

Then open <http://localhost:8000> in your browser.

Or deploy on any PHP-enabled web server (PHP 8.0+).

## Languages

The interface auto-detects the browser language (`Accept-Language` header).
Supported languages:

- English (`en`)
- French (`fr`)
- Italian (`it`)
- German (`de`)
- Spanish (`es`)
- Portuguese (`pt`)

You can also force a language with a query parameter:

```
http://localhost:8000/?lang=fr
```

## Robustness estimate

The diversity guarantee includes lowercase, uppercase, digits, and symbols when enabled, provided the length is long enough; otherwise, it is skipped.

The crack-time indicator uses the Hive Systems table (12× RTX 5090, bcrypt cost 10). Large values use scientific notation, for example `94 × 10¹⁵ years`. Lengths above 18 use the row-18 estimate prefixed by `>`.

Colors match the table:

- Purple: instantaneous
- Red: less than 2 years
- Orange: 2 years to less than 5 billion years
- Green: 5 billion years or more

## Copying the password

The password can be copied to the clipboard with one click using the browser's
Clipboard API, with a fallback to `document.execCommand('copy')` for older browsers.

## Prerequisites

- PHP 8.0 or later
- A web server (or `php -S` for local development)

## Passphrase mode

The passphrase mode generates a sequence of words joined by a configurable
separator (default `-`), drawn at random with a CSPRNG from wordlists built
into the project — no network access. The wordlist follows the interface
language. The strength indicator shows the estimated entropy in bits.

Wordlist sources and licenses (from the
[ulif/diceware](https://github.com/ulif/diceware) project):

- **en**: EFF Large Wordlist — CC-BY-3.0 (Electronic Frontier Foundation)
- **fr**: CC0-1.0 (Tango)
- **de**: CC-BY-3.0 (Uli Fouquet)
- **es**: CC-BY-4.0 (victordargallo)
- **it**: CC-BY-4.0 (victordargallo)
- **pt**: pt-br list — CC-BY-3.0 (drebs)

CC-BY wordlists require attribution, provided here. CC0 is public domain.

## About

- **Version**: 1.1.0
- **Origin**: web port of [simple-linux-offline-password-generator](https://github.com/Jerome-Herbinet/simple-linux-offline-password-generator) (Bash, GNU/Linux)
- **License**: [GPL-3.0-or-later](LICENSE) — GNU General Public License v3.0 or later
- **Development**: with assistance from **Mistral Code**.
