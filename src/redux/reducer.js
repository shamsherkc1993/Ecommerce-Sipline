import { ADD_TO_CART, EMPTY_CART, REMOVE_TO_CART } from "./constant";

export const cartData = (data = [], action) => {
  switch (action.type) {
    case ADD_TO_CART:
      console.log("reducer called add", action);
      return [action.data, ...data];

    case REMOVE_TO_CART:
      console.log("reducer called remove from cart", action);
      //   data.length = data.length - 1;
      const remainingItem = data.filter((item) => item.id !== action.data);
      //   console.log("remainingItem", remainingItem);

      return [...remainingItem];

    case EMPTY_CART:
      console.log("reducer called empty", action);
      data = [];
      return [...data];

    default:
      return data;
  }
};
