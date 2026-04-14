"use client";
import React, { useState } from "react";
import Slider1 from "../sliders/Slider1";
import ColorSelect from "../ColorSelect";
import SizeSelect from "../SizeSelect";
import QuantitySelect from "../QuantitySelect";
import { getImageUrl } from "@/utlis/imageUrlUtils";
import { useContextElement } from "@/context/Context";
import ProductStikyBottom from "../ProductStikyBottom";
import CurrencyIcon from "@/components/common/CurrencyIcon";

export default function Details1({ product }) {
  const [activeColor, setActiveColor] = useState("gray");
  const [localQuantity, setLocalQuantity] = useState(1);

  const {
    addProductToCart,
    isAddedToCartProducts,
    addToWishlist,
    isAddedtoWishlist,
    isAddedtoCompareItem,
    addToCompareItem,
    cartProducts,
    updateQuantity,
  } = useContextElement();

  const formatPrice = (value) => {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? "0.00" : parsed.toFixed(2);
  };

  const cartItem = cartProducts.find((item) => item.id === product.id);
  const finalQuantity = cartItem?.quantity ?? localQuantity;

  return (
    <section className="flat-spacing">
      <div className="tf-main-product section-image-zoom">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="tf-product-media-wrap sticky-top">
                <Slider1
                  setActiveColor={setActiveColor}
                  activeColor={activeColor}
                  firstItem={getImageUrl(product.image_url)}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="tf-product-info-wrap position-relative mw-100p-hidden">
                <div className="tf-zoom-main" />
                <div className="tf-product-info-list other-image-zoom">
                  <div className="tf-product-info-heading">
                    <div className="tf-product-info-name">
                      <div className="text text-btn-uppercase">{product.name}</div>
                      <div className="text text-dark">{product.code}</div>
                      <h3 className="name">{product.title}</h3>
                    </div>

                    <div className="tf-product-info-desc">
                      <div className="tf-product-info-price">
                        <h5 className="price-on-sale font-2">
                          <CurrencyIcon name={product.currencies.name} />{" "}
                          {formatPrice(product.price)}
                        </h5>
                        {product.oldPrice && (
                          <>
                            <div className="compare-at-price font-2">
                              ${formatPrice(product.oldPrice)}
                            </div>
                            <div className="badges-on-sale text-btn-uppercase">
                              -25%
                            </div>
                          </>
                        )}
                      </div>
                      <p>{product.description}</p>
                    </div>
                  </div>

                  <div className="tf-product-info-choose-option">
                    <ColorSelect
                      setActiveColor={setActiveColor}
                      activeColor={activeColor}
                    />
                    <SizeSelect />

                    <div className="tf-product-info-quantity">
                      <div className="title mb_12">Quantity:</div>
                      <QuantitySelect
                        quantity={finalQuantity}
                        setQuantity={(qty) => {
                          if (isAddedToCartProducts(product.id)) {
                            updateQuantity(product.id, qty);
                          } else {
                            setLocalQuantity(qty);
                          }
                        }}
                      />
                    </div>

                    <div className="tf-product-info-by-btn mb_10">
                      <a
                        onClick={() => {
                          if (!product?.price || isNaN(product.price)) {
                            alert("Price is missing or invalid.");
                            console.error("Missing or invalid price", product);
                            return;
                          }
                          addProductToCart(product.id, finalQuantity, product.price);
                        }}
                        className="btn-style-2 flex-grow-1 text-btn-uppercase fw-6 btn-add-to-cart"
                      >
                        <span>
                          {isAddedToCartProducts(product.id)
                            ? <>Already Added&nbsp;</>
                            : <>Add to cart -&nbsp;</>}

                        </span>
                        <span className="tf-qty-price total-price">
                          <CurrencyIcon name={product.currencies.name} />
                          {(product.price * finalQuantity).toFixed(2)}
                        </span>
                      </a>

                      <a
                        href="#compare"
                        data-bs-toggle="offcanvas"
                        aria-controls="compare"
                        onClick={() => addToCompareItem(product.id)}
                        className="box-icon hover-tooltip compare btn-icon-action"
                      >
                        <span className="icon icon-gitDiff" />
                        <span className="tooltip text-caption-2">
                          {isAddedtoCompareItem(product.id)
                            ? "Already compared"
                            : "Compare"}
                        </span>
                      </a>

                      <a
                        onClick={() => addToWishlist(product.id)}
                        className="box-icon hover-tooltip text-caption-2 wishlist btn-icon-action"
                      >
                        <span className="icon icon-heart" />
                        <span className="tooltip text-caption-2">
                          {isAddedtoWishlist(product.id)
                            ? "Already Wishlisted"
                            : "Wishlist"}
                        </span>
                      </a>
                    </div>

                    <div className="tf-product-info-help">
                      <div className="tf-product-info-extra-link">
                        <a
                          href="#delivery_return"
                          data-bs-toggle="modal"
                          className="tf-product-extra-icon"
                        >
                          <div className="icon">
                            <i className="icon-shipping" />
                          </div>
                          <p className="text-caption-1">Delivery & Return</p>
                        </a>

                        <a
                          href="#ask_question"
                          data-bs-toggle="modal"
                          className="tf-product-extra-icon"
                        >
                          <div className="icon">
                            <i className="icon-question" />
                          </div>
                          <p className="text-caption-1">Ask A Question</p>
                        </a>

                        <a
                          href="#share_social"
                          data-bs-toggle="modal"
                          className="tf-product-extra-icon"
                        >
                          <div className="icon">
                            <i className="icon-share" />
                          </div>
                          <p className="text-caption-1">Share</p>
                        </a>
                      </div>
                    </div>

                    <ul className="tf-product-info-sku">
                      <li>
                        <p className="text-caption-1">Brand:</p>
                        <p className="text-caption-1 text-1">{product.brands.name}</p>
                      </li>
                      <li>
                        <p className="text-caption-1">Season:</p>
                        <p className="text-caption-1 text-1">{product.seasons.name}</p>
                      </li>
                      <li>
                        <p className="text-caption-1">Collection:</p>
                        <p className="text-caption-1 text-1">{product.collections.name}</p>
                      </li>
                      <li>
                        <p className="text-caption-1">Categories:</p>
                        <p className="text-caption-1">
                          <a href="#" className="text-1 link">
                            {product.categories.name}
                          </a>
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProductStikyBottom />
    </section>
  );
}
