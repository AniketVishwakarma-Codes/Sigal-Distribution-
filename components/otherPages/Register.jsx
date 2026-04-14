"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import Link from "next/link";

export default function Register({ onLogin, onRegister, isLoading }) {
  const [passwordType, setPasswordType] = useState("password");
  const [confirmPasswordType, setConfirmPasswordType] = useState("password");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [billAddress, setBillAddress] = useState("");
  const [shipAddress, setShipAddress] = useState("");
  const [brandName, setBrandName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(true);

  const togglePassword = () => {
    setPasswordType((prevType) =>
      prevType === "password" ? "text" : "password"
    );
  };

  const toggleConfirmPassword = () => {
    setConfirmPasswordType((prevType) =>
      prevType === "password" ? "text" : "password"
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!agree) {
      alert("You must agree to the Terms of User");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const fullName = `${firstName} ${lastName}`;

    const userData = {
      name: fullName,
      email,
      password,
      password_confirmation: confirmPassword,
      company_name: companyName,
      bill_to: billAddress,
      ship_to: shipAddress,
      mobile_number: mobileNo,
      brand: brandName,
    };

    console.log("Submitting user data:", userData);
    onRegister(userData);
  };

  return (
    <section className="flat-spacing py-3">
      <div className="container">
        <div className="heading mb-3">
          <h4>Register</h4>
        </div>
        <div className="bg-transparent">
          <div className="left mx-auto">
            <form
              onSubmit={handleSubmit}
              className="form-login form-has-password"
            >
              <div className="wrap">
                <div className="d-flex gap-3">
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3 "
                      type="text"
                      placeholder="First Name*"
                      name="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </fieldset>
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3"
                      type="text"
                      placeholder="Last Name*"
                      name="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </fieldset>
                </div>

                <div className="d-flex gap-3">
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3"
                      type="email"
                      placeholder="Email Address*"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </fieldset>
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3"
                      type="tel"
                      placeholder="Mobile No"
                      name="mobileNo"
                      value={mobileNo}
                      onChange={(e) => setMobileNo(e.target.value)}
                    />
                  </fieldset>
                </div>

                <div className="d-flex gap-3">
                  <fieldset className="position-relative password-item w-100">
                    <input
                      className="input-password form-control py-2 px-3"
                      type={passwordType}
                      placeholder="Password*"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <span
                      className={`toggle-password ${
                        passwordType !== "text" ? "unshow" : ""
                      }`}
                      onClick={togglePassword}
                    >
                      <i
                        className={`icon-eye-${
                          passwordType !== "text" ? "hide" : "show"
                        }-line`}
                      />
                    </span>
                  </fieldset>
                  <fieldset className="position-relative password-item w-100">
                    <input
                      className="input-password form-control py-2 px-3"
                      type={confirmPasswordType}
                      placeholder="Confirm Password*"
                      name="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                    <span
                      className={`toggle-password ${
                        confirmPasswordType !== "text" ? "unshow" : ""
                      }`}
                      onClick={toggleConfirmPassword}
                    >
                      <i
                        className={`icon-eye-${
                          confirmPasswordType !== "text" ? "hide" : "show"
                        }-line`}
                      />
                    </span>
                  </fieldset>
                </div>

                <div className="d-flex gap-3">
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3"
                      type="text"
                      placeholder="Company Name"
                      name="companyName"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </fieldset>
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3"
                      type="text"
                      placeholder="Brand"
                      name="brandName"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                    />
                  </fieldset>
                </div>

                <div className="d-flex gap-3">
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3"
                      type="text"
                      placeholder="Bill To"
                      name="billAddress"
                      value={billAddress}
                      onChange={(e) => setBillAddress(e.target.value)}
                    />
                  </fieldset>
                  <fieldset className="w-100">
                    <input
                      className="form-control py-2 px-3"
                      type="text"
                      placeholder="Ship To"
                      name="shipAddress"
                      value={shipAddress}
                      onChange={(e) => setShipAddress(e.target.value)}
                    />
                  </fieldset>
                </div>

                <div className="d-flex align-items-center flex-wrap my-0">
                  <div className="tf-cart-checkbox d-flex align-items-center me-2">
                    <input
                      checked={agree}
                      type="checkbox"
                      id="login-form_agree"
                      name="agree_checkbox"
                      onChange={(e) => setAgree(e.target.checked)}
                    />
                    <label className="ms-2" htmlFor="login-form_agree">
                      I agree to the&nbsp;
                      <Link href={`/term-of-use`} title="Terms of Service">
                        Terms of User
                      </Link>
                    </label>
                  </div>
                </div>

                <div className="button-submit mb-0">
                  <button
                    className="tf-btn btn-fill"
                    type="submit"
                    disabled={isLoading}
                  >
                    <span className="text text-button">
                      {isLoading ? "Registering..." : "Register"}
                    </span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="text-center mt-0">
          <h5>Already have an account?&nbsp;</h5>
          <div className="sec-btn text-center">
            <span
              type="button"
              onClick={() => typeof onLogin === "function" && onLogin()}
              className="btn-line"
            >
              Login
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

Register.propTypes = {
  onLogin: PropTypes.func.isRequired,
  onRegister: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};
