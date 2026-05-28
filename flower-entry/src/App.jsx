import { useCallback, useEffect, useState } from 'react';
import AlbumCardModal from './components/AlbumCardModal';
import BouquetCardModal from './components/BouquetCardModal';
import CardGrid from './components/CardGrid';
import DateGate from './components/DateGate';
import EidCardModal from './components/EidCardModal';
import FloralBorderLayout from './components/FloralBorderLayout';
import FlowerCollage from './components/FlowerCollage';
import './index.css';

const CARD_MODALS = {
  eid: EidCardModal,
  bouquet: BouquetCardModal,
  album: AlbumCardModal,
};

function App() {
  const [scene, setScene] = useState('introFlowers');
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    if (scene !== 'introFlowers') {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setScene('revealPrompt');
    }, 3600);

    return () => window.clearTimeout(timer);
  }, [scene]);

  const handleFlowersTap = useCallback(() => {
    if (scene === 'introFlowers' || scene === 'revealPrompt') {
      setScene('dateCheck');
    }
  }, [scene]);

  const handleDateSuccess = useCallback(() => {
    setScene('openingReveal');

    window.setTimeout(() => {
      setScene('cardsVisible');
    }, 1500);
  }, []);

  const ActiveModal = activeCard ? CARD_MODALS[activeCard] : null;
  const flowerMode = scene === 'openingReveal' || scene === 'cardsVisible' ? 'parted' : 'collage';

  return (
    <main className={`scene scene--${scene}`}>
      <div className="scene__bg" />

      <FlowerCollage
        mode={flowerMode}
        showRevealPrompt={scene === 'revealPrompt'}
        isDimmed={scene === 'dateCheck'}
        onTap={handleFlowersTap}
      />

      {scene === 'dateCheck' && (
        <DateGate onSuccess={handleDateSuccess} />
      )}

      {(scene === 'openingReveal' || scene === 'cardsVisible') && (
        <FloralBorderLayout isVisible={scene === 'cardsVisible'}>
          <CardGrid onSelectCard={setActiveCard} />
        </FloralBorderLayout>
      )}

      {ActiveModal && (
        <ActiveModal onClose={() => setActiveCard(null)} />
      )}
    </main>
  );
}

export default App;
