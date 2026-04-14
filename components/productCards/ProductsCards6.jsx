"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useContextElement } from "@/context/Context";
import { getImageUrl } from "@/utlis/imageUrlUtils";

export default function ProductsCards6({ product }) {
  const [currentImage, setCurrentImage] = useState(`${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}/${product.image_url}`);
  const [selectedColorId, setSelectedColorId] = useState(product.colors?.[0]?.id || null);
  const [selectedSizeId, setSelectedSizeId] = useState(product.sizes?.[0]?.id || null);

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
    setCurrentImage(getImageUrl(product.image_url));
    setSelectedColorId(product.colors?.[0]?.id || null);
    setSelectedSizeId(product.sizes?.[0]?.id || null);
  }, [product]);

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
      className="card-product style-list"
      data-availability="In stock"
      data-brand={product.brand}
    >
      <div className="card-product-wrapper">
        <Link href={`/product-detail/${product.id}`} className="product-img">
          <Image
            className="lazyload img-product"
            src={currentImage}
            alt={product.name}
            width={600}
            height={800}
            onError={(e) => {
              e.currentTarget.src = "/images/logo/logo.webp";
            }}
          />
          <Image
            className="lazyload img-hover"
            src={getImageUrl(product.large_image_url)}
            alt={product.name}
            width={600}
            height={800}
            onError={(e) => {
              e.currentTarget.src = "/images/logo/logo.webp";
            }}
          />
        </Link>
        {product.discount && (
          <div className="on-sale-wrap">
            <span className="on-sale-item">-{Math.round(parseFloat(product.discount) * 100)}%</span>
          </div>
        )}
      </div>
      <div className="card-product-info">
        <Link href={`/product-detail/${product.id}`} className="title link">
          {product.name}
        </Link>
        <span className="price current-price">
          {oldPrice && (
            <span className="old-price">${oldPrice.toFixed(2)}</span>
          )}{" "}
          ${parseFloat(product.price).toFixed(2)}
        </span>
        <p className="description text-secondary text-line-clamp-2">
          {product.description}
        </p>
        <div className="variant-wrap-list">
          {product.colors && (
            <ul className="list-color-product">
              {product.colors.map((color) => (
                <li
                  key={color.id}
                  className={`list-color-item color-swatch ${
                    currentImage === `${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}/${color.image_url}` ? "active" : ""
                  } `}
                  onMouseOver={() => {
                    setCurrentImage(`${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}/${color.image_url}`);
                    setSelectedColorId(color.id);
                  }}
                >
                  <span className="tooltip">{color.name}</span>
                  <Image
                    className="swatch-image"
                    src={getImageUrl(color.image_url)}
                    alt={color.name}
                    width={30}
                    height={30}
                    onError={(e) => {
                      e.currentTarget.src = "/images/logo/logo.webp";
                    }}
                  />
                </li>
              ))}
            </ul>
          )}
          {product.sizes && (
            <div className="size-box list-product-btn">
              {product.sizes.map((size) => (
                <span
                  key={size.id}
                  className={`size-item box-icon ${selectedSizeId === size.id ? "active" : ""}`}
                  onClick={() => setSelectedSizeId(size.id)}
                >
                  {size.name}
                </span>
              ))}
            </div>
          )}
          <div className="list-product-btn">
            <a
              onClick={() =>
                addProductToCart(
                  product.id,
                  1,
                  parseFloat(product.price),
                  true,
                  selectedCustomerId,
                  selectedColorId,
                  selectedSizeId
                )
              }
              className="btn-main-product"
            >
              {isAddedToCartProducts(product.id, selectedCustomerId, selectedColorId, selectedSizeId)
                ? "Already Added"
                : "Add To cart"}
            </a>
            <a
              onClick={() => addToWishlist(product.id)}
              className="box-icon wishlist btn-icon-action"
            >
              <span className="bi bi-heart" />
              <span className="tooltip">
                {isAddedtoWishlist(product.id)
                  ? "Already Wishlisted"
                  : "Wishlist"}
              </span>
            </a>
            <a
              href="#compare"
              data-bs-toggle="offcanvas"
              aria-controls="compare"
              onClick={() => addToCompareItem(product.id)}
              className="box-icon compare btn-icon-action"
            >
              <span className="bi bi-git" />
              <span className="tooltip">
                {isAddedtoCompareItem(product.id)
                  ? "Already compared"
                  : "Compare"}
              </span>
            </a>
            <a
              onClick={handleQuickView}
              data-bs-target="#quickView"
              className="box-icon quickview tf-btn-loading"
            >
              <span className="bi bi-eye" />
              <span className="tooltip">Quick View</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}