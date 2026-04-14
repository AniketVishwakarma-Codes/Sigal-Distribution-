"use client";

import React, { useState, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function ResetPassword() {
  const router = useRouter();
  const { token } = useParams();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("danger");
  const [isLoading, setIsLoading] = useState(false);

  // 🔁 Redirect after success message
  useEffect(() => {
    if (messageType === "success" && message) {
      const timeout = setTimeout(() => {
        router.push("/");
      }, 1000);
      return () => clearTimeout(timeout); // cleanup
    }
  }, [message, messageType, router]);

  const joinUrl = (base, path) => {
    return base.endsWith("/")
      ? base + path.replace(/^\//, "")
      : base + "/" + path.replace(/^\//, "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setMessage("Please fill all fields.");
      setMessageType("danger");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      setMessageType("danger");
      return;
    }

    setIsLoading(true);

    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
      const resetUrl = joinUrl(apiBaseUrl, "reset-password");

      const res = await fetch(resetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          token,
          password,
          password_confirmation: confirmPassword,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Password reset successful! You can now login.");
        setMessageType("success");

        // Clear the fields
        setPassword("");
        setConfirmPassword("");
      } else {
        setMessage(data.message || "Failed to reset password.");
        setMessageType("danger");
      }
    } catch {
      setMessage("An error occurred.");
      setMessageType("danger");
    } finally {
      setIsLoading(false);
    }
  };

  if (!token || !email) {
    return (
      <div style={{ padding: 20, textAlign: "center" }}>
        <h2>Oops! Missing token or email.</h2>
        <p>Please use the correct reset password link.</p>
      </div>
    );
  }

  return (
    <>
      <section className="d-flex justify-content-center align-items-center min-vh-100 bg-white m-2">
        <div
          className="card shadow p-0"
          style={{ width: "100%", maxWidth: "420px", borderRadius: "15px" }}
        >
          <div
            className="bg-dark text-center p-2"
            style={{
              borderTopLeftRadius: "15px",
              borderTopRightRadius: "15px",
            }}
          >
            <Image
              alt="logo"
              className="logo mb-3"
              src="/images/logo/logo-white.webp"
              width={144}
              height={25}
              priority
            />
            <h5 className="text-white fw-bold mb-0">Set Password</h5>
            <small className="text-white-50">Enter your password!</small>
          </div>

          <div className="p-3 bg-white rounded-bottom">
            {message && (
              <div className={`alert alert-${messageType} text-center py-2`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <div className="input-group">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Confirm Password</label>
                <div className="input-group">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="d-grid">
                <button
                  className="tf-btn btn-fill"
                  type="submit"
                  disabled={isLoading}
                >
                  <span className="text text-button">
                    {isLoading ? "Resetting..." : "Set Password"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
