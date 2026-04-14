"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import PropTypes from "prop-types";
import { useRouter } from "next/navigation";
import { openCartModal } from "@/utlis/openCartModal";
import { openWistlistModal } from "@/utlis/openWishlist";
import { useAuth } from "@/context/AuthContext";
import { fetchCart, addToCart, updateCartItem, checkout } from "@/lib/api";

const DataContext = createContext();
export const useContextElement = () => useContext(DataContext);

export default function Context({ children }) {
  const { user, token } = useAuth();
  const router = useRouter();
  const [cartProducts, setCartProducts] = useState([]);
  const [wishList, setWishList] = useState([1, 2, 3]);
  const [compareItem, setCompareItem] = useState([1, 2, 3]);
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [quickAddItem, setQuickAddItem] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [cartError, setCartError] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showForgetPassModal, setShowForgetPassModal] = useState(false);
  const [showCustomerSelectModal, setShowCustomerSelectModal] = useState(false);
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(0);
  const [selectedCustomerName, setSelectedCustomerName] = useState("");

  // Initialize selectedCustomerId and selectedCustomerName from localStorage only on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCustomerId = localStorage.getItem("selectedCustomerId");
      const savedCustomerName = localStorage.getItem("selectedCustomerName");
      setSelectedCustomerId(savedCustomerId ? Number(savedCustomerId) : 0);
      setSelectedCustomerName(savedCustomerName || "");
    }
    setIsMounted(true);
  }, []);

  // Persist selectedCustomerId to localStorage
  useEffect(() => {
    if (isMounted && typeof window !== "undefined") {
      localStorage.setItem("selectedCustomerId", selectedCustomerId);
    }
  }, [selectedCustomerId, isMounted]);

  // Persist selectedCustomerName to localStorage
  useEffect(() => {
    if (isMounted && typeof window !== "undefined") {
      localStorage.setItem("selectedCustomerName", selectedCustomerName);
    }
  }, [selectedCustomerName, isMounted]);

  // Clear selected customer
  const clearSelectedCustomer = () => {
    setSelectedCustomerId(0);
    setSelectedCustomerName("");
  };

  // Calculate total price
  useEffect(() => {
    const subtotal = cartProducts.reduce(
      (acc, item) => acc + (item.quantity * parseFloat(item.price) || 0),
      0
    );
    setTotalPrice(Number(parseFloat(subtotal).toFixed(2)));
  }, [cartProducts]);

  // Sync cart with backend
  useEffect(() => {
    const syncCart = async () => {
      if (!user || !token) {
        console.log("amit syncCart: No user or token, clearing cart");
        setCartProducts([]);
        setIsCartLoading(false);
        setCartError("Please log in to view your cart");
        return;
      }

      const effectiveCustomerId = selectedCustomerId || user.id;
      try {
        setIsCartLoading(true);
        setCartError(null);
        const result = await fetchCart(effectiveCustomerId);
        console.log("fetchCart result:", result);
        const cartData = Array.isArray(result)
          ? result
          : result.success && Array.isArray(result.data)
          ? result.data
          : [];
        if (cartData.length > 0) {
          setCartProducts(cartData);
        } else {
          console.warn("No cart items found in response");
          setCartProducts([]);
          setCartError("No items in cart");
        }
      } catch (error) {
        console.error("Error syncing cart:", error);
        setCartProducts([]);
        setCartError("Network error while loading cart");
      } finally {
        setIsCartLoading(false);
      }
    };
    syncCart();
  }, [user, token, selectedCustomerId]);

  // Retry checkout after login
  useEffect(() => {
    if (user && pendingCheckout) {
      handleCheckout();
      setPendingCheckout(false);
    }
  }, [user, pendingCheckout]);

  const isAddedToCartProducts = useCallback(
    (
      id,
      customerId = selectedCustomerId || (user && user.id),
      product_color_id = null,
      product_size_id = null
    ) =>
      cartProducts.some(
        (item) =>
          item.product_id === id &&
          (item.customer_id || item.user_id || 0) === customerId &&
          (item.product_color_id || null) === product_color_id &&
          (item.product_size_id || null) === product_size_id
      ),
    [cartProducts, selectedCustomerId, user]
  );

  const addProductToCart = useCallback(
    async (
      id,
      qty = 1,
      price,
      isModal = true,
      customerId = selectedCustomerId || (user && user.id),
      product_color_id = null,
      product_size_id = null
    ) => {
      if (!user) {
        setShowLoginModal(true);
        return { success: false, message: "Please log in to add to cart" };
      }

      if (!id) {
  console.error("Invalid product ID", id);
  setCartError("Missing product ID");
  return { success: false, message: "Missing product ID" };
}

// Safely parse price
const parsedPrice = parseFloat(price);
if (isNaN(parsedPrice)) {
  console.error("Invalid price value:", price);
  setCartError("Invalid product price");
  return { success: false, message: "Invalid price value" };
}
const safePrice = Number(parsedPrice.toFixed(2));

const effectiveCustomerId = customerId || user.id;

if (
  !isAddedToCartProducts(
    id,
    effectiveCustomerId,
    product_color_id,
    product_size_id
  )
) {
  try {
    setIsCartLoading(true);
    setCartError(null);          
          const result = await addToCart(
            id,
            qty,
            effectiveCustomerId,
           safePrice,
            
            product_color_id,
            product_size_id
          );
          console.log("addToCart result:", result);
          if (!result.success || typeof result !== "object"|| !result.success) {
            const message = result?.message || "failed to add item to cart";
            console.error("Failed to add to cart:",message);
            setCartError(message);
            return { success: false, message};
          }

          const newItem = result.data;
          const updatedCart = [...cartProducts, newItem];
          setCartProducts(updatedCart);

          if (isModal) {
            openCartModal();
          }
          return { success: true };
        } catch (error) {
          console.error("Error adding to cart:", error);
          setCartError("Network error while adding to cart");
          return { success: false, message: "Network error" };
        } finally {
          setIsCartLoading(false);
        }
      }
      return {
        success: false,
        message: "Item already in cart with same attributes",
      };
    },
    [user, cartProducts, isAddedToCartProducts]
  );

  const updateQuantity = useCallback(
    async (
      cartId,
      qty,
      customerId = selectedCustomerId || (user && user.id),
      product_color_id = null,
      product_size_id = null
    ) => {
      const effectiveCustomerId = customerId || user.id;
      if (
        cartProducts.some(
          (item) =>
            item.id === cartId &&
            (item.customer_id || item.user_id || 0) === effectiveCustomerId &&
            (item.product_color_id || null) === product_color_id &&
            (item.product_size_id || null) === product_size_id
        )
      ) {
        try {
          const updatedCart = cartProducts.map((item) =>
            item.id === cartId &&
            (item.customer_id || item.user_id || 0) === effectiveCustomerId &&
            (item.product_color_id || null) === product_color_id &&
            (item.product_size_id || null) === product_size_id
              ? { ...item, quantity: qty }
              : item
          );
          setCartProducts(updatedCart);

          if (user && token) {
            const result = await updateCartItem(
              cartId,
              qty,
              product_color_id,
              product_size_id
            );
            if (!result.success) {
              console.error("Failed to update cart:", result.message);
              setCartProducts(cartProducts);
            }
          }
        } catch (error) {
          console.error("Error updating cart:", error);
          setCartProducts(cartProducts);
        }
      }
    },
    [user, token, cartProducts]
  );

  const handleCheckout = useCallback(
    async (notes = null) => {
      if (!user) {
        setPendingCheckout(true);
        setShowLoginModal(true);
        return {
          success: false,
          message: "Please log in to proceed with checkout",
        };
      }

      if (!cartProducts.length) {
        console.warn("Cart is empty");
        return { success: false, message: "Cart is empty" };
      }

      const effectiveCustomerId = selectedCustomerId || user.id;
      try {
        const basevalue = cartProducts.reduce(
          (acc, item) => acc + (item.quantity * parseFloat(item.price) || 0),
          0
        );
        const tax = 0; // Adjust based on your tax calculation logic
        const ordervalue = basevalue + tax;
        const totaldiscount = 0; // Adjust if discounts are applied

        const result = await checkout(
          effectiveCustomerId,
          cartProducts,
          Number(parseFloat(basevalue).toFixed(2)),
          Number(parseFloat(ordervalue).toFixed(2)),
          Number(parseFloat(tax).toFixed(2)),
          Number(parseFloat(totaldiscount).toFixed(2)),
          notes
        );
        if (result.success) {
          setCartProducts([]);
          setSelectedCustomerId(0);
          setSelectedCustomerName("");
          router.push(`/order-confirmation/${result.data.orderno}`);
          return { success: true, data: result.data };
        }
        console.error("Checkout failed:", result.message);
        return { success: false, message: result.message };
      } catch (error) {
        console.error("Checkout error:", error);
        return { success: false, message: "Network error" };
      }
    },
    [user, cartProducts, selectedCustomerId, router]
  );

  const addToWishlist = useCallback(
    (id) => {
      if (!wishList.includes(id)) {
        setWishList((pre) => [...pre, id]);
        openWistlistModal();
      }
    },
    [wishList]
  );

  const removeFromWishlist = useCallback(
    (id) => {
      setWishList((pre) => pre.filter((elm) => elm !== id));
    },
    [wishList]
  );

  const addToCompareItem = useCallback(
    (id) => {
      if (!compareItem.includes(id)) {
        setCompareItem((pre) => [...pre, id]);
      }
    },
    [compareItem]
  );

  const removeFromCompareItem = useCallback(
    (id) => {
      setCompareItem((pre) => pre.filter((elm) => elm !== id));
    },
    [compareItem]
  );

  const isAddedtoWishlist = useCallback(
    (id) => wishList.includes(id),
    [wishList]
  );
  const isAddedtoCompareItem = useCallback(
    (id) => compareItem.includes(id),
    [compareItem]
  );

  useEffect(() => {
    if (isMounted && typeof window !== "undefined") {
      localStorage.setItem("wishlist", JSON.stringify(wishList));
    }
  }, [wishList, isMounted]);

  const contextElement = {
    cartProducts,
    setCartProducts,
    totalPrice,
    addProductToCart,
    isAddedToCartProducts,
    removeFromWishlist,
    addToWishlist,
    isAddedtoWishlist,
    quickViewItem,
    setQuickViewItem,
    quickAddItem,
    setQuickAddItem,
    addToCompareItem,
    isAddedtoCompareItem,
    removeFromCompareItem,
    compareItem,
    setCompareItem,
    updateQuantity,
    checkout: handleCheckout,
    showLoginModal,
    setShowLoginModal,
    showCustomerSelectModal,
    setShowCustomerSelectModal,
    showRegisterModal,
    setShowRegisterModal,
    showForgetPassModal,
    setShowForgetPassModal,
    selectedCustomerId,
    setSelectedCustomerId,
    selectedCustomerName,
    setSelectedCustomerName,
    clearSelectedCustomer,
    isCartLoading,
    cartError,
    isMounted,
  };

  return (
    <DataContext.Provider value={contextElement}>
      {children}
    </DataContext.Provider>
  );
}

Context.propTypes = {
  children: PropTypes.node.isRequired,
};
