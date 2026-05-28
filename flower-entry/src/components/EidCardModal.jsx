import FocusedModal from './FocusedModal';

function EidCardModal({ onClose }) {
  return (
    <FocusedModal onClose={onClose} title="Eid Mubarak" variant="letter">
      <article className="letter-page" dir="rtl" lang="ar">
        <div className="letter-page__topline" aria-hidden="true" />
        <p className="letter-page__eyebrow">عيد مباااارك</p>
        <h2 className="letter-page__title">كل عام و انتي بألف خير يا رب</h2>
        <p className="letter-page__body">
          نورتي كل عام و انتي بألف خييييير يا رب و الله يحميكي و يحفظك و يخليكي و يطول بعمرك و اضل اشوفك كل عيد يا رب و الله يحميكي و يحمي كل اهلك و كل عام و همة بخير يا ربببب و عقبال العييد الجاي اجيبلك احلى هدية و احلى طلعة و احلى كل اشي و ان شاء الله ربنا يعطيني و اشتريلك الي بدك اياه بدون ما تسألي يا حبيبتي و يعني بموت فيكي والله و يا رب تكوني نصيبي و الله يكتب الي فيو الخيررر يا رب و كل عام و انتي بألف خيررر يا رب ما بقدر اعيدك قلت بعملك اشي يعني هههههه .
        </p>
        <div className="letter-page__signature">حبيبة قلبي</div>
      </article>
    </FocusedModal>
  );
}

export default EidCardModal;
