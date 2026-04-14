"use client";

import React, { useState, useCallback } from "react";
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";
import ForgetPassModal from "./ForgetPassModel";
import CustomerSelectModal from "./CustomerSelectModal";
import { useContextElement } from "@/context/Context";

export default function ModalManager() {
  const { showLoginModal, setShowLoginModal, showCustomerSelectModal, setShowCustomerSelectModal } = useContextElement();
  const [showForgetPassModal, setShowForgetPassModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const closeAllModals = useCallback(() => {
    setShowLoginModal(false);
    setShowCustomerSelectModal(false);
    setShowForgetPassModal(false);
    setShowRegisterModal(false);
  }, [setShowLoginModal, setShowCustomerSelectModal]);

  const handleForgotPassword = useCallback(() => {
    closeAllModals();
    setShowForgetPassModal(true);
  }, [closeAllModals]);

  const handleRegister = useCallback(() => {
    console.log(' into the  handle register')
    closeAllModals();
    setShowRegisterModal(true);
  }, [closeAllModals]);

  const handleLogin = useCallback(() => {
    closeAllModals();
    setShowLoginModal(true);
  }, [closeAllModals, setShowLoginModal]);

  return (
    <>
      {showLoginModal && (
        <LoginModal
          onClose={closeAllModals}
          onRegister={handleRegister}
          onForgotPassword={handleForgotPassword}
        />
      )}
      {showForgetPassModal && (
        <ForgetPassModal
          onClose={closeAllModals}
          onRegister={handleRegister}
        />
      )}
      {showRegisterModal && (
        <RegisterModal
          onClose={closeAllModals}
          onLogin={handleLogin}
        />
      )}
      {showCustomerSelectModal && (
        <CustomerSelectModal
          onClose={closeAllModals}
        />
      )}
    </>
  );
}