import { dataSlider, MenuData , fakeUser } from "../Data/data.jsx";
import { useEffect } from "react";
import { Navbar } from "./componenetsHome/navbar.jsx";
import { Slider } from "./componenetsHome/slider.jsx";
import { Category } from "./componenetsHome/category.jsx";
import { Products } from "./componenetsHome/Products.jsx";
import { Footer } from "./componenetsHome/footer.jsx";
import { LogInPage } from "../Person/LoginPage.jsx";
import { Personal } from "../Person/personal.jsx";
import { Payment } from "../Shopping cart/payment.jsx";
import { PerProduct } from "../helper/PerProductPage.jsx";

export const Home = () => {

  useEffect(() => {
    localStorage.setItem("users" , JSON.stringify(fakeUser))
  }, [])

  return (
    <div
      className="bg-[#6f4e37]">
      {<Navbar data={MenuData} />}
      {<Slider slider={dataSlider} />}
      {<Category />}
      {<Products />}
      {<Footer />}
    </div>
  );
};

{
  /*
     
  */
}
