// Opens the locked photos, videos and letter made by tools/lock.mjs.
// Everything is unlocked on the phone itself, with AES-256-GCM.
const STORAGE_KEY = 'birthday-show-password';
const IV_LENGTH = 12;
const FILE_TYPES = {
  mosaic: 'image/jpeg',
  photo: 'image/jpeg',
  video: 'video/mp4',
  song: 'audio/mpeg',
  voice: 'audio/mpeg'
};

function download(path, type = 'arraybuffer') {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('GET', path);
    request.responseType = type;
    request.onload = () =>
      request.status === 200 ? resolve(request.response) : reject(new Error('network'));
    request.onerror = () => reject(new Error('network'));
    request.send();
  });
}

const toBytes = (text) => Uint8Array.from(text, (letter) => letter.charCodeAt(0));

async function createKey(password, settings) {
  const { subtle } = window.crypto;
  const base = await subtle.importKey('raw', toBytes(password), { name: 'PBKDF2' }, false, [
    'deriveKey'
  ]);
  return subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: toBytes(atob(settings.salt)),
      iterations: settings.iterations,
      hash: { name: 'SHA-256' }
    },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );
}

function decrypt(key, buffer) {
  const bytes = new Uint8Array(buffer);
  const options = { name: 'AES-GCM', iv: bytes.subarray(0, IV_LENGTH) };
  return window.crypto.subtle.decrypt(options, key, bytes.subarray(IV_LENGTH));
}

/** After closing time, goes to the goodbye page. Resolves with the lock settings. */
export async function closeIfEnded() {
  const settings = JSON.parse(await download('data/lock.json', 'text'));
  const check = () => {
    if (Date.now() < settings.closesAt) return false;
    forgetPassword();
    window.location.replace('closed.html');
    return true;
  };
  if (check()) throw new Error('ended');
  setInterval(check, 30000); // also closes a page that was left open
  return settings;
}

export async function openVault(text) {
  if (!window.crypto || !window.crypto.subtle) throw new Error('browser');

  const settings = await closeIfEnded();
  const password = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  const locked = await download('data/content.bin');
  const key = await createKey(password, settings);
  const opened = await decrypt(key, locked).catch(() => {
    throw new Error('password');
  });

  const ready = {};
  function loadMedia(path) {
    if (!ready[path]) {
      const type = FILE_TYPES[path.match(/mosaic|photo|video|song|voice/)[0]];
      ready[path] = download(path)
        .then((data) => decrypt(key, data))
        .then((data) => URL.createObjectURL(new Blob([data], { type })));
      ready[path].catch(() => delete ready[path]); // allow another try
    }
    return ready[path];
  }

  return { content: JSON.parse(new TextDecoder().decode(opened)), loadMedia };
}

/**
 * The key that lets everyone straight in. It is added only when the site is
 * published, never to the project, so the stored files stay scrambled and the
 * key disappears from the web when the show closes. Empty if it was not added.
 */
export async function getOpenKey() {
  try {
    return JSON.parse(await download('data/open.json', 'text')).key;
  } catch {
    return '';
  }
}

export function getSavedPassword() {
  try {
    return localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function savePassword(password) {
  try {
    localStorage.setItem(STORAGE_KEY, password);
    // Saved on this phone, so take it out of the address bar.
    window.history.replaceState(null, '', window.location.pathname);
  } catch {
    // Without storage, the link or password is simply needed again.
  }
}

export function forgetPassword() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing was saved.
  }
}
