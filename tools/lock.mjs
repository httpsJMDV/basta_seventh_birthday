// Locks the letter, photos and videos into public/data/ for the published copy.
// "npm run build" runs this first, then builds the site into docs/.
import { randomInt, webcrypto } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const OUT = ROOT + 'public/';
const PASSWORD_FILE = ROOT + 'PASSWORD.txt';
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789'; // no look-alikes such as 0/o or 1/l
const ITERATIONS = 600000;
const CLOSES_AT = Date.parse('2026-12-26T00:00:00+08:00'); // midnight in the Philippines

function getPassword() {
  if (!existsSync(PASSWORD_FILE)) {
    const group = () =>
      Array.from({ length: 4 }, () => LETTERS[randomInt(LETTERS.length)]).join('');
    writeFileSync(PASSWORD_FILE, [group(), group(), group()].join('-') + '\n');
  }
  const password = readFileSync(PASSWORD_FILE, 'utf8')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  if (password.length < 12) throw new Error('PASSWORD.txt needs at least 12 letters or numbers.');
  return password;
}

async function createKey(password, salt) {
  const base = await webcrypto.subtle.importKey('raw', Buffer.from(password), 'PBKDF2', false, [
    'deriveKey'
  ]);
  const settings = { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' };
  return webcrypto.subtle.deriveKey(settings, base, { name: 'AES-GCM', length: 256 }, false, [
    'encrypt'
  ]);
}

const salt = webcrypto.getRandomValues(new Uint8Array(16));
const key = await createKey(getPassword(), salt);

async function writeLocked(name, data) {
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const locked = await webcrypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
  writeFileSync(OUT + name, Buffer.concat([iv, Buffer.from(locked)]));
}

async function lockFile(source, name) {
  await writeLocked(name, readFileSync(ROOT + source));
  return name;
}

rmSync(OUT + 'data', { recursive: true, force: true });
mkdirSync(OUT + 'data', { recursive: true });

const { default: content } = await import('../private/content.js');

async function lockSlide(slide, index) {
  const kind = slide.video ? 'video' : 'photo';
  return { ...slide, [kind]: await lockFile(slide[kind], `data/${kind}-${index + 1}.bin`) };
}

content.song = await lockFile(content.song, 'data/song.bin');
content.mosaic = await lockFile(content.mosaic, 'data/mosaic.bin');
content.voice = await Promise.all(
  content.voice.map((path, i) => lockFile(path, `data/voice-${i + 1}.bin`))
);
content.slides = await Promise.all(content.slides.map(lockSlide));
await writeLocked('data/content.bin', Buffer.from(JSON.stringify(content)));

const settings = {
  salt: Buffer.from(salt).toString('base64'),
  iterations: ITERATIONS,
  closesAt: CLOSES_AT
};
writeFileSync(OUT + 'data/lock.json', JSON.stringify(settings));
writeFileSync(OUT + 'closes-at.txt', String(CLOSES_AT / 1000));
console.log(`Locked ${content.slides.length} photos and videos.`);
