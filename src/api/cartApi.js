import axiosInstance from './axiosInstance';

export const addToCart = async (productId, quantity) => {
  const response = await axiosInstance.post('/cart', { productId, quantity });
  return response.data;
};

export const getCart = async () => {
  const response = await axiosInstance.get('/cart');
  return response.data;
};

export const updateCartItem = async (cartItemId, quantity) => {
  const response = await axiosInstance.put(`/cart/${cartItemId}`, { quantity });
  return response.data;
};

export const removeCartItem = async (cartItemId) => {
  await axiosInstance.delete(`/cart/${cartItemId}`);
};