"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import Login from "../otherPages/Login";
import { useAuth } from "@/context/AuthContext";

export default function LoginModal({
  onClose,
  onRegister,
  onLoginComplete,
  onForgotPassword,
}) {
  const { login, isLoading } = useAuth();
  const [isClosing, setIsClosing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300); // Bootstrap's fade duration
  };

  const handleLogin = async (email, password) => {
    setError("");
    setSuccess("");
    const result = await login(email, password);
    if (result.success) {
      setSuccess("Login successful!");
      if (typeof onLoginComplete === "function") {
        onLoginComplete();
      }
      setTimeout(handleClose, 1000); // Close after 1 second
    } else {
      setError(result.message);
    }
  };

  return (
    <div
      className={`modal fade ${isClosing ? "" : "show"} d-block`}
      id="loginModal"
      tabIndex="-1"
      role="dialog"
      aria-labelledby="loginModalLabel"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content p-1 position-relative">
          <span
            onClick={handleClose}
            className="icon icon-close btn-hide-popup position-absolute end-0 top-0 m-3"
            role="button"
            aria-label="Close"
          ></span>
          <Login
            onRegister={onRegister}
            onLoginSuccess={handleLogin}
            onForgotPassword={onForgotPassword}
            isLoading={isLoading}
          />
          {error && (
            <div className="alert alert-danger mt-3" role="alert">
              {error}
            </div>
          )}
          {success && (
            <div className="alert alert-success mt-3" role="alert">
              {success}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

LoginModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onRegister: PropTypes.func.isRequired,
  onLoginComplete: PropTypes.func,
  onForgotPassword: PropTypes.func.isRequired,
};