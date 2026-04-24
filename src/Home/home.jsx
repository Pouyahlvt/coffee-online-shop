import { dataSlider, MenuData } from "../Data/data.jsx";
import { Navbar } from "./componenetsHome/navbar.jsx";
import { Slider } from "./componenetsHome/slider.jsx";
import { Category } from "./componenetsHome/category.jsx";
import { Products } from "./componenetsHome/Products.jsx";
import { Footer } from "./componenetsHome/footer.jsx";
import { LogInPage } from "../Person/LoginPage.jsx";
import { Personal } from "../Person/personal.jsx";
import { Payment } from "../Shopping cart/payment.jsx";

export const Home = () => {
  return (
    <div className="bg-[#6f4e37]">
     {<Payment/>}
    </div>
  );
};

{
  /*
       {<Navbar data={MenuData} />}
      {<Slider slider={dataSlider} />}
      {<Category />}
      {<Products />}
      {<Footer />} 
  */
}
