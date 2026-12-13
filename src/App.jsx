import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import FoodModal from './components/FoodModal';
import QuizSection from './components/QuizSection';
import {
  CONCLUSION_PARAGRAPHS,
  DOCUMENTARY_POSTER_SRC,
  DOCUMENTARY_VIDEO_SRC,
  FAMOUS_FOODS,
  FAMOUS_FOODS_INTRO,
  FERMENTATION_DATA,
  GALLERY_ITEMS,
  GLOBAL_INFLUENCE_DATA,
  HERO_IMAGE_SRC,
  HISTORY_TIMELINE,
  INTRODUCTION_DATA,
  MODERN_CULTURE_DATA,
  NAV_GROUPS,
  NAV_LINKS,
  PROJECT_META,
  REFERENCES,
  REGIONAL_DATA,
  SOCIAL_TRADITIONS_DATA,
  TRADITIONAL_MEALS_DATA,
} from './data/essayContent';

function App() {
  const [selectedFoodIndex, setSelectedFoodIndex] = useState(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const headerRef = useRef(null);

  const selectedFood =
    selectedFoodIndex !== null ? FAMOUS_FOODS[selectedFoodIndex] : null;

  const handleCloseFoodModal = useCallback(() => {
    setSelectedFoodIndex(null);
  }, []);

  const handleNavigateFood = useCallback((direction) => {
    setSelectedFoodIndex((prev) => {
      if (prev === null) return null;
      return (prev + direction + FAMOUS_FOODS.length) % FAMOUS_FOODS.length;
    });
  }, []);

  useEffect(() => {
    if (!selectedGalleryItem) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedGalleryItem(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedGalleryItem]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const sectionIds = [
      ...NAV_LINKS.map((link) => link.id),
      'fermentation',
      'gallery',
      'references',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="site-header" ref={headerRef}>
        <div className="header-inner">
          <a
            className="brand-mark"
            href="#home"
            onClick={closeMenus}
          >
            <span className="brand-title">Korean Food Culture</span>
            <span className="brand-sub">History, Traditions &amp; Global Influence</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>

          <nav
            className={`primary-nav ${mobileMenuOpen ? 'is-open' : ''}`}
            aria-label="Primary navigation"
          >
            {NAV_GROUPS.map((entry) => {
              if (entry.type === 'dropdown') {
                const isGroupActive = entry.items.some(
                  (item) => item.id === activeSection
                );
                const isOpen = openDropdown === entry.id;

                return (
                  <div
                    key={entry.id}
                    className={`nav-dropdown ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className={`nav-link nav-dropdown-trigger ${
                        isGroupActive ? 'is-active' : ''
                      }`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === entry.id ? null : entry.id
                        )
                      }
                    >
                      <span>{entry.label}</span>
                      <svg
                        className="nav-chevron"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    <div className="nav-dropdown-panel" role="menu">
                      {entry.items.map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          role="menuitem"
                          className={`dropdown-item ${
                            activeSection === item.id ? 'is-active' : ''
                          }`}
                          onClick={closeMenus}
                        >
                          <span className="dropdown-num">{item.num}</span>
                          <span className="dropdown-text">
                            <strong>{item.label}</strong>
                            <small>{item.note}</small>
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }

              if (entry.type === 'cta') {
                return (
                  <a
                    key={entry.id}
                    href={entry.href}
                    className={`nav-cta ${
                      activeSection === entry.id ? 'is-active' : ''
                    }`}
                    onClick={closeMenus}
                  >
                    {entry.label}
                  </a>
                );
              }

              return (
                <a
                  key={entry.id}
                  href={entry.href}
                  className={`nav-link ${
                    activeSection === entry.id ? 'is-active' : ''
                  }`}
                  onClick={closeMenus}
                >
                  {entry.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION */}
        <section className="hero-section" id="home">
          <div className="hero-backdrop" aria-hidden="true">
            <img
              src={HERO_IMAGE_SRC}
              alt=""
              className="hero-bg-image"
            />
            <div className="hero-overlay" />
          </div>

          <div className="container hero-content">
            <p className="hero-eyebrow">
              EDUCATIONAL DOCUMENTARY &amp; CULINARY ESSAY
            </p>
            <h1>Discover Korean Food Culture</h1>
            <p className="hero-subtitle">
              History, Traditions, Flavours and Global Influence.
            </p>

            <div className="hero-actions">
              <a href="#famous-foods" className="btn btn-primary btn-lg">
                Explore Korean Food
              </a>
              <a href="#documentary" className="btn btn-outline-light btn-lg">
                Watch Documentary
              </a>
            </div>

            <div className="hero-meta-strip">
              <div>
                <span className="meta-label">Essay Author</span>
                <span className="meta-value">{PROJECT_META.essayAuthor}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTRODUCTION */}
        <section className="section section-cream" id="introduction">
          <div className="container">
            <div className="intro-grid">
              <div className="intro-copy">
                <p className="eyebrow">01 &middot; INTRODUCTION</p>
                <h2>Introduction</h2>
                <div className="accent-rule" />
                {INTRODUCTION_DATA.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0 ? 'essay-paragraph lead-paragraph' : 'essay-paragraph'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <figure className="editorial-figure intro-figure">
                <div className="image-frame tall-frame">
                  <img
                    src={INTRODUCTION_DATA.image}
                    alt={INTRODUCTION_DATA.imageAlt}
                  />
                </div>
                <figcaption>{INTRODUCTION_DATA.imageCaption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 4. HISTORY TIMELINE */}
        <section className="section section-parchment" id="history">
          <div className="container">
            <div className="section-header centered">
              <p className="eyebrow">02 &middot; HISTORICAL TIMELINE</p>
              <h2>History of Korean Food</h2>
              <p className="section-lead">
                Tracing centuries of agriculture, fermentation, cultural exchange,
                royal heritage, and modern culinary evolution.
              </p>
            </div>

            <div className="timeline">
              {HISTORY_TIMELINE.map((item, idx) => (
                <article
                  key={item.id}
                  className={`timeline-item ${idx % 2 === 1 ? 'is-reversed' : ''}`}
                >
                  <div className="timeline-marker" aria-hidden="true">
                    <span>{item.step}</span>
                  </div>

                  <div className="timeline-card">
                    <div className="timeline-media">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                      <span className="media-caption-pill">{item.eraLabel}</span>
                    </div>
                    <div className="timeline-content">
                      <span className="timeline-step-label">Period {item.step}</span>
                      <h3>{item.period}</h3>
                      <p className="essay-paragraph">{item.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TRADITIONAL KOREAN MEALS */}
        <section className="section section-cream" id="traditional-meals">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">03 &middot; THE KOREAN TABLE</p>
              <h2>Traditional Korean Meals</h2>
            </div>

            <div className="meals-text-grid">
              {TRADITIONAL_MEALS_DATA.paragraphs.map((paragraph, index) => (
                <div key={index} className="essay-card-panel">
                  <span className="panel-index">
                    {index === 0 ? 'How Dishes Are Served' : 'Dining and Sharing'}
                  </span>
                  <p className="essay-paragraph">{paragraph}</p>
                </div>
              ))}
            </div>

            <div className="three-col-photo-grid">
              {TRADITIONAL_MEALS_DATA.highlights.map((item) => (
                <figure key={item.title} className="photo-feature-card">
                  <div className="image-frame landscape-frame">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <figcaption className="photo-feature-body">
                    <span className="card-kicker">{item.subtitle}</span>
                    <h3>{item.title}</h3>
                    <p>{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAMOUS KOREAN FOODS */}
        <section className="section section-parchment" id="famous-foods">
          <div className="container">
            <div className="section-header centered">
              <p className="eyebrow">04 &middot; SIGNATURE DISHES</p>
              <h2>Famous Korean Foods</h2>
              <p className="section-lead">{FAMOUS_FOODS_INTRO}</p>
            </div>

            <div className="foods-editorial-grid">
              {FAMOUS_FOODS.map((food, index) => (
                <article
                  key={food.id}
                  className={`dish-card ${index === 0 ? 'dish-card-featured' : ''}`}
                >
                  <div
                    className="dish-card-media"
                    onClick={() => setSelectedFoodIndex(index)}
                  >
                    <img src={food.image} alt={food.alt} loading="lazy" />
                    <span className="dish-number">{food.number}</span>
                  </div>

                  <div className="dish-card-body">
                    <span className="card-kicker">{food.category}</span>
                    <h3>{food.name}</h3>
                    <p className="essay-paragraph">{food.description}</p>
                    <div className="dish-card-footer">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setSelectedFoodIndex(index)}
                      >
                        Explore More
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FERMENTATION AND FOOD PRESERVATION */}
        <section className="section section-cream" id="fermentation">
          <div className="container">
            <div className="fermentation-layout">
              <div className="fermentation-copy">
                <p className="eyebrow">05 &middot; CRAFT OF PRESERVATION</p>
                <h2>Fermentation and Food Preservation</h2>
                <div className="accent-rule" />
                {FERMENTATION_DATA.paragraphs.map((paragraph, index) => (
                  <p key={index} className="essay-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="fermentation-grid">
                {FERMENTATION_DATA.cards.map((card) => (
                  <figure key={card.title} className="ferment-card">
                    <div className="image-frame square-frame">
                      <img src={card.image} alt={card.alt} loading="lazy" />
                    </div>
                    <figcaption>
                      <h3>{card.title}</h3>
                      <p>{card.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. KOREAN FOOD AND SOCIAL TRADITIONS */}
        <section className="section section-parchment" id="food-traditions">
          <div className="container">
            <div className="section-header centered">
              <p className="eyebrow">06 &middot; FESTIVALS &amp; COMMUNITY</p>
              <h2>Korean Food and Social Traditions</h2>
              <p className="section-lead">{SOCIAL_TRADITIONS_DATA.intro}</p>
            </div>

            <div className="traditions-grid">
              {SOCIAL_TRADITIONS_DATA.cards.map((card) => (
                <article key={card.id} className="tradition-card">
                  <div className="image-frame landscape-frame">
                    <img src={card.image} alt={card.alt} loading="lazy" />
                  </div>
                  <div className="tradition-card-body">
                    <span className="card-kicker">{card.badge}</span>
                    <h3>{card.title}</h3>
                    <p className="essay-paragraph">{card.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <blockquote className="editorial-quote">
              <p>{SOCIAL_TRADITIONS_DATA.closingQuote}</p>
            </blockquote>
          </div>
        </section>

        {/* 9. REGIONAL DIFFERENCES */}
        <section className="section section-cream" id="regional-food">
          <div className="container">
            <div className="section-header centered">
              <p className="eyebrow">07 &middot; ACROSS THE PENINSULA</p>
              <h2>Regional Differences in Korean Food</h2>
              <p className="section-lead">{REGIONAL_DATA.intro}</p>
            </div>

            <div className="regional-grid">
              {REGIONAL_DATA.regions.map((region, idx) => (
                <article
                  key={region.id}
                  className={`regional-card ${idx < 2 ? 'regional-card-wide' : ''}`}
                >
                  <div className="image-frame regional-frame">
                    <img src={region.image} alt={region.alt} loading="lazy" />
                    <span className="region-tag">{region.tag}</span>
                  </div>
                  <div className="regional-card-body">
                    <h3>{region.name}</h3>
                    <p className="region-signature">{region.signatureExamples}</p>
                    <p className="essay-paragraph">{region.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="section-closing-note">{REGIONAL_DATA.closing}</p>
          </div>
        </section>

        {/* 10. MODERN KOREAN FOOD CULTURE */}
        <section className="section section-parchment" id="modern-culture">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">08 &middot; CONTEMPORARY DINING</p>
              <h2>Modern Korean Food Culture</h2>
            </div>

            <div className="narrative-two-col">
              <div className="narrative-col">
                {MODERN_CULTURE_DATA.paragraphs.slice(0, 3).map((paragraph, idx) => (
                  <p key={idx} className="essay-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="narrative-col">
                {MODERN_CULTURE_DATA.paragraphs.slice(3).map((paragraph, idx) => (
                  <p key={idx} className="essay-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="three-col-photo-grid">
              {MODERN_CULTURE_DATA.photos.map((photo) => (
                <figure key={photo.title} className="photo-feature-card">
                  <div className="image-frame landscape-frame">
                    <img src={photo.image} alt={photo.alt} loading="lazy" />
                  </div>
                  <figcaption className="photo-feature-body">
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 11. GLOBAL INFLUENCE */}
        <section className="section section-cream" id="global-influence">
          <div className="container">
            <div className="section-header">
              <p className="eyebrow">09 &middot; WORLDWIDE REACH</p>
              <h2>Global Influence of Korean Food</h2>
            </div>

            <div className="narrative-two-col">
              <div className="narrative-col">
                {GLOBAL_INFLUENCE_DATA.paragraphs.slice(0, 2).map((paragraph, idx) => (
                  <p key={idx} className="essay-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="narrative-col">
                {GLOBAL_INFLUENCE_DATA.paragraphs.slice(2).map((paragraph, idx) => (
                  <p key={idx} className="essay-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="three-col-photo-grid">
              {GLOBAL_INFLUENCE_DATA.photos.map((photo) => (
                <figure key={photo.title} className="photo-feature-card">
                  <div className="image-frame landscape-frame">
                    <img src={photo.image} alt={photo.alt} loading="lazy" />
                  </div>
                  <figcaption className="photo-feature-body">
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 12. DOCUMENTARY VIDEO SECTION */}
        <section className="section documentary-section" id="documentary">
          <div className="container container-cinema">
            <div className="section-header centered light-header">
              <p className="eyebrow light-eyebrow">10 &middot; SHORT FILM</p>
              <h2>Korean Food Culture &ndash; Documentary</h2>
              <p className="section-lead light-lead">
                Watch the original short documentary exploring Korean culinary
                traditions, everyday meals, fermentation heritage, and modern
                dining culture.
              </p>
            </div>

            <div className="cinema-frame">
              <video
                className="cinema-video"
                controls
                preload="metadata"
                poster={DOCUMENTARY_POSTER_SRC}
                playsInline
              >
                <source src={DOCUMENTARY_VIDEO_SRC} type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            <p className="cinema-caption">
              Use the player controls above to play, pause, adjust volume, scrub
              through the timeline, or enter full-screen theater view.
            </p>
          </div>
        </section>

        {/* PRESERVED PHOTO GALLERY */}
        <section className="section section-parchment" id="gallery">
          <div className="container">
            <div className="section-header centered">
              <p className="eyebrow">11 &middot; VISUAL ARCHIVE</p>
              <h2>Korean Culinary Photo Gallery</h2>
              <p className="section-lead">
                Select any photograph below to inspect traditional grilled dishes,
                savory pancakes, soups, and market specialties up close.
              </p>
            </div>

            <div className="gallery-grid">
              {GALLERY_ITEMS.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className="gallery-card"
                  onClick={() => setSelectedGalleryItem(item)}
                >
                  <div className="image-frame gallery-frame">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="gallery-card-caption">
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CONCLUSION & REFERENCES */}
        <section className="section section-cream" id="conclusion">
          <div className="container">
            <div className="conclusion-card">
              <p className="eyebrow">CONCLUSION</p>
              <h2>Preserving Tradition While Embracing the New</h2>
              <div className="accent-rule" />
              {CONCLUSION_PARAGRAPHS.map((paragraph, index) => (
                <p key={index} className="essay-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="references-card" id="references">
              <div className="references-header">
                <div>
                  <p className="eyebrow">ACADEMIC SOURCES</p>
                  <h3>References</h3>
                </div>
                <span className="references-count">
                  {REFERENCES.length} Citations
                </span>
              </div>
              <ol className="references-list">
                {REFERENCES.map((ref) => (
                  <li key={ref.url}>
                    <span>{ref.citation} </span>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {ref.url}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 13. INTERACTIVE QUIZ */}
        <QuizSection />
      </main>

      {/* DISH DETAIL MODAL */}
      <FoodModal
        food={selectedFood}
        onClose={handleCloseFoodModal}
        onNavigate={handleNavigateFood}
      />

      {/* GALLERY LIGHTBOX MODAL */}
      {selectedGalleryItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setSelectedGalleryItem(null)}
        >
          <div
            className="modal-card lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close photograph preview"
              onClick={() => setSelectedGalleryItem(null)}
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <div className="lightbox-media">
              <img
                src={selectedGalleryItem.image}
                alt={selectedGalleryItem.alt}
              />
            </div>
            <div className="lightbox-caption">
              <h3 id="gallery-modal-title">{selectedGalleryItem.title}</h3>
              <p>{selectedGalleryItem.subtitle}</p>
            </div>
          </div>
        </div>
      )}

      {/* 14. FOOTER */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <p className="eyebrow light-eyebrow">FINAL EDUCATIONAL PROJECT</p>
            <h2>{PROJECT_META.title}</h2>
            <div className="student-details">
              <p>
                <strong>Student:</strong> {PROJECT_META.studentFullName}
              </p>
              <p>
                <strong>Student ID:</strong> {PROJECT_META.studentId}
              </p>
              <p>
                <strong>Program:</strong> {PROJECT_META.program}
              </p>
            </div>
          </div>

          <div className="footer-nav-col">
            <h3>Explore Sections</h3>
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#fermentation">Fermentation</a>
              </li>
              <li>
                <a href="#gallery">Photo Gallery</a>
              </li>
              <li>
                <a href="#references">References</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>&copy; 2026 {PROJECT_META.title}</p>
          <a href="#home" className="back-to-top">
            Back to Top &uarr;
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
