import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./header.css";
import MenuBar from "../MenuBar/menuBar";
import HeaderModal from "./headerModol";

const Header = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [isModal, setIsModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 30);

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  return (
    <>
      <div className={`wrap ${isScrolled ? "is-scrolled" : ""}`}>
        {isModal && (
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setIsModal(false)}
          />
        )}

        <HeaderModal isModal={isModal} closeModal={() => setIsModal(false)} />

        <header className="site-bar">
          <div className="container">
            <MenuBar onOpenMenu={() => setIsModal(true)} />
          </div>
        </header>
      </div>

      {/* Bosh sahifadan boshqa sahifalarda header o'rnini egallab turadi */}
      {!isHome && <div className="header_spacer" aria-hidden="true" />}
    </>
  );
};

export default Header;