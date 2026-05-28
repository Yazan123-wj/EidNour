function CardItem({ card, onClick }) {
  return (
    <button className={`gift-card gift-card--${card.variant}`} onClick={onClick} type="button">
      <span className="gift-card__shine" />
      <span className="gift-card__visual" aria-hidden="true">
        <span className="gift-card__art" />
      </span>
      <span className="gift-card__label">{card.label}</span>
      <span className="gift-card__title">{card.title}</span>
      <span className="gift-card__subtitle">{card.subtitle}</span>
    </button>
  );
}

export default CardItem;
