import React from "react";
import "./Cart.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Button } from "react-bootstrap";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import Table from "react-bootstrap/Table";
const Cart = () => {
  const cartData = useSelector((state) => state.cartData);

  let subTotal =
    cartData.length &&
    cartData.map((item) => item.price).reduce((prev, next) => prev + next);

  return (
    <div className="mainDiv">
      <Container>
        <Row className="yourCart">
          <Col>
            <h2>Your Cart</h2>
          </Col>
          <Col>
            <Link to="/" className="continueshopping">
              <Button>continue shopping</Button>
            </Link>
          </Col>
        </Row>
      </Container>
      {cartData.length > 0 && (
        <div>
          <hr />
          <Container className="cartDetail">
            <Table striped bordered hover size="sm">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {cartData.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="imageProduct"
                      />
                      {item.name}
                    </td>
                    <td>{item.category}</td>
                    <td>$ {item.price}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Container>
          <hr />
          <div className="totalSection">
            <h5>Sub Total: {subTotal} </h5>
            <h5>Discount: {subTotal / 10}</h5>
            <h5>Tax(10%): {subTotal / 10}</h5>
            <h5>Total: {subTotal - subTotal / 20}</h5>
            <Link to="/checkout">
              <Button variant="success">Check out</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
