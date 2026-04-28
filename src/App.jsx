import "./App.css";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import { Home } from "./Home/home";
import { Payment } from "./Shopping cart/payment";
import { Personal } from "./Person/personal";
import { PerProduct } from "./helper/PerProductPage";
import { fakeProducts } from "./Data/data";
import { ProductsPage } from "./helper/ProductPage";

export default function App() {
  return (<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/Shopping-cart" element={<Payment/>}/>
    <Route path="/Person" element={<Personal/>}/>
    <Route path="/category/:catId" element={<ProductsPage fakeProducts={fakeProducts}/>}/>
    <Route path="/Products/:productId" element={<PerProduct products={fakeProducts}/>}/>
    
  </Routes>
  </BrowserRouter>);
}
