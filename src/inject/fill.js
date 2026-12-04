// Função injetada na página (scripting.executeScript com `func`).
// Precisa ser autocontida: não pode referenciar nada fora do próprio corpo.
export function fillCredentials(username, password) {
  const visible = (el) => {
    if (!el || el.disabled || el.readOnly) return false;
    const style = getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none') return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };
  const setValue = (el, value) => {
    el.focus();
    const proto = Object.getPrototypeOf(el);
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(el, value);
    else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const userSelector =
    'input[autocomplete="username"], input[type="email"], input[type="text"], input[type="tel"], input:not([type])';

  const passwords = [...document.querySelectorAll('input[type="password"]')].filter(visible);
  const pass = passwords[0] || null;
  const scope = pass?.form || document;
  const candidates = [...scope.querySelectorAll(userSelector)].filter(visible);

  let user = null;
  if (pass) {
    // Campo de usuário mais próximo antes do campo de senha.
    for (const el of candidates) {
      if (el.compareDocumentPosition(pass) & Node.DOCUMENT_POSITION_FOLLOWING) user = el;
    }
  } else {
    user = candidates.find((el) => /user|login|email|usuario/i.test(`${el.name} ${el.id} ${el.autocomplete}`)) || candidates[0] || null;
  }

  if (user && username) setValue(user, username);
  if (pass && password) setValue(pass, password);
  return { user: Boolean(user && username), password: Boolean(pass && password) };
}
