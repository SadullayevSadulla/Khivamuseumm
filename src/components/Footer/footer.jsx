import React, { useEffect, useRef, useState } from 'react'
import "./footer.css"
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaTelegram, FaYoutube } from "react-icons/fa";
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const footerRef = useRef(null);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const updateBackToTopVisibility = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    updateBackToTopVisibility();
    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateBackToTopVisibility);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    if (!("IntersectionObserver" in window)) {
      setIsFooterVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsFooterVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={footerRef} className={`wrr${isFooterVisible ? ' is-visible' : ''}`}>
      <footer className='container'>
        <div className="footer">
          <div className="footer_location">
            <Link to="/" className="location_img" aria-label="Khiva Museum — bosh sahifa">
              <img src="/logo (1).png" alt="Khiva Museum" />
            </Link>
            <div className="location_text">
              <span>{t('footer.location')}</span>
              <div className="locatin_p">
                <svg xmlns="http://www.w3.org/2000/svg" width="1.3em" height="1.3em" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
                    <path d="M7.25 10a4.75 4.75 0 1 1 9.5 0a4.75 4.75 0 0 1-9.5 0M12 6.75a3.25 3.25 0 1 0 0 6.5a3.25 3.25 0 0 0 0-6.5" />
                    <path d="M3.524 8.857a8.29 8.29 0 0 1 8.26-7.607h.432a8.29 8.29 0 0 1 8.26 7.607a8.94 8.94 0 0 1-1.99 6.396l-4.793 5.861a2.187 2.187 0 0 1-3.386 0l-4.793-5.861a8.94 8.94 0 0 1-1.99-6.396m8.26-6.107A6.79 6.79 0 0 0 5.02 8.98a7.44 7.44 0 0 0 1.656 5.323l4.793 5.862a.687.687 0 0 0 1.064 0l4.793-5.862A7.44 7.44 0 0 0 18.98 8.98a6.79 6.79 0 0 0-6.765-6.23z" />
                  </g>
                </svg>
                <p>{t('footer.street')}</p>
              </div>
              <p className="location_region">{t('footer.region')}</p>
            </div>
            <div className="footer_button">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bola+Toev+ko%27chasi+41%2C+Xiva%2C+Xorazm"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('footer.openMap')}
              </a>
            </div>
          </div>

          <div className="menu">
            <h1>{t('footer.usefulLinks')}</h1>
            <nav>
              <Link to="/">{t('footer.home')}</Link>
              <Link to="/about">{t('footer.about')}</Link>
              <Link to="/news">{t('footer.news')}</Link>
            </nav>
          </div>

          <div className="menu">
            <h1>{t('footer.usefulLinks')}</h1>
            <nav>
              <Link to="/collections">{t('footer.collection')}</Link>
              <Link to="/gallery">{t('footer.gallery')}</Link>
              <Link to="/contact">{t('footer.contact')}</Link>
              <a href="https://khiva360.nazzar.uz/" target="_blank" rel="noopener noreferrer">Khiva 360°</a>
            </nav>
          </div>

          <div className="menu menu--social">
            <h1>{t('footer.social')}</h1>
            <nav>
              <a href="https://www.instagram.com/khivamuseumuzb" target="_blank" rel="noopener noreferrer"><span className="social_icon"><FaInstagram /></span>Instagram</a>
              <a href="https://www.facebook.com/khivamuseumuzb" target="_blank" rel="noopener noreferrer"><span className="social_icon"><FaFacebook /></span>Facebook</a>
              <a href="https://t.me/khivamuseum" target="_blank" rel="noopener noreferrer"><span className="social_icon"><FaTelegram /></span>Telegram</a>
              <a href="https://www.youtube.com/@khivamuseum.2025" target="_blank" rel="noopener noreferrer"><span className="social_icon"><FaYoutube /></span>YouTube</a>
            </nav>
          </div>
        </div>
      </footer>

      <section className="footer_bottom_section">
        <div className="footer_bottom container">
          <p className="footer_copyright">© 2026. {t('footer.copyright')}</p>
          <div className="footer_credit">
            <span>{t('footer.developedBy')}</span>
            <a href="https://www.limon.uz/" target="_blank" rel="noopener noreferrer" aria-label="Limon digital agency">
              <img src="/limon.webp" alt="Limon" />
            </a>
          </div>
        </div>
      </section>

      {showBackToTop && (
        <button
          className="back_to_top"
          type="button"
          aria-label={t('footer.backToTop')}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default Footer