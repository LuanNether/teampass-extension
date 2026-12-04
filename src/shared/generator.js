// Gerador de senhas criptograficamente seguro (sem viés de módulo).
// Puro: usa apenas Web Crypto, disponível no navegador e no Node.

export const CHARSETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%&*()-_=+[]{};:,.?/',
};
const AMBIGUOUS = /[Il1O0o|`'"]/g;

export const DEFAULT_OPTIONS = Object.freeze({
  length: 20,
  lower: true,
  upper: true,
  digits: true,
  symbols: true,
  avoidAmbiguous: true,
});

function randomIndex(max) {
  // Rejeição: descarta valores que causariam viés.
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  for (;;) {
    globalThis.crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % max;
  }
}

export function generatePassword(options = {}) {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const length = Math.min(128, Math.max(4, Math.round(Number(opts.length) || DEFAULT_OPTIONS.length)));
  const sets = Object.keys(CHARSETS)
    .filter((key) => opts[key])
    .map((key) => (opts.avoidAmbiguous ? CHARSETS[key].replace(AMBIGUOUS, '') : CHARSETS[key]));
  if (!sets.length) throw new Error('Selecione pelo menos um tipo de caractere.');

  const all = sets.join('');
  // Garante pelo menos um caractere de cada tipo escolhido.
  const chars = sets.map((set) => set[randomIndex(set.length)]);
  while (chars.length < length) chars.push(all[randomIndex(all.length)]);
  // Fisher–Yates para não deixar os obrigatórios no início.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, length).join('');
}

// Entropia estimada em bits (para o medidor de força).
export function estimateBits(password) {
  if (!password) return 0;
  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/\d/.test(password)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(password)) pool += 33;
  const unique = new Set(password).size;
  const effectiveLength = Math.min(password.length, unique * 2);
  return Math.round(effectiveLength * Math.log2(pool || 1));
}

export function strengthLabel(bits) {
  if (bits < 40) return { level: 0, text: 'Fraca' };
  if (bits < 60) return { level: 1, text: 'Razoável' };
  if (bits < 80) return { level: 2, text: 'Boa' };
  return { level: 3, text: 'Forte' };
}
