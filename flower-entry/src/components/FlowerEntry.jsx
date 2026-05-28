function FlowerEntry({ peonyAsset, onContinue, exiting = false }) {
  return (
    <div className={`entry ${exiting ? 'anim-exit' : ''}`} id="flower-entry">
      {/* Flower Visual */}
      <div className={`flower ${!exiting ? 'anim-flower-in' : ''}`}>
        <img
          className="flower__image"
          src={peonyAsset}
          alt="A delicate watercolor pink peony"
          draggable="false"
        />
        <span className="flower__label">Peony</span>
      </div>

      {/* Title & Subtitle */}
      <span className={`entry__pretitle ${!exiting ? 'anim-text-in anim-text-in--delay-1' : ''}`}>
        A moment for you
      </span>
      <h1 className={`entry__title ${!exiting ? 'anim-text-in anim-text-in--delay-2' : ''}`}>
        Before you open this…
      </h1>
      <p className={`entry__subtitle ${!exiting ? 'anim-text-in anim-text-in--delay-3' : ''}`}>
        Can you recognize this flower?
      </p>

      {/* Continue Button */}
      <button
        className={`entry__button ${!exiting ? 'anim-btn-in' : ''}`}
        onClick={onContinue}
        id="continue-button"
        type="button"
      >
        <span className="entry__button-text">Yes, I know it</span>
        <span className="entry__button-arrow">→</span>
      </button>
    </div>
  );
}

export default FlowerEntry;
