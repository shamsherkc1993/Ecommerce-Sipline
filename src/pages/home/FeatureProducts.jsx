import React from "react";
import "./FeatureProduct.css";
import { Container } from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useDispatch } from "react-redux";
import { addToCart, emptyCart, removeToCart } from "../../redux/action";
import { productListing } from "../../redux/productAction";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import Button from "react-bootstrap/Button";
import { Link } from "react-router";

const FeatureProducts = () => {
  const result = useSelector((state) => state.productData);
  console.log("result in main from saga", result);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(productListing());
  }, []);
  return (
    <Container>
      <h2>Feature products</h2>

      <button onClick={() => dispatch(emptyCart())}>empty cart</button>

      <div className="product-container">
        <Row className="productRow">
          {result.map((item) => (
            <Col md={4} className="mainCol">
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
          <Link to="/shop">
            <Button className="viewAllBtn">View all</Button>
          </Link>
        </Row>
      </div>
    </Container>
  );
};

export default FeatureProducts;
