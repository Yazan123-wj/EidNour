import FocusedModal from './FocusedModal';
import coverPhoto from '../assets/pictures/cover photo.jpg';
import pictureOne from '../assets/pictures/9994c6a8-239f-413e-a1a7-78360ee246a7 2.jpg';
import pictureTwo from '../assets/pictures/IMG_4274 2.jpg';
import pictureThree from '../assets/pictures/505ca95b-d8a8-41cd-bfae-35b3e705a395 2.jpg';
import pictureFour from '../assets/pictures/IMG_0812.jpg';
import pictureFive from '../assets/pictures/IMG_8687 2.JPG';

const ALBUM_PHOTOS = [
  pictureOne,
  pictureTwo,
  pictureThree,
  pictureFour,
  pictureFive,
];

function AlbumCardModal({ onClose }) {
  return (
    <FocusedModal onClose={onClose} title="The Moments I Love" variant="album">
      <article className="album-book" aria-label="Photo album placeholder">
        <div className="album-book__spine" aria-hidden="true" />

        <section className="album-book__page album-book__page--cover">
          <p className="album-book__eyebrow">Little album</p>
          <h2 className="album-book__title">The Moments I Love</h2>
          <p className="album-book__note">The pictures of you I love the most.</p>
          <div className="album-book__cover-photo">
            <img src={coverPhoto} alt="Album cover" />
          </div>
        </section>

        <section className="album-book__page album-book__page--photos">
          <div className="album-book__photo-grid">
            {ALBUM_PHOTOS.map((photo, index) => (
              <div className={`album-photo album-photo--${index + 1}`} key={index}>
                <img src={photo} alt={`Album memory ${index + 1}`} />
              </div>
            ))}
          </div>
          <p className="album-book__caption">The pictures of you I love the most.</p>
        </section>
      </article>
    </FocusedModal>
  );
}

export default AlbumCardModal;
