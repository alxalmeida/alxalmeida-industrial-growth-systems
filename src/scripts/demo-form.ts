/**
 * Client-side validatie voor het demoformulier.
 * Bewust: GEEN netwerkaanvragen (geen fetch/XHR/beacon) en GEEN opslag
 * (geen localStorage/sessionStorage/cookies). Alles blijft in de browser.
 */

export interface Messages {
  company: string;
  contact: string;
  emailEmpty: string;
  emailInvalid: string;
  phoneInvalid: string;
  summary: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

/** Belgisch nummer: +32 / 0032 / 0 gevolgd door 8 of 9 cijfers (spaties, punten, streepjes toegelaten). */
export function isValidBelgianPhone(value: string): boolean {
  const cleaned = value.trim().replace(/[\s.\-/()]/g, '');
  const m = cleaned.match(/^(?:\+32|0032|0)(\d+)$/);
  return !!m && /^[1-9]\d{7,8}$/.test(m[1]);
}

export function initDemoForm(form: HTMLFormElement, messages: Messages): void {
  const success = document.getElementById('demo-success') as HTMLElement | null;
  const summary = document.getElementById('demo-summary') as HTMLElement | null;
  const again = document.getElementById('demo-again') as HTMLButtonElement | null;

  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;

  const setError = (name: string, message: string): boolean => {
    const input = field(name);
    const out = document.getElementById(`err-${name}`);
    if (!input || !out) return !message;
    out.textContent = message;
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    return !message;
  };

  const rules: Record<string, () => string> = {
    company: () => (field('company').value.trim() ? '' : messages.company),
    contact: () => (field('contact').value.trim() ? '' : messages.contact),
    email: () => {
      const v = field('email').value.trim();
      if (!v) return messages.emailEmpty;
      return isValidEmail(v) ? '' : messages.emailInvalid;
    },
    phone: () => {
      const v = field('phone').value.trim();
      return !v || isValidBelgianPhone(v) ? '' : messages.phoneInvalid;
    },
  };

  const validateAll = (): string[] =>
    Object.keys(rules).filter((name) => !setError(name, rules[name]()));

  // Live hervalidatie zodra een veld al een fout toont.
  Object.keys(rules).forEach((name) => {
    field(name).addEventListener('input', () => {
      if (field(name).getAttribute('aria-invalid') === 'true') setError(name, rules[name]());
    });
    field(name).addEventListener('blur', () => {
      if (field(name).value.trim() !== '' || field(name).getAttribute('aria-invalid') === 'true') setError(name, rules[name]());
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // nooit iets verzenden
    const invalid = validateAll();
    if (summary) summary.textContent = invalid.length ? messages.summary : '';
    if (invalid.length) {
      field(invalid[0]).focus();
      return;
    }
    form.hidden = true;
    if (success) {
      success.hidden = false;
      success.focus();
    }
  });

  again?.addEventListener('click', () => {
    form.reset();
    Object.keys(rules).forEach((name) => setError(name, ''));
    if (summary) summary.textContent = '';
    if (success) success.hidden = true;
    form.hidden = false;
    field('company').focus();
  });
}
