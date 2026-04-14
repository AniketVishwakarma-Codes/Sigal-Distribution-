"use client";

import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

const OrderStatusProgress = ({ status }) => {
  const secondStep =
    status === 3
      ? {
          label: "Order Processed",
          icon: "check-circle-fill",
          active: true,
          color: "success",
        }
      : {
          label: "Order Processed",
          icon: "check-circle-fill",
          active: false,
          color: "secondary",
        };

  let thirdStep;
  switch (status) {
    case 2:
      thirdStep = {
        label: "Cancelled",
        icon: "x-circle-fill",
        active: true,
        color: "danger",
      };
      break;
    case 4:
      thirdStep = {
        label: "On Hold",
        icon: "hourglass-split",
        active: true,
        color: "warning",
      };
      break;
    case 7:
      thirdStep = {
        label: "In Production",
        icon: "box-seam",
        active: true,
        color: "success",
      };
      break;
    default:
      thirdStep = {
        label: "In Production",
        icon: "box-seam",
        active: false,
        color: "secondary",
      };
  }

  let fourthStep;
  switch (status) {
    case 1:
      fourthStep = {
        label: "Completed",
        icon: "check-circle-fill",
        active: true,
        color: "success",
      };
      break;
    case 5:
      fourthStep = {
        label: "Failed",
        icon: "x-circle-fill",
        active: true,
        color: "danger",
      };
      break;
    case 6:
      fourthStep = {
        label: "Refunded",
        icon: "arrow-return-left",
        active: true,
        color: "danger",
      };
      break;
    default:
      fourthStep = {
        label: "Completed",
        icon: "check-circle-fill",
        active: false,
        color: "secondary",
      };
  }

  const steps = [
    {
      label: "Order Confirmed",
      icon: "check",
      active: true,
      color: "secondary",
    },
    secondStep,
    thirdStep,
    fourthStep,
  ];

  return (
    <div className="card shadow-sm mb-5 mt-4">
      <div className="card-body">
        <h2 className="h5 fw-semibold mb-4 d-flex align-items-center">
          <i className="bi bi-list-task text-success me-2"></i> Order Status
        </h2>
        <div className="position-relative text-center px-2 px-md-5 py-4">
          <div className="row gx-2 gx-md-5 position-relative z-1">
            {steps.map((step, idx) => (
              <div key={idx} className="col text-center">
                <div
                  className={`rounded-circle border ${
                    step.active
                      ? `border-2 bg-transparent bg-opacity-10 text-${step.color}`
                      : "border-secondary bg-light text-muted"
                  } mx-auto d-flex justify-content-center align-items-center mb-2`}
                  style={{ width: "60px", height: "60px" }}
                >
                  <i className={`bi bi-${step.icon} fs-4`}></i>
                </div>
                <div>
                  <div
                    className={`fw-semibold small ${
                      step.active ? `text-${step.color}` : "text-muted"
                    }`}
                  >
                    {step.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderStatusProgress;
