import { MenuData } from "../Data/data.jsx";
import { Navbar } from "./componenetsHome/navbar.jsx";

export const Home = () => {

  

  return (
    <div
      className={`transition-all duration-300 ease-in-out flex w-full min-h-screen bg-[#ac866d]`}>
        {<Navbar data={MenuData}/>}
    </div>
  );
};
