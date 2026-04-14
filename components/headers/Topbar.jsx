import React from "react";
import Link from "next/link";
import LanguageSelect from "../common/LanguageSelect";
import CurrencySelect from "../common/CurrencySelect";
export default function Topbar() {
  return (
    <div className="d-none d-xl-block">
    <div className="tf-topbar bg-main">
      <div className="container">
        <div className="tf-topbar_wrap d-flex align-items-center justify-content-center justify-content-xl-between">
          <ul className="topbar-left mb-1 d-flex flex-column flex-xl-row gap-1">
            <li>
              <a
                className="d-flex align-items-center text-white text-decoration-none"
                href="tel:+441784482888"
              >
                <i className="icon-phone me-1"></i>
                <span>+44 1784 482888</span>
              </a>
            </li>
            <li>
              <a
                className="d-flex align-items-center text-white text-decoration-none"
                href="mailto:sigal@sigaldistribution.com"
              >
                <i className="icon-mail me-1"></i>
                <span>sigal@sigaldistribution.com</span>
              </a>
            </li>
          </ul>

          <div className="topbar-right d-none d-xl-block">
            <div className="tf-cur justify-content-end">
              <div className="tf-currencies">
                <CurrencySelect light topStart />
              </div>
              <div className="tf-languages position-relative">
                <LanguageSelect
                  parentClassName="image-select center style-default type-languages color-white"
                  topStart={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
