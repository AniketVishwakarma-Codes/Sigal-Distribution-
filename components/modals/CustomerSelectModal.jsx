"use client";

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useContextElement } from "@/context/Context";
import { getCustomers } from "@/lib/api";

export default function CustomerSelectModal({ onClose }) {
  const { setSelectedCustomerId, setSelectedCustomerName } = useContextElement();
  const [isClosing, setIsClosing] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCustomers = async () => {
      setIsLoading(true);
      try {
        const result = await getCustomers();
        console.log("Fetched customers:", result); // Debug
        if (result.success) {
          setCustomers(result.data);
        } else {
          setError(result.message);
        }
      } catch (err) {
        setError("Failed to fetch customers");
      }
      setIsLoading(false);
    };
    fetchCustomers();
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      if (typeof onClose === "function") {
        onClose();
      }
    }, 300); // Bootstrap fade duration
  };

  const handleSelect = () => {
    if (!selectedCustomer) {
      setError("Please select a customer");
      return;
    }
    const customerId = Number(selectedCustomer);
    const customer = customers.find(c => c.id === customerId);
    setSelectedCustomerId(customerId);
    setSelectedCustomerName(customer ? customer.name : "");
    handleClose();
  };

  return (
    <div
      className={`modal fade ${isClosing ? "" : "show"} d-block`}
      id="customerSelectModal"
      tabIndex="-1"
      role="dialog"
      aria-labelledby="customerSelectModalLabel"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="customerSelectModalLabel">
              Select Customer
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleClose}
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            {isLoading ? (
              <div className="text-center">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <div className="mb-3">
                <label htmlFor="customerSelect" className="form-label">
                  Choose a customer
                </label>
                <select
                  id="customerSelect"
                  className="form-select"
                  value={selectedCustomer}
                  onChange={(e) => setSelectedCustomer(e.target.value)}
                  aria-label="Select customer"
                >
                  <option value="">Select a customer</option>
                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClose}
              aria-label="Cancel"
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSelect}
              disabled={isLoading || !selectedCustomer}
              aria-label="Select"
            >
              Select
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

CustomerSelectModal.propTypes = {
  onClose: PropTypes.func.isRequired,
};