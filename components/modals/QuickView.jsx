"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useContextElement } from "@/context/Context";
import Grid5 from "../common/Grid5";
import ColorSelect from "../productDetails/ColorSelect";
import SizeSelect from "../productDetails/SizeSelect";
import QuantitySelect from "../productDetails/QuantitySelect";
import { openCartModal } from "@/utlis/openCartModal";
import { getImageUrl } from "@/utlis/imageUrlUtils";
import CurrencyIcon from "../common/CurrencyIcon";
export default function QuickView() {
  const {
    quickViewItem,
    addProductToCart,
    isAddedToCartProducts,
    cartProducts,
    updateQuantity,
    selectedCustomerId,
  } = useContextElement();
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSizeId, setSelectedSizeId] = useState(null);

  useEffect(() => {
    if (quickViewItem) {
      setSelectedColorId(quickViewItem.colors?.[0]?.id || null);
      setSelectedSizeId(quickViewItem.sizes?.[0]?.id || null);
      setQuantity(1);
    }
  }, [quickViewItem]);

  if (!quickViewItem || !quickViewItem.image_url) {
    return null;
  }


  const imageSrc = getImageUrl(quickViewItem.large_image_url)
  const oldPrice = quickViewItem.discount && parseFloat(quickViewItem.price) / (1 - parseFloat(quickViewItem.discount));
  const currencyName = quickViewItem?.currencies?.name || "USD";


  return (
    <div className="modal fade modal-quick-view" id="quickView">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content p-3">
          <span className="bi bi-x icon-close-popup" data-bs-dismiss="modal" />
          <div className="tf-product-media-wrap">
            <Grid5
              firstItem={imageSrc}
              activeColorId={selectedColorId}
              setActiveColorId={setSelectedColorId}
              colors={quickViewItem.colors}
            />
          </div>
          <div className="tf-product-info-wrap">
            <div className="tf-product-info-list">
              <div className="tf-product-info-title">
                <h5>
                  <Link href={`/product-detail/${quickViewItem.id}`}>
                    {quickViewItem.name}
                  </Link>
                </h5>
              </div>
              <div className="tf-product-info-price">
                <h6 className="price-on-sale font-2">
                  <CurrencyIcon name={currencyName}/> {parseFloat(quickViewItem.price).toFixed(2)}
                </h6>
              </div>
              <div className="tf-product-info-description">
                <p>{quickViewItem.description}</p>
              </div>
              <div className="tf-product-info-variant">
                <div className="mb-3">
                  <ColorSelect
                    colors={quickViewItem.colors}
                    selectedColorId={selectedColorId}
                    setSelectedColorId={setSelectedColorId}
                  />
                </div>
                <div className="mb-3">
                  <SizeSelect
                    sizes={quickViewItem.sizes}
                    selectedSizeId={selectedSizeId}
                    setSelectedSizeId={setSelectedSizeId}
                  />
                </div>
                <div className="mb-3">
                  <div className="title mb_12">Quantity:</div>
                  <QuantitySelect
                    quantity={
                      isAddedToCartProducts(quickViewItem.id, selectedCustomerId, selectedColorId, selectedSizeId)
                        ? cartProducts.find(
                            (elm) =>
                              elm.id === quickViewItem.id &&
                              elm.customerId === selectedCustomerId &&
                              elm.product_color_id === selectedColorId &&
                              elm.product_size_id === selectedSizeId
                          )?.quantity || quantity
                        : quantity
                    }
                    setQuantity={(qty) => {
                      if (isAddedToCartProducts(quickViewItem.id, selectedCustomerId, selectedColorId, selectedSizeId)) {
                        updateQuantity(quickViewItem.id, qty, selectedCustomerId, selectedColorId, selectedSizeId);
                      } else {
                        setQuantity(qty);
                      }
                    }}
                  />
                </div>
              </div>
              <div className="tf-product-info-by-btn">
                <button
                  className="btn-style-2 text-btn-uppercase show-shopping-cart"
                  onClick={() => {
                    addProductToCart(
                      quickViewItem.id,
                      quantity,
                      parseFloat(quickViewItem.price),
                      true,
                      selectedCustomerId,
                      selectedColorId,
                      selectedSizeId
                    ).then((result) => {
                      if (result.success) {
                        openCartModal();
                      }
                    });
                  }}
                  disabled={isAddedToCartProducts(quickViewItem.id, selectedCustomerId, selectedColorId, selectedSizeId)}
                >
                  <span>
                    {isAddedToCartProducts(quickViewItem.id, selectedCustomerId, selectedColorId, selectedSizeId)
                      ? "Already Added"
                      : "Add to cart"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}