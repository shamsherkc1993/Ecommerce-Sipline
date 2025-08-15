import React from "react";
import { Button } from "react-bootstrap";

const Btn = () => {
  const btnName = "sliderBtn";
  const cartBtnStyle = {
    backgroundColor: "#a84545",
    border: "none",
    padding: "15px",
  };
  const viewallBtnStyle = {
    backgroundColor: "#fff",
    color: "#000",
    border: "1px solid #000",
    padding: "15px",
  };

  return (
    <>
      {btnName === "sliderBtn" ? (
        <Button variant="primary">Buy Now</Button>
      ) : btnName === "viewall" ? (
        <Button variant="danger" style={viewallBtnStyle}>
          View all
        </Button>
      ) : (
        <Button variant="primary" style={cartBtnStyle}>
          Add to cart
        </Button>
      )}
    </>
  );
};

export default Btn;
