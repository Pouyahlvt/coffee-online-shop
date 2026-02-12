import { Sliders } from "lucide-react";
import { MenuData } from "../Data/data.jsx";
import { Navbar } from "./componenetsHome/navbar.jsx";
import { Slider } from "./componenetsHome/slider.jsx";
import { sliderData } from "../Data/data.jsx";

export const Home = () => {
  

  

  return (
    <div className="bg-[#ac866d] min-h-screen">
      <div
        className={`flex transition-all duration-300 ease-in-out mb-3 w-full h-auto bg-[#ac866d]`}>
        {<Navbar data={MenuData} />}
      </div>
      {<Slider slider={sliderData}/>}
    </div>
  );
};
