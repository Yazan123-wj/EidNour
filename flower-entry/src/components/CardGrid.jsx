import CardItem from './CardItem';

const CARDS = [
  {
    id: 'eid',
    title: 'Eid Mubarak',
    subtitle: 'A special card for you',
    label: 'Letter',
    variant: 'eid',
  },
  {
    id: 'bouquet',
    title: 'A Bouquet for You',
    subtitle: 'Flowers made for you',
    label: 'Bouquet',
    variant: 'bouquet',
  },
  {
    id: 'album',
    title: 'The Moments I Love',
    subtitle: 'A small album of you',
    label: 'Album',
    variant: 'album',
  },
];

function CardGrid({ onSelectCard }) {
  return (
    <div className="gift-cards">
      {CARDS.map((card) => (
        <CardItem
          key={card.id}
          card={card}
          onClick={() => onSelectCard(card.id)}
        />
      ))}
    </div>
  );
}

export default CardGrid;
