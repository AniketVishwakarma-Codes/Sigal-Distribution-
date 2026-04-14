"use client";
import { useContextElement } from "@/context/Context";
import Image from "next/image";
import { useEffect, useState } from "react";
import ColorSelect from "../productDetails/ColorSelect";
import SizeSelect from "../productDetails/SizeSelect";
import QuantitySelect from "../productDetails/QuantitySelect";
import { fetchProducts } from "@/lib/api";

export default function QuickAdd() {
  const [quantity, setQuantity] = useState(1);
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [selectedSizeId, setSelectedSizeId] = useState(null);
  const {
    quickAddItem,
    addProductToCart,
    isAddedToCartProducts,
    addToCompareItem,
    addToWishlist,
    isAddedtoWishlist,
    isAddedtoCompareItem,
    cartProducts,
    updateQuantity,
    selectedCustomerId,
  } = useContextElement();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (quickAddItem) {
        const res = await fetchProducts(null, null, null, null, null, quickAddItem);
        if (res.success && res.data.length > 0) {
          const product = res.data[0];
          setItem(product);
          setSelectedColorId(product.colors?.[0]?.id || null);
          setSelectedSizeId(product.sizes?.[0]?.id || null);
        }
      }
    };
    fetchProduct();
  }, [quickAddItem]);

  useEffect(() => {
    if (typeof window !== "undefined" && quickAddItem) {
      import("bootstrap").then(({ Modal }) => {
        const modalElement = document.getElementById("quickAdd");
        if (modalElement) {
          const modal = new Modal(modalElement, {
            backdrop: true,
            keyboard: true,
          });
          modal.show();

          return () => {
            modal.hide();
            modal.dispose();
          };
        }
      });
    }
  }, [quickAddItem]);

  if (!item || !item.image_url) return null;

  const imageSrc = item.image_url
    ? `${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}/${item.image_url}`
    : "/images/logo/logo.webp";

  return (
    <div className="modal fade modal-quick-add" id="quickAdd">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="header">
            <span
              className="bi bi-x icon-close-popup"
              data-bs-dismiss="modal"
            />
          </div>
          <div>
            <div className="tf-product-info-list">
              <div className="tf-product-info-item">
                <div className="image">
                  <Image
                    alt={item.name || "Product"}
                    src={imageSrc}
                    width={600}
                    height={800}
                    onError={(e) => {
                      e.currentTarget.src = "/images/logo/logo.webp";
                    }}
                  />
                </div>
                <div className="content">
                  <a href={`/product-detail/${item.id}`}>{item.name}</a>
                  <div className="tf-product-info-price">
                    <h5 className="price-on-sale font-2">
                      ${parseFloat(item.price).toFixed(2)}
                    </h5>
                    {item.discount > 0 && (
                      <>
                        <div className="compare-at-price font-2">
                          ${(parseFloat(item.price) / (1 - parseFloat(item.discount))).toFixed(2)}
                        </div>
                        <div className="badges-on-sale text-btn-uppercase">
                          -{Math.round(parseFloat(item.discount) * 100)}%
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="tf-product-info-choose-option">
                <ColorSelect
                  colors={item.colors}
                  selectedColorId={selectedColorId}
                  setSelectedColorId={setSelectedColorId}
                />
                <SizeSelect
                  sizes={item.sizes}
                  selectedSizeId={selectedSizeId}
                  setSelectedSizeId={setSelectedSizeId}
                />
                <div className="tf-product-info-quantity">
                  <div className="title mb_12">Quantity:</div>
                  <QuantitySelect
                    quantity={
                      isAddedToCartProducts(item.id, selectedCustomerId, selectedColorId, selectedSizeId)
                        ? cartProducts.find(
                            (elm) =>
                              elm.id === item.id &&
                              elm.customerId === selectedCustomerId &&
                              elm.product_color_id === selectedColorId &&
                              elm.product_size_id === selectedSizeId
                          )?.quantity || quantity
                        : quantity
                    }
                    setQuantity={(qty) => {
                      if (isAddedToCartProducts(item.id, selectedCustomerId, selectedColorId, selectedSizeId)) {
                        updateQuantity(item.id, qty, selectedCustomerId, selectedColorId, selectedSizeId);
                      } else {
                        setQuantity(qty);
                      }
                    }}
                  />
                </div>
                <div>
                  <div className="tf-product-info-by-btn mb_10">
                    <a
                      className="btn-style-2 flex-grow-1 text-btn-uppercase fw-6 show-shopping-cart"
                      onClick={() =>
                        addProductToCart(
                          item.id,
                          quantity,
                          parseFloat(item.price),
                          true,
                          selectedCustomerId,
                          selectedColorId,
                          selectedSizeId
                        )
                      }
                    >
                      <span>
                        {isAddedToCartProducts(item.id, selectedCustomerId, selectedColorId, selectedSizeId)
                          ? "Already Added"
                          : "Add to cart -"}
                         
                      </span>
                      <span className="tf-qty-price total-price">
                        $
                        {isAddedToCartProducts(item.id, selectedCustomerId, selectedColorId, selectedSizeId)
                          ? (
                              parseFloat(item.price) *
                              (cartProducts.find(
                                (elm) =>
                                  elm.id === item.id &&
                                  elm.customerId === selectedCustomerId &&
                                  elm.product_color_id === selectedColorId &&
                                  elm.product_size_id === selectedSizeId
                              )?.quantity || 1)
                            ).toFixed(2)
                          : (parseFloat(item.price) * quantity).toFixed(2)}
                      </span>
                    </a>
                    <a
                      href="#compare"
                      onClick={() => addToCompareItem(item.id)}
                      data-bs-toggle="offcanvas"
                      aria-controls="compare"
                      className="box-icon hover-tooltip compare btn-icon-action show-compare"
                    >
                      <span className="bi bi-git" />
                      <span className="tooltip text-caption-2">
                        {isAddedtoCompareItem(item.id)
                          ? "Already compared"
                          : "Compare"}
                      </span>
                    </a>
                    <a
                      onClick={() => addToWishlist(item.id)}
                      className="box-icon hover-tooltip text-caption-2 wishlist btn-icon-action"
                    >
                      <span className="bi bi-heart" />
                      <span className="tooltip text-caption-2">
                        {isAddedtoWishlist(item.id)
                          ? "Already Wishlisted"
                          : "Wishlist"}
                      </span>
                    </a>
                  </div>
                  <a href="#" className="btn-style-3 text-btn-uppercase">
                    Buy it now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}