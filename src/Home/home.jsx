import { dataSlider, MenuData } from "../Data/data.jsx";
import { Navbar } from "./componenetsHome/navbar.jsx";
import { Slider } from "./componenetsHome/slider.jsx";
import { Category } from "./componenetsHome/category.jsx";
import { Products } from "./componenetsHome/Products.jsx";
import { Footer } from "./componenetsHome/footer.jsx";


export const Home = () => {
  return (
    <div
      className="w-full bg-[#6f4e37] ">
      {<Navbar data={MenuData} />}

      {<Slider slider={dataSlider} />}

      {<Category />}

      {<Products />}

      {<Footer />}
    </div>
  );
};
