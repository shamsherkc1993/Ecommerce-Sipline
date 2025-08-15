import React, { Children } from "react";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

const Layouts = ({ children }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Layouts;
