"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import Register from "../otherPages/Register";
import { register } from "@/lib/api";

export default function RegisterModal({ onClose, onLogin }) {
  const [isClosing, setIsClosing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300); // Bootstrap's fade duration
  };

  // Accept userData object (not individual fields)
  const handleRegister = async (userData) => {
    const { password, password_confirmation } = userData;

    if (password !== password_confirmation) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    const result = await register(userData); // Send full user data

    if (result.success) {
      setSuccess("Registration successful! Please login.");
      setTimeout(() => {
        onLogin();
        handleClose();
      }, 1500); // Redirect after success
    } else {
      setError(result.message || "Registration failed.");
    }

    setIsLoading(false);
  };

  return (
    <>
    <div
      className={`modal-backdrop fade ${isClosing ? "" : "show"}`}
      style={{ backgroundColor: "rgba(0, 0, 0, 0.75)", zIndex: 1040 }}
    ></div>
    <div
      className={`modal fade ${isClosing ? "" : "show"} d-block`}
      id="registerModal"
      tabIndex="-1"
      role="dialog"
      aria-labelledby="registerModalLabel"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content p-1 position-relative">
          <span
            onClick={handleClose}
            className="icon icon-close btn-hide-popup position-absolute end-0 top-0 m-3"
            role="button"
            aria-label="Close"
          ></span>

          {error && (
            <div className="alert alert-danger mb-0" role="alert">
              {error}
            </div>
          )}
          {success && (
            <div className="alert alert-success mb-0" role="alert">
              {success}
            </div>
          )}

          <Register
            onLogin={onLogin}
            onRegister={handleRegister}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
    </>
  );
}

RegisterModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onLogin: PropTypes.func.isRequired,
};
