"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useContextElement } from "@/context/Context";
import { removeCartItem } from "@/lib/api";
import LoginModal from "@/components/modals/LoginModal";
import RegisterModal from "@/components/modals/RegisterModal";
import { getImageUrl } from "@/utlis/imageUrlUtils";
import ForgetPassModal from "./ForgetPassModel";
import CurrencyIcon from "../common/CurrencyIcon";
import { product10 } from "@/data/products";

export default function CartModal() {
  const {
    cartProducts,
    setCartProducts,
    totalPrice,
    addProductToCart,
    isAddedToCartProducts,
    isCartLoading,
    cartError,
    updateQuantity,
    checkout,
    showLoginModal,
    setShowLoginModal,
    showRegisterModal,
    setShowRegisterModal,
    showForgetPassModal,
    setShowForgetPassModal,
  } = useContextElement();

  

  // Debug cartProducts
  useEffect(() => {
    console.log("cartProducts:", cartProducts);
  }, [cartProducts]);

  // Fallback image URL
  const fallbackImage = "/images/logo/logo.webp";

  const removeItem = async (id) => {
    try {
      const result = await removeCartItem(id);
      if (result.success) {
        setCartProducts((prev) => prev.filter((elm) => elm.id !== id));
      }
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleQuantityChange = async (cartId, newQuantity, product_color_id, product_size_id) => {
    if (newQuantity < 1) return;
    try {
      await updateQuantity(cartId, newQuantity, null, product_color_id, product_size_id);
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const handleCheckout = async () => {
    try {
      const result = await checkout();
      if (result.success) {
        console.log("Checkout successful:", result.data);
      }
    } catch (error) {
      console.error("Error during checkout:", error);
    }
  };

  const currencyName = cartProducts[0]?.product?.currencies?.name || "USD"; // fallback

  const handleLoginComplete = () => {
    console.log("User logged in successfully");
    // Optional: Cart sync is handled by Context.jsx
  };

  return (
    <>
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onRegister={() => {
            setShowLoginModal(false);
            setShowRegisterModal(true);
            console.log("Open register modal");
          }}
          onLoginComplete={handleLoginComplete}
          onForgotPassword={() => {
            setShowLoginModal(false);
            setShowForgetPassModal(true)
            console.log("Open forgot password modal");
          }}
        />
      )}
      {showRegisterModal && (
        <RegisterModal
          onClose={() => setShowRegisterModal(false)}
          onLogin={() => {
            setShowLoginModal(true),
            setShowRegisterModal(false);
          }
          }
        />
      )}
      {showForgetPassModal && (
        <ForgetPassModal
         onClose={()=> setShowForgetPassModal(false)}
         onRegister={()=>{
          setShowRegisterModal(true),
          setShowForgetPassModal(false);
         }}
        />
      )

      }
      <div className="modal fullRight fade modal-shopping-cart" id="shoppingCart">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="d-flex flex-column flex-grow-1 h-100">
              <div className="header py-2">
                <h5 className="title">Shopping Cart</h5>
                <span
                  className="icon-close icon-close-popup"
                  data-bs-dismiss="modal"
                />
              </div>
              <div className="wrap">
                <div className="tf-mini-cart-wrap">
                  <div className="tf-mini-cart-main">
                    <div className="tf-mini-cart-sroll">
                      {isCartLoading ? (
                        <div className="p-4 text-center">Loading cart...</div>
                      ) : cartError ? (
                        <div className="p-4 text-center">
                          {cartError}
                          <br />
                          <Link className="btn-line" href="/shop-default-grid">
                            Explore Products
                          </Link>
                        </div>
                      ) : cartProducts.length ? (
                        <div className="tf-mini-cart-items">
                          {cartProducts.map((item) => {
                            const product = item.product || {};
                            const productColor = item.product_color || {};
                            const productSize = item.product_size || {};
                            const imageSrc = getImageUrl(product.image_url)
                            return (
                              <div
                                key={`${item.id}-${item.product_color_id}-${item.product_size_id}`}
                                className="tf-mini-cart-item file-delete"
                              >
                                <div className="tf-mini-cart-image">
                                  <Image
                                    className="lazyload"
                                    alt={product.name || "Product"}
                                    src={imageSrc}
                                    width={600}
                                    height={800}
                                    onError={(e) => {
                                      e.currentTarget.src = fallbackImage;
                                    }}
                                  />
                                </div>
                                <div className="tf-mini-cart-info flex-grow-1">
                                  <div className="mb_12 d-flex align-items-center justify-content-between flex-wrap gap-12">
                                    <div className="text-title">
                                      <Link
                                        href={`/product-detail/${item.product_id}`}
                                        className="link text-line-clamp-1"
                                      >
                                        {product.name || "Unknown Product"}
                                      </Link>
                                    </div>
                                    <div
                                      className="text-button tf-btn-remove remove"
                                      onClick={() => removeItem(item.id)}
                                    >
                                      Remove
                                    </div>
                                  </div>
                                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-12">
                                    <div className="text-secondary-2">
                                      <b>{productSize.name || ""}</b>
                                      {productSize.name && productColor.code ? ' / ': ''}
                                      <b>{productColor.code || ""}</b>
                                    </div>
                                    <div className="d-flex align-items-center gap-2">
                                      <button
                                        onClick={() =>
                                          handleQuantityChange(
                                            item.id,
                                            item.quantity - 1,
                                            item.product_color_id,
                                            item.product_size_id
                                          )
                                        }
                                        disabled={item.quantity <= 1}
                                        className="p-0"
                                      >
                                        -
                                      </button>
                                      {item.quantity} 
                                      <button
                                        onClick={() =>
                                          handleQuantityChange(
                                            item.id,
                                            item.quantity + 1,
                                            item.product_color_id,
                                            item.product_size_id
                                          )
                                        }
                                        className="p-0"
                                      >
                                        +
                                      </button>
                                      
                                      X <CurrencyIcon name={currencyName}/> {parseFloat(item.price).toFixed(2)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="p-4">
                          Your Cart is empty. Start adding favorite products to
                          cart!{" "}
                          <Link className="btn-line" href="/shop-default-grid">
                            Explore Products
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="tf-mini-cart-bottom">
                    <div className="m-3 d-flex item-align-center tf-cart-totals-discounts">
                      <h6 className="tf-totals-total-value">Subtotal: <CurrencyIcon name={currencyName}/> {new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(totalPrice)}</h6>
                    </div>
                    <div className="d-flex item-align-center m-1 gap-3 tf-mini-cart-view-checkout">
                      <Link
                        href={`/view-cart`}
                        className="tf-btn w-100 btn-white radius-4 has-border"
                      >
                        <span className="text">View cart</span>
                      </Link>
                      <button
                        onClick={handleCheckout}
                        className="tf-btn w-100 btn-fill radius-4"
                      >
                        <span className="text">Check Out</span>
                      </button>
                    </div>
                    <div className="text-center">
                      <Link
                        className="link text-btn-uppercase"
                        href={`/shop-default-grid`}
                      >
                        Or continue shopping
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}