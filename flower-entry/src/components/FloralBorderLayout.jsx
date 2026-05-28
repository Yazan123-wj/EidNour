function FloralBorderLayout({ children, isVisible }) {
  return (
    <section className={`floral-layout ${isVisible ? 'floral-layout--visible' : ''}`} aria-label="Romantic gift cards">
      <div className="floral-layout__glow" />
      <div className="floral-layout__content">
        {children}
      </div>
    </section>
  );
}

export default FloralBorderLayout;
