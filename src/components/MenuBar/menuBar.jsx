import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaFacebook, FaInstagram, FaTelegram, FaYoutube } from "react-icons/fa";
import { Icons } from "../../icons/icons";
import LanguageDropdown from "../Header/Language";
import ProfileIcon from "./ProfileIcon";
import useAuth from "../../hooks/useAuth";
import "./menuBar.css";

const MenuBar = ({ onOpenMenu }) => {
  const { t } = useTranslation();
  const { loggedIn } = useAuth();
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isNewsOpen, setIsNewsOpen] = useState(false);
  const { pathname } = useLocation();

  const isRouteActive = (route) =>
    pathname === route || pathname.startsWith(`${route}/`);

  const isHomeActive = pathname === "/";
  const isAboutActive = isRouteActive("/about") || isRouteActive("/employees");
  const isCollectionsActive = isRouteActive("/collections");
  const isGalleryActive = isRouteActive("/gallery");
  const isNewsActive = isRouteActive("/news") || isRouteActive("/announcements");
  const isContactActive = isRouteActive("/contact");

  return (
    <div className="navcap">
      <Link to="/" className="navcap_logo" aria-label="Khiva Museum">
        <img src="/logo.png" alt="Khiva Museum" />
      </Link>

      <nav className="menu-nav">
        <Link to="/" className={`nav-link ${isHomeActive ? "is-active" : ""}`}>
          {t("header.home")}
        </Link>

        <div
          className="nav-dd"
          onMouseEnter={() => setIsAboutOpen(true)}
          onMouseLeave={() => setIsAboutOpen(false)}
        >
          <button
            type="button"
            className={`nav-link ${isAboutActive ? "is-active" : ""}`}
            onClick={() => setIsAboutOpen((prev) => !prev)}
            aria-expanded={isAboutOpen}
          >
            <span>{t("header.aboutus")}</span>
            <Icons.downArrowIcon className={`nav-arrow ${isAboutOpen ? "is-open" : ""}`} />
          </button>
          {isAboutOpen && (
            <div className="nav-dd_panel">
              <div className="menu-dropdown-panel">
                <Link to="/about" className="menu-dropdown-item">
                  {t("header.aboutTheMuseum")}
                </Link>
                <Link to="/employees" className="menu-dropdown-item">
                  {t("header.employees")}
                </Link>
              </div>
            </div>
          )}
        </div>

        <Link
          to="/collections"
          className={`nav-link ${isCollectionsActive ? "is-active" : ""}`}
        >
          {t("header.museumCollection")}
        </Link>

        <Link
          to="/gallery"
          className={`nav-link ${isGalleryActive ? "is-active" : ""}`}
        >
          {t("header.gallery")}
        </Link>

        <div
          className="nav-dd"
          onMouseEnter={() => setIsNewsOpen(true)}
          onMouseLeave={() => setIsNewsOpen(false)}
        >
          <button
            type="button"
            className={`nav-link ${isNewsActive ? "is-active" : ""}`}
            onClick={() => setIsNewsOpen((prev) => !prev)}
            aria-expanded={isNewsOpen}
          >
            <span>{t("header.news")}</span>
            <Icons.downArrowIcon className={`nav-arrow ${isNewsOpen ? "is-open" : ""}`} />
          </button>
          {isNewsOpen && (
            <div className="nav-dd_panel">
              <div className="menu-dropdown-panel">
                <Link to="/news" className="menu-dropdown-item">
                  {t("header.news")}
                </Link>
                <Link to="/announcements" className="menu-dropdown-item">
                  {t("header.announcements")}
                </Link>
              </div>
            </div>
          )}
        </div>

        <Link
          to="/contact"
          className={`nav-link ${isContactActive ? "is-active" : ""}`}
        >
          {t("header.contact")}
        </Link>
      </nav>

      <div className="navcap_actions">
        <LanguageDropdown className="navcap_lang" />

        <div className="navcap_socials">
          <a
            href="https://khiva360.nazzar.uz/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Khiva 360°"
            title="Khiva 360°"
          >
            <Icons.vrIcon />
          </a>
          <a href="https://www.instagram.com/khivamuseumuzb" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://t.me/khivamuseum" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <FaTelegram />
          </a>
          <a href="https://www.facebook.com/khivamuseumuzb" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebook />
          </a>
          <a href="https://www.youtube.com/@khivamuseum.2025" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <FaYoutube />
          </a>
        </div>

        <Link to="/tickets" className="ticket-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span>{t("header.aTickets")}</span>
        </Link>

        <Link
          to={loggedIn ? "/profile" : "/login"}
          className="login-btn"
          aria-label={loggedIn ? "Profile" : "Login"}
        >
          <ProfileIcon size={40} round />
        </Link>

        <button
          type="button"
          className="menu-trigger"
          onClick={onOpenMenu}
          aria-label={t("header.openMenu")}
        >
          <Icons.menuIcon />
        </button>
      </div>
    </div>
  );
};

export default MenuBar;