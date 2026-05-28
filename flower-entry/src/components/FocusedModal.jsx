function FocusedModal({ children, onClose, title, variant = 'modal' }) {
  return (
    <div className={`focused-modal focused-modal--${variant}`} role="dialog" aria-modal="true" aria-label={title}>
      <button className="focused-modal__backdrop" onClick={onClose} type="button" aria-label="Close card" />
      <div className="focused-modal__panel">
        <button className="focused-modal__close" onClick={onClose} type="button" aria-label="Close">
          <span aria-hidden="true">×</span>
        </button>
        {children}
      </div>
    </div>
  );
}

export default FocusedModal;
