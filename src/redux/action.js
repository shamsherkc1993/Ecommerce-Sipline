import { ADD_TO_CART, EMPTY_CART, REMOVE_TO_CART } from "./constant";

export const addToCart = (data) => {
  console.log("action called from add", data);
  return {
    type: ADD_TO_CART,
    data: data,
  };
};

export const removeToCart = (data) => {
  console.log("action called from remove", data);
  return {
    type: REMOVE_TO_CART,
    data: data,
  };
};

export const emptyCart = () => {
  console.log("action called from remove");
  return {
    type: EMPTY_CART,
  };
};
