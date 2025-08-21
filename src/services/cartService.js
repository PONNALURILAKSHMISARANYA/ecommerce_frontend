import axios from "axios";

const CART_API_URL = "http://localhost:9090/back1/api/cart";

// Add product to cart
export const addToCart = async (userId, productId) => {
  try {
    const response = await axios.post(`${CART_API_URL}/add`, {
      userId,
      productId,
      quantity: 1,
    });
    return response.data;
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
};

// Get all cart items for a user
export const getCartItems = async (userId) => {
  try {
    const response = await axios.get(`${CART_API_URL}/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart items:", error);
    return [];
  }
};

// Clear all items from cart
export const clearCart = async (userId) => {
  try {
    const response = await axios.delete(`${CART_API_URL}/clear/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error clearing cart:", error);
    throw error;
  }
};

// Remove single item from cart
export const removeCartItem = async (cartItemId) => {
  try {
    const response = await axios.delete(`${CART_API_URL}/remove/${cartItemId}`);
    return response.data;
  } catch (error) {
    console.error("Error removing item from cart:", error);
    throw error;
  }
};
