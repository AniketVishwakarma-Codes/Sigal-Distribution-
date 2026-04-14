"use client";
import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "../../public/css/phone-input.css";
import axios from "axios";

export default function Contact2() {
  const formRef = useRef();
  const [success, setSuccess] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countryCode, setCountryCode] = useState("gb"); // Default to UK
  const [phoneNumber, setPhoneNumber] = useState(""); // State for phone number

  // Auto-detect user's country on mount
  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const response = await axios.get("https://ipapi.co/json/");
        const country = response.data.country_code?.toLowerCase() || "gb";
        setCountryCode(country);
      } catch (error) {
        console.error("Error fetching country:", error);
        setCountryCode("gb"); // Fallback to UK
      }
    };
    fetchCountry();
  }, []);

  const handleShowMessage = () => {
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  };

  const sendMail = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(formRef.current);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      mobile: phoneNumber, // Use phoneNumber state instead of FormData
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSuccess(true);
        handleShowMessage();
        formRef.current.reset();
        setPhoneNumber(""); // Reset phone number state
      } else {
        setSuccess(false);
        handleShowMessage();
      }
    } catch (err) {
      console.error("Error sending email:", err);
      setSuccess(false);
      handleShowMessage();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="contact-us-content">
          <div className="left">
            <h4>Get In Touch</h4>
            <p className="text-secondary-2">
              Use the form below to get in touch with the sales team
            </p>
            <div
              className={`tfSubscribeMsg footer-sub-element ${
                showMessage ? "active" : ""
              }`}
            >
              {success ? (
                <p style={{ color: "rgb(52, 168, 83)" }}>
                  Your Request has been submitted successfully!
                </p>
              ) : (
                <p style={{ color: "red" }}>Something went wrong</p>
              )}
            </div>
            <form
              onSubmit={sendMail}
              ref={formRef}
              id="contactform"
              className="form-leave-comment"
            >
              <div className="wrap">
                <div className="cols">
                  <fieldset className="">
                    <input
                      className=""
                      type="text"
                      placeholder="Your Name*"
                      name="name"
                      id="name"
                      tabIndex={2}
                      defaultValue=""
                      aria-required="true"
                      required
                    />
                  </fieldset>
                  <fieldset className="">
                    <PhoneInput
                      country={countryCode}
                      value={phoneNumber} // Controlled input
                      onChange={setPhoneNumber} // Update state on change
                      placeholder="Your Mobile Number*"
                      name="mobile"
                      inputProps={{
                        id: "mobile",
                        required: true,
                        tabIndex: 2,
                        "aria-required": "true",
                      }}
                      containerClass="phone-input-container"
                      inputClass="phone-input"
                      buttonClass="phone-input-button"
                      dropdownClass="phone-input-dropdown"
                      required
                    />
                  </fieldset>
                </div>
                <fieldset className="">
                  <input
                    className=""
                    type="email"
                    placeholder="Your Email Address*"
                    name="email"
                    id="email"
                    tabIndex={2}
                    defaultValue=""
                    aria-required="true"
                    required
                  />
                </fieldset>
                <fieldset className="">
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    placeholder="Your Message*"
                    tabIndex={2}
                    aria-required="true"
                    required
                    defaultValue={""}
                  />
                </fieldset>
              </div>
              <div className="button-submit send-wrap">
                <button
                  className="tf-btn btn-fill"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span className="text text-button">
                    {isSubmitting ? "Sending..." : "Send message"}
                  </span>
                </button>
              </div>
            </form>
          </div>
          <div className="right">
            <h4>Information</h4>
            <div className="mb_20">
              <div className="text-title mb_8">Phone:</div>
              <Link href={`tel:+441784482888`}>
                <p className="text-secondary">+44 1784 482888</p>
              </Link>
            </div>
            <div className="mb_20">
              <div className="text-title mb_8">Email:</div>
              <Link href={`mailto:sigal@sigaldistribution.com`}>
                <p className="text-secondary">sigal@sigaldistribution.com</p>
              </Link>
            </div>
            <div className="mb_20">
              <div className="text-title mb_8">Address:</div>
              <Link href={`https://maps.app.goo.gl/z4Tjd7qFQe84Pszt9`} target="_blank">
                <p className="text-secondary">6 The Island, Staines TW19 5AS, United Kingdom</p>
              </Link>
            </div>
            <div>
              <div className="text-title mb_8">Open Time:</div>
              <p className="mb_4 open-time">
                <span className="text-secondary">Mon - Sat:</span> 7:30am -
                8:00pm BST
              </p>
              <p className="open-time">
                <span className="text-secondary">Sunday:</span> 7:30am -
                8:00pm BST
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}