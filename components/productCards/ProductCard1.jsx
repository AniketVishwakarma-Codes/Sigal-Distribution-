"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CountdownTimer from "../common/Countdown";
import { useContextElement } from "@/context/Context";
import { getImageUrl } from "@/utlis/imageUrlUtils";
import CurrencyIcon from "../common/CurrencyIcon";

export default function ProductCard1({
  product,
  gridClass = "",
  parentClass = "card-product wow fadeInUp",
  isNotImageRatio = false,
  radiusClass = "",
}) {
  const fallbackImage = "/images/logo/logo.webp";

  const getSafeImage = (img) => {
    if (img && img.trim() !== "") {
      return getImageUrl(img);
    }
    return fallbackImage;
  };

  const [currentImage, setCurrentImage] = useState(getSafeImage(product.image_url));
  const [selectedColorId, setSelectedColorId] = useState(product.colors?.[0]?.id || null);
  const [selectedSizeId, setSelectedSizeId] = useState(product.sizes?.[0]?.id || null);
  const [quantity, setQuantity] = useState(1);
  const safeImgHover = getSafeImage(product.large_image_url);

  const {
    setQuickAddItem,
    addToWishlist,
    isAddedtoWishlist,
    addToCompareItem,
    isAddedtoCompareItem,
    setQuickViewItem,
    addProductToCart,
    isAddedToCartProducts,
    selectedCustomerId,
  } = useContextElement();

  useEffect(() => {
    setCurrentImage(getSafeImage(product.image_url));
    setSelectedColorId(product.colors?.[0]?.id || null);
    setSelectedSizeId(product.sizes?.[0]?.id || null);
  }, [product]);

  const handleAddToCart = () => {
    addProductToCart(
      product.id,
      quantity,
      parseFloat(product.price),
      true,
      selectedCustomerId,
      selectedColorId,
      selectedSizeId
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    setQuickViewItem(product);
    if (typeof window !== "undefined") {
      import("bootstrap").then(({ Modal }) => {
        const modalElement = document.getElementById("quickView");
        if (modalElement) {
          const modal = new Modal(modalElement, {
            backdrop: true,
            keyboard: true,
          });
          modal.show();
        }
      });
    }
  };

  const oldPrice = product.discount && parseFloat(product.price) / (1 - parseFloat(product.discount));

  return (
    <div
      className={`${parentClass} ${gridClass} ${
        product.discount ? "on-sale" : ""
      } ${product.sizes ? "card-product-size" : ""} border border-gray rounded`}
    >
      <div
        className={`card-product-wrapper ${
          isNotImageRatio ? "aspect-ratio-0" : ""
        } ${radiusClass} `}
      >
        <Link href={`/product/${product.slug}`} className="product-img">
          {currentImage && (
            <Image
              className="lazyload p-2"
              src={safeImgHover}
              alt={product.name}
              width={400}
              height={400}
              quality={100}
              onError={() => setCurrentImage(fallbackImage)}
            />
          )}
          <Image
            className="lazyload img-hover p-2"
            src={safeImgHover}
            alt={product.name}
            width={1000}
            height={1000}
            quality={100}
            onError={(e) => {
              e.currentTarget.src = fallbackImage;
            }}
          />
        </Link>

        {product.sizes && (
          <div className="variant-wrap size-list">
            <ul className="variant-box">
              {product.sizes.map((size) => (
                <li
                  key={size.id}
                  className={`size-item ${selectedSizeId === size.id ? "active" : ""}`}
                  onClick={() => setSelectedSizeId(size.id)}
                >
                  {size.name}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="list-product-btn">
          <a
            onClick={handleQuickView}
            data-bs-target="#quickView"
            className="box-icon quickview tf-btn-loading"
          >
            <span className="icon icon-eye" />
            <span className="tooltip">Quick View</span>
          </a>
        </div>

        <div className="list-btn-main">
          <div className="cart-options">
            <div className="quantity-selector">
              <label htmlFor={`qty-${product.id}`} className="sr-only">
                Quantity
              </label>
              <input
                type="number"
                id={`qty-${product.id}`}
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="form-control"
              />
            </div>
            {product.sizes && product.sizes.length > 0 && (
              <div className="size-selector">
                <label htmlFor={`size-${product.id}`} className="sr-only">
                  Size
                </label>
                <select
                  id={`size-${product.id}`}
                  value={selectedSizeId || ""}
                  onChange={(e) => setSelectedSizeId(Number(e.target.value))}
                  className="form-select"
                >
                  {product.sizes.map((size) => (
                    <option key={size.id} value={size.id}>
                      {size.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          {product.addToCart === "Quick Add" ? (
            <a
              className="btn-main-product"
              onClick={() => setQuickAddItem(product.id)}
              data-bs-target="#quickAdd"
            >
              Quick Add
            </a>
          ) : (
            <a
              className="btn-main-product"
              onClick={handleAddToCart}
            >
              {isAddedToCartProducts(product.id, selectedCustomerId, selectedColorId, selectedSizeId)
                ? "Already Added"
                : "ADD TO CART"}
            </a>
          )}
        </div>
      </div>

      <div className="card-product-info p-2 border-top bg-beige-2">
        <Link href={`/product/${product.slug}`} className="text-decoration-none text-dark">
          <div className="text-center text-theme">{product.name}</div>
          <div className="d-flex justify-content-between align-items-center">
            <span className="fs-6 fw-medium">{product.code}</span>
            <span className="d-flex align-items-center gap-1 fs-6 fw-bold">
              {product.currencies && (
                <>
                  <CurrencyIcon name={product.currencies.name} />
                </>
              )}
              {parseFloat(product.price).toFixed(2)}
            </span>
          </div>
        </Link>

        {product.colors && product.colors.length > 0 && (
          <ul className="list-color-product">
            {product.colors.map((color) => {
              const safeColorImage = getSafeImage(color.image_url);

              return (
                <li
                  key={color.id}
                  className={`list-color-item color-swatch ${
                    selectedColorId === color.id ? "active" : ""
                  }`}
                  onMouseOver={() => {
                    setCurrentImage(safeColorImage);
                    setSelectedColorId(color.id);
                  }}
                >
                  <span className="tooltip">{color.name}</span>
                  <Image
                    className="swatch-image"
                    src={safeColorImage}
                    alt={color.name}
                    width={30}
                    height={30}
                    onError={(e) => {
                      e.currentTarget.src = fallbackImage;
                    }}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}