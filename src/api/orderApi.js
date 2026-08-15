import axiosInstance from './axiosInstance';

export const placeOrder = async () => {
  const response = await axiosInstance.post('/orders');
  return response.data;
};

export const getOrderHistory = async () => {
  const response = await axiosInstance.get('/orders');
  return response.data;
};