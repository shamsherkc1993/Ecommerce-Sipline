import { PRODUCT_LIST, SET_PRODUCT_LIST } from "./constant";

export const productListing = () => {
  console.log("action called from productlisting");
  return {
    type: PRODUCT_LIST,
  };
};

// export const setProductListing = (data) => {
//   console.log("action called from productlisting");
//   return {
//     type: SET_PRODUCT_LIST,
//     data: data,
//   };
// };
