"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";

export default function ForgotPass({ onReset, onRegister}) {
  const [email, setEmail] = useState("");
  const [message, setMessage]= useState("");
  const [isLoading, setIsLoading]= useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailRegex=/\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setMessage("Please Enter a valid email address!");
      return;
    }
  
  setIsLoading(true);
  setMessage("");

  try{
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}forgot-password`,
      {
        method: "POST",
        headers:{
          "Content-Type" : "application/json",
          Accept: "application/json",
        },
        body:JSON.stringify({email}),
      }
    );

    const data= await response.json();

    if(response.ok){
      setMessage("Reset Link sent to your email.")
      setEmail("");
    }else{
      setMessage(data.message || data.errors?.email?.[0] || "Something went wrong.");
      
    }
  }catch(error){
    console.error("Forgot password error:", error);
    setMessage("Server Error. Please try again later.")
  }finally{
    setIsLoading(false);
  }
  };


  return (
    <section className="flat-spacing py-3 px-2">
      <div className="container">
        <div className="login-wrap bg-transparent">
          <div className="left mx-auto">
            <div className="heading mb-3 text-center">
              <h4 className="mb_8">Reset your password</h4>
              <p>We will send you an email to reset your password</p>
            </div>
             {message && (
              <div className="alert text-center mb-3" role="alert">
                {message}
              </div>
            )}
            <form onSubmit={handleSubmit} className="form-login">
              <div className="wrap">
                <fieldset>
                  <input
                    className="form-control py-2 px-3"
                    type="email"
                    placeholder="Email Address*"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email address"
                  />
                </fieldset>
                <div className="button-submit my-1">
                  <button
                    className="tf-btn btn-fill"
                    type="submit"
                    disabled={isLoading}
                    aria-label={isLoading ? "Sending..." : "Submit"}
                  >
                    <span className="text text-button">
                      {isLoading ? "Sending..." : "Submit"}
                    </span>
                  </button>
                </div>

                <div className="text-center mt-1">
                  <h5>New Customer?</h5>
                  <div className="sec-btn text-center">
                    <span
                      type="button"
                      onClick={onRegister}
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

ForgotPass.propTypes = {
  onReset: PropTypes.func.isRequired,
  onRegister: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};