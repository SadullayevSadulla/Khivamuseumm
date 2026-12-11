import { useTranslation } from "react-i18next";
import { Icons } from "../../icons/icons";
import { Link } from "react-router-dom";
import LanguageDropdown from "./Language";
import ProfileIcon from "../MenuBar/ProfileIcon";
import useAuth from "../../hooks/useAuth";
import "./header.css"

export default function HeaderModal({ isModal, closeModal }) {
  const { t } = useTranslation();
  const { loggedIn } = useAuth();
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`fixed left-0 top-0 z-50 w-80 h-dvh transition-transform duration-300 bg-dark-main ${isModal ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="p-5 flex flex-col h-full justify-between">
        <div className="flex items-center justify-between pb-5 border-b border-b-link-hover">
          <Link to={"/"}>
            <img
              src="/logo.png"
              alt="KhivaMuseum logo"
              className="h-14.5"
            />
          </Link>
          <button onClick={closeModal} >
            <Icons.closeIcon className="text-white" />
          </button>
        </div>
        <div className="flex items-center gap-3 py-5">
          <div>
            <LanguageDropdown />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <nav
            onClick={(e) => {
              if (e.target.closest("a") || e.target.closest("button")) {
                closeModal();
              }
            }}
            className="flex flex-col gap-7 py-2"
          >
            <Link
              to={"/"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.home")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
            <Link
              to={"/about"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.aboutus")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
            <Link
              to={"/employees"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.employees")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
            <Link
              to={"/collections"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.museumCollection")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
            <Link
              to={"/gallery"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.gallery")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
            <Link
              to={"/news"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.news")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
            <Link
              to={"/announcements"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.announcements")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>

            <Link
              to={"/contact"}
              className="font-bold text-sm uppercase leading-[110%] group relative text-white"
            >
              {t("header.contact")}
              <span className="absolute -bottom-2 left-0 w-full h-0.5! bg-link-hover scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left"></span>
            </Link>
          </nav>
        </div>
        <div className="shrink-0 dark:bg-dark-main flex flex-col items-center gap-4 pt-5">
          <div className="flex items-center gap-2 w-full">
            <div className="flex-1">
              <Link
                to={"/tickets"}
                className="fix1 flex items-center justify-center gap-1 font-bold text-sm leading-[110%] w-full px-5 h-8.5 rounded-full bg-link-hover hover:bg-link-hover/80 transition-colors duration-300 text-white"
              >
                {t("header.aTickets")}
                <span>
                  <Icons.ticketIcon />
                </span>
              </Link>
            </div>
            <Link
              to={loggedIn ? "/profile" : "/login"}
              className="fix flex items-center gap-1 font-bold text-sm leading-[110%] px-1.25 py-1.25 rounded-full bg-link-hover hover:bg-link-hover/80 transition-colors duration-300 text-white"
            >
              <span>
                <ProfileIcon size={28} round />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 w-full">
            <Link
              to="https://t.me/khivamuseum"
              className="text-base text-white dark:text-white flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 32 32">
                <path d="M0 0h32v32H0z" fill="none" />
                <path fill="currentColor" d="m29.919 6.163l-4.225 19.925c-.319 1.406-1.15 1.756-2.331 1.094l-6.438-4.744l-3.106 2.988c-.344.344-.631.631-1.294.631l.463-6.556L24.919 8.72c.519-.462-.113-.719-.806-.256l-14.75 9.288l-6.35-1.988c-1.381-.431-1.406-1.381.288-2.044l24.837-9.569c1.15-.431 2.156.256 1.781 2.013z" />
              </svg>

              Telegram
            </Link>
            <Link
              to="https://www.instagram.com/khivamuseum/"
              className="text-base text-white dark:text-white flex items-center gap-2"
            >
              <Icons.footerInstaIcon className="w-7 h-7" />
              Instagram
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
