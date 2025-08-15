import "./App.css";
import Home from "./pages/home/Home";
import Shop from "./pages/shop/Shop";
import AboutSippline from "./pages/about-sippline/AboutSippline";
import { Routes, Route } from "react-router";
import PageNotFound from "./pages/404/pageNotFound";
import Layouts from "./layout/Layouts";
import Blogs from "./pages/Blogs/Blogs";
import Contact from "./pages/contact/contact";
import Cart from "./components/cart/Cart";
import Checkout from "./components/checkout/Checkout";
import SuccessPaid from "./components/successPaid/SuccessPaid";

function App() {
  return (
    <>
      <Layouts>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/shop" element={<Shop />}></Route>
          <Route path="/about-shippline" element={<AboutSippline />}></Route>
          <Route path="/blogs" element={<Blogs />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/checkout" element={<Checkout />}></Route>
          <Route path="/sucess-pay" element={<SuccessPaid />}></Route>
          <Route path="*" element={<PageNotFound />}></Route>
        </Routes>
      </Layouts>
    </>
  );
}

export default App;
