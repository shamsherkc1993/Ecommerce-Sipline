import React from "react";
import { Link } from "react-router";
import "./Header.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faUser,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux";

const Header = () => {
  const result = useSelector((state) => state.cartData);
  console.log("header", result);

  return (
    <>
      <Row className="top-row">
        <Col>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt,
          cupiditate.
        </Col>
      </Row>
      <Row className="middle-row">
        <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
          <Container>
            <Link to="/" className="logo">
              sippline
            </Link>
            <Navbar.Toggle aria-controls="responsive-navbar-nav" />
            <Navbar.Collapse id="responsive-navbar-nav">
              <Nav className="me-auto">
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/about-shippline">About Sippline</Link>
                <Link to="/blogs">Blogs</Link>
                <Link to="/contact">Contact</Link>
              </Nav>
              <Nav className="right-section">
                <FontAwesomeIcon icon={faSearch} />
                <FontAwesomeIcon icon={faUser} />
                <Link to="/cart">
                  <span>
                    <FontAwesomeIcon icon={faShoppingCart} />
                    <span className="cartNumber">{result.length}</span>
                  </span>
                </Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </Row>
    </>
  );
};

export default Header;
