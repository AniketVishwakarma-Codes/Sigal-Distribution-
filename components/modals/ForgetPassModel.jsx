"use client";

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import ForgotPass from "../otherPages/ForgotPass";
import { forgotPassword } from "@/lib/api";

export default function ForgetPassModal({ onClose, onReset, onRegister }) {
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

  const handleReset = async (email) => {
    setIsLoading(true);
    setError("");
    setSuccess("");
    const result = await forgotPassword(email);
    if (result.success) {
      setSuccess("Password reset email sent! Please check your inbox.");
      setTimeout(handleClose, 2000); // Close after 2s
    } else {
      setError(result.message);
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
      id="forgetPassModal"
      tabIndex="-1"
      role="dialog"
      aria-labelledby="forgetPassModalLabel"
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
            <div className="alert alert-danger" role="alert">{error}</div>
          )}
          {success && (
            <div className="alert alert-success" role="alert">{success}</div>
          )}
          <ForgotPass
            onReset={handleReset}
            onRegister={onRegister}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
    </>
  );
}

ForgetPassModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  onRegister: PropTypes.func.isRequired,
};