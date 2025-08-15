import React, { useEffect } from "react";
import "./Shop.css";
import { useDispatch, useSelector } from "react-redux";
import { productListing } from "../../redux/productAction";
import { addToCart, removeToCart } from "../../redux/action";
import { Button, ButtonGroup, Row } from "react-bootstrap";
import { Link } from "react-router";
import Col from "react-bootstrap/Col";
const Shop = () => {
  const result = useSelector((state) => state.productData);
  console.log("result in main from saga", result);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(productListing());
  }, []);
  return (
    <div className="mainShop">
      <p>All Products</p>
      <div className="product-container">
        <Row className="productRow">
          {result.map((item) => (
            <Col md={4} className="mainCol" key={item.id}>
              <img src={item.imageUrl} alt={item.name} />
              <div className="productDetail">
                <h3>Brand:{item.name}</h3>
                <p>
                  Price: {item.price}
                  {item.category}
                </p>
                <p>Category: {item.category}</p>
                <Button
                  onClick={() => dispatch(addToCart(item))}
                  variant="secondary"
                >
                  addToCart
                </Button>
                <Button
                  onClick={() => dispatch(removeToCart(item.id))}
                  variant="danger"
                  className="dangerBtn"
                >
                  remove
                </Button>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Shop;
