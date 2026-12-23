import { useEffect, useState } from 'react';
import {
  closeIfEnded,
  forgetPassword,
  getSavedPassword,
  openVault,
  savePassword
} from '../lib/vault.js';

export default function LockScreen({ onOpen }) {
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  async function unlock(text) {
    setIsBusy(true);
    setMessage('Opening...');
    try {
      const show = await openVault(text);
      savePassword(text);
      onOpen(show);
    } catch (error) {
      if (error.message === 'password') forgetPassword();
      setIsBusy(false);
      setMessage(
        {
          password: 'That password did not work. Please check it.',
          browser: 'Please open this link in Chrome.',
          ended: ''
        }[error.message] ?? 'No internet. Please try again.'
      );
    }
  }

  useEffect(() => {
    const saved = window.location.hash.slice(1) || getSavedPassword();
    if (saved) unlock(saved);
    else closeIfEnded().catch(() => {});
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    if (password.trim()) unlock(password);
  }

  return (
    <main className="screen green">
      <form className="center" onSubmit={handleSubmit}>
        <h1 className="lock-title">A little gift is inside</h1>
        <label htmlFor="password">Type or paste the password to open it</label>
        <input
          id="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck="false"
        />
        <button className="wide" type="submit" disabled={isBusy}>
          Open the gift
        </button>
        <p className="lock-message" role="status">
          {message}
        </p>
      </form>
    </main>
  );
}
