import { DisappearDivScale } from "./disapearMotion";
import { useState } from "react";

export const CategoryMaker = ({
    lOr = "left",
    URL = "./image Slider/image-coffe-6.jpg",
    text,
    handleClick = () => {},
  }) => {
    const [mouseOn , setMouseOn] = useState(null)
    const [clickOn , setClickOn] = useState(null)
    return (
      <DisappearDivScale
        className={`grid overflow-hidden cursor-pointer border-0 rounded-2xl w-[48%] max-sm:w-full h-full mt-4 ${lOr === "left" ? "ml-0" : "ml-auto"} shadow-2xl/50`}>
        <div 
        onClick={handleClick}
        onMouseEnter={(e) => {e.preventDefault() , setMouseOn(text)}}
        onMouseLeave={(e) => {e.preventDefault() , setMouseOn(null)}}
        onMouseDown={() => {setClickOn(text) , setMouseOn(null)}}
        onMouseUp={() => {setClickOn(null) , setMouseOn(text)}}
        className={`flex overflow-hidden cursor-pointer border-0 rounded-2xl w-full h-full ml-0 shadow-2xl/20 
         transition-all duration-200 ease-in-out bg-linear-to-br from-[#ac866d] via-[#6f4e37] to-[#382206]`}>
           {/* <img
              className="w-full h-full relative col-start-1 row-start-1 object-cover "
              src="./image Slider/gradient.png"
              alt=""
            />  */}
          <h2 className="tracking-tighter ml-10 max-sm:ml-5  mt-7 text-7xl max-lg:text-4xl max-sm:text-3xl font-bold text-[#382206]">
            {text}
          </h2>
          <div className="relative  w-70 h-full ml-auto flex justify-center items-center ">
            <div className="absolute max-lg:mt-15 max-sm:mt-2 right-10 w-40 max-lg:w-30 max-sm:w-15 h-40 max-lg:h-30 max-sm:h-15 bg-[#382206] border-0 rounded-xl rotate-x-50 rotate-z-45"></div>
            <div
              className={`absolute max-lg:mt-15 max-sm:mt-2 right-10 w-40 max-lg:w-30 max-sm:w-15 h-40 max-lg:h-30 max-sm:h-15 overflow-hidden bg-[#6f4e37] border-0 rounded-xl rotate-x-50 rotate-z-45
               ${mouseOn === text ? "mb-10 max-sm:mb-6 duration-300" : (clickOn === text) ? 'mb-0 duration-150' : "mb-6 max-sm:mb-3 duration-300"} transition-all  ease-out`}>
              <img className="w-full h-full object-cover" src={URL} alt="Image" />
            </div>
          </div>
        </div>
      </DisappearDivScale>
    );
  };