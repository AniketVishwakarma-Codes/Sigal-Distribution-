"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";

export default function Login({ onRegister, onLoginSuccess, onForgotPassword, isLoading }) {
  const [passwordType, setPasswordType] = useState("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  const togglePassword = () => {
    setPasswordType((prevType) => (prevType === "password" ? "text" : "password"));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLoginSuccess(email, password);
    }
  };

  return (
    <section className="flat-spacing py-3 px-2">
      <div className="container">
    <div className="login-wrap bg-transparent">
      <div className="left mx-auto">
        <div className="heading mb-3">
          <h5>Login</h5>
        </div>
        <form onSubmit={handleSubmit} className="form-login form-has-password">
          <div className="wrap">
            <fieldset>
              <input
                type="email"
                placeholder="Email Address*"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-control py-2 px-3"
                aria-label="Email address"
              />
            </fieldset>

            <fieldset className="position-relative password-item">
              <input
                className="input-password form-control py-2 px-3"
                type={passwordType}
                placeholder="Password*"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-label="Password"
              />
              <span
                className={`toggle-password ${passwordType !== "text" ? "unshow" : ""}`}
                onClick={togglePassword}
                role="button"
                aria-label={passwordType === "password" ? "Show password" : "Hide password"}
              >
                <i
                  className={`icon-eye-${passwordType !== "text" ? "hide" : "show"}-line`}
                />
              </span>
            </fieldset>

            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="tf-cart-checkbox d-flex align-items-center">
                <input
                  checked={rememberMe}
                  type="checkbox"
                  id="login-form_agree"
                  name="agree_checkbox"
                  onChange={(e) => setRememberMe(e.target.checked)}
                  aria-label="Remember me"
                />
                <label htmlFor="login-form_agree" className="ms-2">
                  Remember me
                </label>
              </div>
              <div className="sec-btn text-center">
                <span
                  onClick={onForgotPassword}
                  className="btn-line"
                  role="button"
                  aria-label="Forgot Your Password?"
                >
                  Forgot Your Password?
                </span>
              </div>
            </div>
            <div className="button-submit mb-3">
              <button
                className="tf-btn btn-fill w-100"
                type="submit"
                disabled={isLoading}
                aria-label={isLoading ? "Logging in..." : "Login"}
              >
                <span className="text text-button">
                  {isLoading ? "Logging in..." : "Login"}
                </span>
              </button>
            </div>

            <div className="text-center">
              <p>Don't have an account?</p>
              <div className="sec-btn text-center">
                <span
                  onClick={() => typeof onRegister === "function" && onRegister()}
                  className="btn-line"
                  role="button"
                  aria-label="Register"
                >
                  Register
                </span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
    </div>
    </section>
  );
}

Login.propTypes = {
  onRegister: PropTypes.func.isRequired,
  onLoginSuccess: PropTypes.func.isRequired,
  onForgotPassword: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};