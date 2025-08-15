import React from "react";
import "./Checkout.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import { Button } from "react-bootstrap";
import { Link } from "react-router";
import { useSelector } from "react-redux";
const Checkout = () => {
  const checkoutData = useSelector((state) => state.cartData);
  let subTotal =
    checkoutData.length &&
    checkoutData.map((item) => item.price).reduce((prev, next) => prev + next);

  return (
    <div className="mainCheckout">
      <h5>Delivery Address</h5>
      <Container>
        <Row>
          <Col>
            <Form>
              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput1"
              >
                <Form.Control type="text" placeholder="country" />
              </Form.Group>

              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput1"
              >
                <Form.Control type="text" placeholder="full name" />
              </Form.Group>

              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput1"
              >
                <Form.Control type="number" placeholder="Zip code" />
              </Form.Group>

              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput1"
              >
                <Form.Control type="text" placeholder="full address" />
              </Form.Group>

              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput1"
              >
                <Form.Control type="number" placeholder="contact number" />
              </Form.Group>
            </Form>
            <Link to="/sucess-pay">
              <Button>Pay Now</Button>
            </Link>
          </Col>
          <Col className="right">
            {checkoutData.map((item) => (
              <div key={item.id} className="aside">
                <img src={item.imageUrl} alt={item.name} />
                <p>Product: {item.name}</p>
                <p>Price: {item.price}</p>
              </div>
            ))}

            <div className="totalSection">
              <h5>Sub Total: {subTotal} </h5>
              <h5>Discount: {subTotal / 10}</h5>
              <h5>Tax(10%): {subTotal / 10}</h5>
              <h5>Total: {subTotal - subTotal / 20}</h5>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Checkout;
