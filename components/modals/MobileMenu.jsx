"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSelect from "../common/LanguageSelect";
import CurrencySelect from "../common/CurrencySelect";
import { useContextElement } from "@/context/Context";

export default function MobileMenu() {
  const pathname = usePathname();
  const { setShowLoginModal } = useContextElement();

  const isActive = (route) =>
    pathname === route ? "text-danger fw-bold" : "text-dark";

  return (
    <div className="offcanvas offcanvas-start canvas-mb" id="mobileMenu">
      <button
        type="button"
        className="icon-close icon-close-popup"
        data-bs-dismiss="offcanvas"
        aria-label="Close"
      />
      <div className="mb-canvas-content">
        <div className="mb-body">
          {/* Search Bar */}
          <div className="mb-content-top">
            <form className="form-search" onSubmit={(e) => e.preventDefault()}>
              <fieldset className="text">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  name="text"
                  tabIndex={0}
                  required
                />
              </fieldset>
              <button type="submit">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
                    stroke="#181818"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20.9984 20.9999L16.6484 16.6499"
                    stroke="#181818"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>

            {/* Main Navigation */}
            <ul className="nav-ul-mb" id="wrapper-menu-navigation">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop" },
                { href: "/products", label: "Products" },
                { href: "/blog-grid", label: "Blog" },
                { href: "/contact", label: "Contact Us" },
              ].map(({ href, label }) => (
                <li className="nav-mb-item" key={href}>
                  <Link
                    href={href}
                    className={`mb-menu-link text-decoration-none ${isActive(
                      href
                    )}`}
                  >
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* login */}
          <div className="mb-other-content">
            <div className="group-icon">
              <button
                className="site-nav-icon"
                type="button"
                onClick={() => {
                  setShowLoginModal(true);
                  document
                    .getElementById("mobileMenu")
                    ?.classList.remove("show");
                  document.body.classList.remove("offcanvas-backdrop");
                }}
              >
                <svg
                  className="icon"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
                    stroke="#181818"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"
                    stroke="#181818"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Login
             </button>
            </div>

            {/* Contact Info */}
            <ul className="mb-info">
              <li className="d-flex align-items-center">
                <i className="icon-phone me-2"></i>
                <p className="mb-0">+44 1784 482888</p>
              </li>
              <li>
                <a
                  href="mailto:sigal@sigaldistribution.com"
                  className="d-flex align-items-center text-decoration-none"
                >
                  <i className="icon-mail me-2"></i>
                  <p className="mb-0">sigal@sigaldistribution.com</p>
                </a>
              </li>
            </ul>
          </div>

          {/* Language & Currency */}
          <div className="mb-bottom">
            <div className="bottom-bar-language">
              <div className="tf-currencies">
                <CurrencySelect />
              </div>
              <div className="tf-languages">
                <LanguageSelect parentClassName="image-select center style-default type-languages" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
