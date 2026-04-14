import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to add auth token to requests
api.interceptors.request.use((config) => {
  // Only access localStorage in the browser
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Centralized error handler
const handleError = (error) => {
  const message =
    error.response?.data?.message ||
    error.message ||
    "An unexpected error occurred";
  return { success: false, message };
};

export const fetchCategories = async () => {
  try {
    const response = await api.get('/categories');
    return { success: true, data: response.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchBrands = async () => {
  try {
    const response = await api.get('/brands');
    return { success: true, data: response.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchSeasons = async (brandId = null) => {
  try {
    const response = await api.get('/seasons', {
      params: brandId ? { brand: brandId } : {},
    });
    return { success: true, data: response.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchCollections = async (brandId = null, seasonId = null) => {
  try {
    const response = await api.get('/collections', {
      params: {
        ...(brandId && { brand: brandId }),
        ...(seasonId && { season: seasonId }),
      },
    });
    return { success: true, data: response.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchCategoriesByFilters = async (brandId = null, seasonId = null, collectionId = null) => {
  try {
    const response = await api.get('/categories', {
      params: {
        ...(brandId && { brand: brandId }),
        ...(seasonId && { season: seasonId }),
        ...(collectionId && { collection: collectionId }),
      },
    });
    return { success: true, data: response.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchProducts = async (
  brandId = null,
  seasonId = null,
  collectionId = null,
  categoryId = null,
  search = '',
  id = null,
  page = 1,
  limit = 100,
  slug = null
) => {
  try {
    const response = await api.get('/products', {
      params: {
        ...(brandId && { brand: brandId }),
        ...(seasonId && { season: seasonId }),
        ...(collectionId && { collection: collectionId }),
        ...(categoryId && { category: categoryId }),
        ...(id && { id }),
        ...(search && { name: `LIKE(${search})` }),
        page,
        limit: `${(page - 1) * limit}:${limit}`, 
        ...(slug && { slug }),
      },
    });
    return { 
      success: true, 
      data: response.data?.data || [], 
      meta: {
        total: response.data.total || 0,
        current_page: response.data.current_page || page,
        per_page: response.data.per_page || limit,
        last_page: response.data.last_page || 1,
      }
    };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchProductInSearch = async (
  search = '',
  page = 1,
  limit = 12,
  searchBy = 'name' // 'name' or 'code'
) => {
  try {
    const response = await api.get('/products', {
      params: {
        ...(search && searchBy === 'name' && { name: `LIKE(${search})` }),
        ...(search && searchBy === 'code' && { code: `LIKE(${search})` }),
        limit: `${(page - 1) * limit}:${limit}`, // offset:limit format
        page,
      },
    });

    return {
      success: true,
      data: response.data?.data || [],
      meta: {
        total: response.data.total || 0,
        current_page: response.data.current_page || page,
        per_page: response.data.per_page || limit,
        last_page: response.data.last_page || 1,
      },
    };
  } catch (error) {
    return handleError(error);
  }
};


export const fetchProduct = async (productId = null, productname = null) => {
  try {
    const response = await api.get('/products', {
      params: {
        ...(productId && { id: productId }),
        ...(productname && { slug: productname }),
      }
    });
    console.log(response, "response");
    return {
      success: true, 
      data: response.data.data || [], 
    };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchProductBySlug = async (slug = null) => {
  try {
    const response = await api.get(`/productbyslug/${slug}`);
    console.log(response, "response");
    return {
      success: true, 
      data: response.data || [], 
    };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchProductsByCategory = async (
  brandId = null,
  seasonId = null,
  collectionId = null,
  search = '',
  page = 1,
  limit = 100
) => {
  try {
    const response = await api.get('/products-by-category', {
      params: {
        ...(brandId && { brand: brandId }),
        ...(seasonId && { season: seasonId }),
        ...(collectionId && { collection: collectionId }),
        ...(search && { name: `LIKE(${search})` }),
        page,
        limit: `${(page - 1) * limit}:${limit}`,
      },
    });
    return { 
      success: true, 
      data: response.data?.data || [], 
      meta: {
        total: response.data.total || 0,
        current_page: response.data.current_page || page,
        per_page: response.data.per_page || limit,
        last_page: response.data.last_page || 1,
      }
    };
  } catch (error) {
    return handleError(error);
  }
};

export const login = async (email, password) => {
  try {
    const response = await api.post('login', {
      email,
      password,
    });
    console.log("Login API response:", response.data); // Debug
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post('register', userData);
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const forgotPassword = async (email) => {
  try {
    const response = await api.post('forgot-password', {
      email,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const searchProducts = async (query) => {
  try {
    const response = await api.get('global-search', {
      params: { q: query },
    });
    return { success: true, data: response.data.products || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchCart = async (userId) => {
  try {
    const response = await api.get(`carts?user_id=${userId}`);
    return { success: true, data: response.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const addToCart = async (productId, quantity, customerId = 0, price, product_color_id = null, product_size_id = null) => {
  try {
    const response = await api.post('carts', {
      product_id: productId,
      quantity,
      customer_id: customerId || null,
      price,
      product_color_id: product_color_id,
      product_size_id: product_size_id,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const updateCartItem = async (cartId, quantity, product_color_id = null, product_size_id = null) => {
  try {
    const response = await api.put(`carts/${cartId}`, {
      quantity,
      product_color_id,
      product_size_id,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const removeCartItem = async (cartId) => {
  try {
    const response = await api.delete(`carts/${cartId}`);
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const checkout = async (customerId, cartItems, basevalue, ordervalue, tax = 0, totaldiscount = 0, notes = null) => {
  try {
    const items = cartItems.map(item => ({
      productid: item.product_id,
      productname: item.product?.name || 'Unknown Product',
      productcolorid: item.product_color_id || null,
      productsizeid: item.product_size_id || null,
      price: Number(parseFloat(item.price).toFixed(2)),
      quantity: item.quantity,
    }));

    const response = await api.post('checkout', {
      items,
      user_id: customerId,
      basevalue: Number(parseFloat(basevalue).toFixed(2)),
      ordervalue: Number(parseFloat(ordervalue).toFixed(2)),
      tax: Number(parseFloat(tax).toFixed(2)),
      totaldiscount: Number(parseFloat(totaldiscount).toFixed(2)),
      notes,
    });

    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const addCartNote = async (note) => {
  try {
    const response = await api.post('cart-note', {
      note,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const addCartCoupon = async (couponCode) => {
  try {
    const response = await api.post('couponcode', {
      coupon_code: couponCode,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const estimateShipping = async (country, state, postalCode) => {
  try {
    const response = await api.post('estimateshipping', {
      country,
      state,
      postal_code: postalCode,
    });
    return { success: true, data: response.data };
  } catch (error) {
    return handleError(error);
  }
};

export const getCustomers = async () => {
  try {
    const response = await api.get("/users");
    const data = response.data;
    console.log("getCustomers response:", data); // Debug
    if (response.status === 200) {
      return { success: true, data: data || [] }; // [{ id, name }, ...]
    }
    return { success: false, message: data.message || "Failed to fetch customers" };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchOrder = async (orderId) => {
  try {
    const response = await api.get(`/orders/${orderId}`);
    return { success: true, data: response.data || {} };
  } catch (error) {
    return handleError(error);
  }
};

export const fetchOrderDetails = async (orderId) => {
  try {
    const response = await api.get(`/order-details/${orderId}`);
    return { success: true, data: response.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export const searchOrders = async (query) => {
  try {
    const response = await api.get('orders', {
      params: { orderno: query },
    });
    return { success: true, data: response.data.data || [] };
  } catch (error) {
    return handleError(error);
  }
};

export default api;