"use client";

import React from "react";
import PropTypes from "prop-types";
import Nav from "./Nav";
import Image from "next/image";
import Link from "next/link";
import CartLength from "../common/CartLength";
import ModalManager from "../modals/ModalManager";
import { useAuth } from "@/context/AuthContext";
import { useContextElement } from "@/context/Context";

export default function Header1({ fullWidth = false }) {
  const { user, logout } = useAuth();
  const {
    setShowLoginModal,
    setShowCustomerSelectModal,
    selectedCustomerId,
    selectedCustomerName,
    clearSelectedCustomer,
    isMounted,
  } = useContextElement();

  const handleCustomerSelect = () => {
    setShowCustomerSelectModal(true);
  };

  const getAvatar = (name) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  const hasManageOrderPermission =
    user?.roles?.[0]?.permissions?.some((p) => p.name === "ADMIN") || false;

  return (
    <header
      id="header"
      className={`header-default ${fullWidth ? "header-fullwidth" : ""}`}
    >
      <div className={fullWidth ? "" : "container"}>
        <div className="row wrapper-header align-items-center">
          <div className="col-3 d-xl-none">
            <a
              href="#mobileMenu"
              className="mobile-menu"
              data-bs-toggle="offcanvas"
              aria-controls="mobileMenu"
              aria-label="Open mobile menu"
            >
              <i className="icon icon-categories" />
            </a>
          </div>

          {/* logo */}
          <div className="col-xl-3 col-md-4 col-6">
            <Link href="/" className="logo-header">
              <Image
                alt="logo"
                className="logo"
                src={`/images/logo/logo.webp`}
                width={144}
                height={25}
                priority
              />
            </Link>
          </div>

          {/* Navigation (desktop only) */}
          <div className="col-xl-6 d-none d-xl-block">
            <nav className="box-navigation text-center">
              <ul className="box-nav-ul d-flex align-items-center justify-content-center">
                <Nav />
              </ul>
            </nav>
            {isMounted && selectedCustomerName && (
              <div className="customer-info text-center mt-2">
                Ordering for:{" "}
                <span className="customer-name">{selectedCustomerName}</span>
                <button
                  className="btn-clear-customer"
                  onClick={clearSelectedCustomer}
                  aria-label="Clear Customer"
                  title="Clear selected customer"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          {/* Icons Section */}
          <div className="col-xl-3 col-md-4 col-3">
            <ul className="nav-icon d-flex justify-content-end align-items-center">
              <li className="nav-search d-none d-xl-block">
                <a
                  href="#search"
                  data-bs-toggle="modal"
                  className="nav-icon-item"
                >
                  <svg
                    className="icon"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
                      stroke="#181818"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21.35 21.0004L17 16.6504"
                      stroke="#181818"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </li>

              <li className="nav-account d-block">
                {!user ? (
                  <span
                    onClick={() => setShowLoginModal(true)}
                    role="button"
                    tabIndex={0}
                    className="nav-icon-item bg-transparent border-0 d-inline-flex align-items-center"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setShowLoginModal(true);
                    }}
                    aria-label="Login"
                  >
                    {/* ✅ Custom SVG Icon Instead of bi-person */}
                    <svg
                      className="icon"
                      width={24}
                      height={24}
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
                  </span>
                ) : (
                  <div className="dropdown">
                    <span
                      className="avatar nav-icon-item d-flex align-items-center justify-content-center rounded-circle bg-critical text-white"
                      style={{
                        width: "32px",
                        height: "32px",
                        fontWeight: "bold",
                        fontSize: "16px",
                      }}
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      aria-label="User menu"
                    >
                      {getAvatar(user.name)}
                    </span>
                    <ul className="dropdown-menu dropdown-menu-end">
                      <li className="dropdown-item dropdown-user-name">
                        {user.name}
                      </li>
                      <li>
                        <button className="dropdown-item" onClick={logout}>
                          Logout
                        </button>
                      </li>
                      {hasManageOrderPermission && (
                        <>
                          <li>
                            <button
                              className="dropdown-item"
                              onClick={handleCustomerSelect}
                            >
                              Select Customer
                            </button>
                          </li>
                          {isMounted && selectedCustomerId > 0 && (
                            <li>
                              <button
                                className="dropdown-item"
                                onClick={clearSelectedCustomer}
                              >
                                Clear Customer
                              </button>
                            </li>
                          )}
                        </>
                      )}
                    </ul>
                  </div>
                )}
              </li>

              {/* Cart - visible on md and up */}
              <li className="nav-cart d-none d-xl-block">
                <a
                  href="#shoppingCart"
                  data-bs-toggle="modal"
                  className="nav-icon-item"
                >
                  <svg
                    className="icon"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16.5078 10.8734V6.36686C16.5078 5.17166 16.033 4.02541 15.1879 3.18028C14.3428 2.33514 13.1965 1.86035 12.0013 1.86035C10.8061 1.86035 9.65985 2.33514 8.81472 3.18028C7.96958 4.02541 7.49479 5.67166 7.49479 6.86686V10.8734M4.11491 8.62012H19.8877L21.0143 22.1396H2.98828L4.11491 8.62012Z"
                      stroke="#181818"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="count-box">
                    <CartLength />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <ModalManager />
    </header>
  );
}

Header1.propTypes = {
  fullWidth: PropTypes.bool,
};