// simple-php-password-generator — Copie presse-papiers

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
