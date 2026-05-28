import FocusedModal from './FocusedModal';

function BouquetCardModal({ onClose }) {
  return (
    <FocusedModal onClose={onClose} title="A Bouquet for You">
      <article className="modal-card modal-card--bouquet">
        <p className="modal-card__eyebrow">For you</p>
        <h2 className="modal-card__title">A Bouquet for You</h2>
        <div className="bouquet-preview" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <p className="modal-card__body">
          مااا قدرت احيب وردات ف قلت بعملك وردااات لانك بتستاهلي بكل الاوقاتتتت        </p>
      </article>
    </FocusedModal>
  );
}

export default BouquetCardModal;
