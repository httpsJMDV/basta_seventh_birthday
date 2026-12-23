import party from '../assets/kitten-party.webp';
import santa from '../assets/kitten-santa.webp';
import santaTalking from '../assets/kitten-santa-open.webp';

/** Our own calico kitten, made in 3D. The hat is "party" or "santa". */
export default function Kitten({ size, hat = 'santa', isTalking = false }) {
  return (
    <div className={`kitten kitten-${size}`} role="img" aria-label="A smiling kitten">
      <img src={hat === 'santa' ? santa : party} alt="" />
      {hat === 'santa' && (
        <img className={isTalking ? 'mouth' : 'mouth-closed'} src={santaTalking} alt="" />
      )}
    </div>
  );
}
