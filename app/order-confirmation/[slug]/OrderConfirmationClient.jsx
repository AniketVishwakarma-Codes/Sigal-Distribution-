"use client";

import { useState, useEffect } from "react";
import { searchOrders } from "@/lib/api";
import "./orderconfirmation.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { getImageUrl } from "@/utlis/imageUrlUtils";
import OrderStatusProgress from "@/components/OrderStatusProgress";

const OrderConfirmationClient = ({ orderno }) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const orderResponse = await searchOrders(orderno);
        console.log("orderResponse", orderResponse);
        if (!orderResponse.success) {
          throw new Error(orderResponse.message || "Failed to fetch order");
        }
        if (!orderResponse.data || orderResponse.data.length === 0) {
          throw new Error("No order found for the provided order number");
        }
        setOrder(orderResponse.data[0]);
      } catch (err) {
        setError(
          err.message || "Failed to load order details. Please try again later."
        );
        console.error("Error fetching order:", err);
      } finally {
        setLoading(false);
      }
    };

    if (orderno) {
      fetchData();
    } else {
      setError("Invalid order number provided.");
      setLoading(false);
    }
  }, [orderno]);

  if (loading) {
    return (
      <section className="bg-light min-vh-100 py-5">
        <div className="container-xl text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3">Loading order details...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-light min-vh-100 py-5">
        <div className="container-xl text-center">
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
          <a href="/shop" className="btn btn-primary mt-3">
            Return to Shop
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="min-vh-100">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div
          className="text-center mb-12 animate-fade-in mt-4"
          style={{ animationDelay: "0.1s" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-success mb-3">
            Thank You For Your Order!
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            Your order #
            <span className="font-semibold text-gray-800">{order.orderno}</span>{" "}
            has been placed successfully.
          </p>
          <p className="text-gray-500">
            A confirmation email has been sent to{" "}
            <span className="font-medium">{order.customer?.email}</span>
          </p>
        </div>

        {/* Order Status */}
        <OrderStatusProgress status={order.status} />

        {/* Order Summary */}
        <div className="card shadow-sm mb-5">
          <div className="card-body">
            <h2 className="card-title h4 fw-semibold mb-4">
              <i className="bi bi-receipt me-2 text-success"></i> Order Summary
            </h2>
            <div className="border-top">
              {order.items_by_brand?.length > 0 ? (
                order.items_by_brand.map((brand) => (
                  <div key={brand.brand_name}>
                    <h5 className="fw-semibold my-3">{brand.brand_name}</h5>
                    {brand.items.map((item) => (
                      <div
                        key={item.id}
                        className="d-flex align-items-center py-3 border-bottom"
                      >
                        <img
                          src={getImageUrl(item.product?.image_url)}
                          alt={item.productname}
                          className="img-fluid rounded me-3"
                          style={{
                            width: "80px",
                            height: "96px",
                            objectFit: "cover",
                          }}
                        />
                        <div className="flex-grow-1">
                          <h6 className="mb-1">{item.productname}</h6>
                          <p className="text-muted small mb-1">
                            Size: {item.productsizeid || "N/A"} | Color:{" "}
                            {item.productcolorid || "N/A"}
                          </p>
                          <p className="text-muted small">
                            Quantity: {item.quantity || 0} × $
                            {parseFloat(item.price || 0).toFixed(2)}
                          </p>
                        </div>
                        <div className="text-end">
                          <span className="fw-semibold">
                            $
                            {(
                              parseFloat(item.quantity || 0) *
                              parseFloat(item.price || 0)
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ))
              ) : (
                <p className="text-muted text-center py-3">
                  No items in this order. Please contact support if this is
                  unexpected.
                </p>
              )}
            </div>
            <div className="bg-light p-4 rounded mb-4">
              <div className="ms-auto" style={{ maxWidth: "500px" }}>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Subtotal</span>
                  <span className="text-dark">
                    ${parseFloat(order.ordervalue || 0).toFixed(2)}
                  </span>
                </div>
                <div className="d-flex justify-content-between py-3">
                  <span className="fw-semibold text-dark fs-6">Total</span>
                  <span className="fw-semibold text-dark fs-6">
                    ${parseFloat(order.ordervalue || 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-light p-4 mb-4">
          <i className="bi bi-arrow-right-circle-fill text-success"></i>
          <h6 className="fw-medium text-dark mb-3">Next Steps</h6>

          <p className="text-muted mb-4">
            We’ve sent a confirmation email to{" "}
            <strong>{order.customer?.email || "your email"}</strong> with your
            order details. Track your order or make changes in your account.
          </p>

          <div className="d-flex flex-column flex-sm-row gap-3">
            <a
              href="/shop"
              className="btn btn-success d-flex align-items-center justify-content-center flex-fill"
            >
              <i className="bi bi-shop me-2"></i> Continue Shopping
            </a>
            <a
              href="/order-history"
              className="btn btn-outline-secondary d-flex align-items-center justify-content-center flex-fill"
            >
              <i className="bi bi-clock-history me-2"></i> Order History
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderConfirmationClient;
