import { dataSlider, MenuData } from "../Data/data.jsx";
import { Navbar } from "./componenetsHome/navbar.jsx";
import { Slider } from "./componenetsHome/slider.jsx";
import { Category } from "./componenetsHome/category.jsx";
import { Products } from "./componenetsHome/Products.jsx";

export const Home = () => {

  return (
    <div className="bg-[#ac866d] min-h-screen">
      {<Navbar data={MenuData} />}

      {<Slider slider={dataSlider} />}

      {<Category />}

      {<Products/>}
    </div>
  );
};
