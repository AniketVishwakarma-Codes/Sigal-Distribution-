"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useContextElement } from "@/context/Context";
import { removeCartItem } from "@/lib/api";
import { getImageUrl } from "@/utlis/imageUrlUtils";
import { TrashIcon } from "lucide-react";
import "bootstrap-icons/font/bootstrap-icons.css";

export const ViewCartClient = () => {
  const {
    cartProducts,
    setCartProducts,
    totalPrice,
    checkout,
    isCartLoading,
    cartError,
    updateQuantity,
  } = useContextElement();

  const [notes, setNotes] = useState("");

  useEffect(() => {
    console.log("cartProducts:", cartProducts);
    cartProducts.forEach((item, index) => {
      console.log(`Item ${index}:`, {
        product_name: item.product?.name,
        image_url: item.product?.image_url,
        productsizeid: item.productsizeid,
        productcolorid: item.productcolorid,
        quantity: item.quantity,
        price: item.price,
      });
    });
  }, [cartProducts]);

  const fallbackImage = "/images/logo/logo.webp";

  const removeItem = async (id) => {
    try {
      const result = await removeCartItem(id);
      if (result.success) {
        setCartProducts((prev) => prev.filter((elm) => elm.id !== id));
      } else {
        alert("Failed to remove item.");
      }
    } catch (error) {
      console.error("Error removing item:", error);
      alert("An error occurred while removing the item.");
    }
  };

  const handleQuantityChange = async (
    cartId,
    newQuantity,
    product_color_id,
    product_size_id
  ) => {
    if (!newQuantity || newQuantity < 1) {
      console.warn("Invalid quantity:", newQuantity);
      return;
    }
    try {
      await updateQuantity(
        cartId,
        newQuantity,
        null,
        product_color_id,
        product_size_id
      );
    } catch (error) {
      console.error("Error updating quantity:", error);
      alert("Failed to update quantity.");
    }
  };

  const handleCheckout = async () => {
    try {
      const result = await checkout(notes);
      if (result.success) {
        console.log("Checkout successful:", result.data);
      } else {
        alert("Checkout failed.");
      }
    } catch (error) {
      console.error("Error during checkout:", error);
      alert("An error occurred during checkout.");
    }
  };

  return (
    <section className="cart-page container py-4 mt-4">
      {isCartLoading ? (
        <div className="p-4 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3">Loading cart...</p>
        </div>
      ) : cartError ? (
        <div className="p-4 text-center">
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {cartError}
          </div>
          <Link href="/shop" className="btn btn-primary">
            Explore Products
          </Link>
        </div>
      ) : cartProducts.length ? (
        <div className="cart-items card shadow-sm">
          <div className="card-body">
            <h2 className="card-title h4 fw-semibold mb-4">
              <i className="bi bi-receipt me-2 text-success"></i> Cart Summary
            </h2>
            <div className="border-top">
              {cartProducts.map((item) => (
                <div
                  key={`${item.id}-${item.product_color_id || "no-color"}-${
                    item.product_size_id || "no-size"
                  }`}
                  className="d-flex align-items-center py-3 border-bottom"
                >
                  <Image
                    src={getImageUrl(item.product?.image_url)}
                    alt={item.product?.name || "Product"}
                    className="img-fluid rounded me-3"
                    width={80}
                    height={96}
                    style={{ objectFit: "cover" }}
                    onError={(e) => {
                      e.currentTarget.src = fallbackImage;
                    }}
                  />
                  <div className="flex-grow-1">
                    <h6 className="mb-1">
                      {item.product?.name || "Unknown Product"}
                    </h6>
                    <p className="text-muted small mb-1">
                      Size:{" "}
                      {item.productsizeid || item.product_size?.name || "N/A"} |
                      Color:{" "}
                      {item.productcolorid || item.product_color?.code || "N/A"}
                    </p>
                    <p className="text-muted small">
                      Quantity: {item.quantity || 0} × $
                      {parseFloat(item.price || 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            (item.quantity || 0) - 1,
                            item.product_color_id,
                            item.product_size_id
                          )
                        }
                        disabled={!item.quantity || item.quantity <= 1}
                        className="btn btn-sm btn-outline-secondary"
                      >
                        -
                      </button>
                      <span>{item.quantity || "N/A"}</span>
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            (item.quantity || 0) + 1,
                            item.product_color_id,
                            item.product_size_id
                          )
                        }
                        className="btn btn-sm btn-outline-secondary"
                      >
                        +
                      </button>
                    </div>
                    <span className="fw-semibold">
                      {(
                        parseFloat(item.quantity || 0) *
                        parseFloat(item.price || 0)
                      ).toFixed(2)}
                    </span>
                    <button
                      className="text-danger"
                      onClick={() => removeItem(item.id)}
                    >
                      <TrashIcon size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mb-4 mt-4">
              <label
                htmlFor="checkout-notes"
                className="form-label fw-semibold"
              >
                Notes (optional)
              </label>
              <textarea
                id="checkout-notes"
                className="form-control"
                placeholder="Write any special instructions..."
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="bg-light p-4 rounded mt-4">
              <div className="ms-auto" style={{ maxWidth: "500px" }}>
                <div className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Subtotal</span>
                  <span className="text-dark">
                    ${parseFloat(totalPrice || 0).toFixed(2)}
                  </span>
                </div>
                <div className="d-flex justify-content-between py-3">
                  <span className="fw-semibold text-dark fs-6">Total</span>
                  <span className="fw-semibold text-dark fs-6">
                    ${parseFloat(totalPrice || 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
              <button
                onClick={handleCheckout}
                className="btn btn-success d-flex align-items-center justify-content-center flex-fill"
              >
                <i className="bi bi-checkout me-2"></i> Proceed to Checkout
              </button>
              <Link
                href="/shop"
                className="btn btn-outline-secondary d-flex align-items-center justify-content-center flex-fill"
              >
                <i className="bi bi-shop me-2"></i> Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 text-center">
          <div className="alert alert-warning" role="alert">
            <i className="bi bi-exclamation-circle-fill me-2"></i>
            Your Cart is empty. Start adding favorite products to cart!
          </div>
          <Link href="/shop" className="btn btn-primary">
            Explore Products
          </Link>
        </div>
      )}
    </section>
  );
};
