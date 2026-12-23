// Icons are drawn with rounded corners on a 24 x 24 grid.
const ICONS = {
  back: 'M18 6.5v11L9.5 12zM6 6.5v11',
  next: 'M6 6.5v11l8.5-5.5zM18 6.5v11',
  play: 'M8.5 6v12l9.5-6z',
  pause: 'M8.5 6.5v11M15.5 6.5v11'
};

function PlayerButton({ label, icon, isMain = false, onClick }) {
  return (
    <button
      type="button"
      className={isMain ? 'player-button player-main' : 'player-button'}
      aria-label={label}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[icon]} strokeWidth={icon === 'pause' ? 4 : 2.5} />
      </svg>
    </button>
  );
}

/** The floating bar under the show: progress, back, play or pause, next. */
export default function PlayerBar({ progress, isPaused, onBack, onToggle, onNext }) {
  return (
    <div className="player">
      <div className="player-track">
        <div style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="player-buttons">
        <PlayerButton label="Back" icon="back" onClick={onBack} />
        <PlayerButton
          label={isPaused ? 'Play' : 'Pause'}
          icon={isPaused ? 'play' : 'pause'}
          isMain
          onClick={onToggle}
        />
        <PlayerButton label="Next" icon="next" onClick={onNext} />
      </div>
    </div>
  );
}
