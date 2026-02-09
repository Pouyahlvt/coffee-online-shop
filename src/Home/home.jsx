import { User } from "../helper/User.tsx";
import { ShoppingBag } from "../helper/shopBag.tsx";
import { SearchIcon } from "../helper/searchIcon.tsx";
import { useState } from "react";

export const Home = () => {
  const [menu, setMenu] = useState(false);
  const [searching , setSearching] = useState(false)

  return (
    <div className="flex w-full min-h-screen bg-[#ac866d]">
      <div className="fixed flex items-center top-3 inset-0 mx-auto w-[97%] h-25 bg-[#ffffff88] border-0 rounded-2xl">
        <button className="flex h-full ml-2 w-fit">
          <img
            className="w-20 h-20 my-auto transition-all duration-500 ease-in-out hover:rotate-30"
            src="..\..\public\icons-coffee.png"
            alt=""
          />
        </button>
        <button className="flex h-full ml-4 w-fit">{<User />}</button>
        <button className="flex h-full ml-4 w-fit">{<ShoppingBag />}</button>
        <div className="flex grow justify-center items-center mx-auto w-fit h-full">
          <h1 className={`${searching ? 'absolute left-60 text-xs opacity-0' : 'ml-auto '} w-fit flex text-4xl font-bold justify-items-center font-sans text-[#6f4e37] transition-all duration-200 ease-in-out`}>Coffee Shop Pouya</h1>
          <button onClick={() => setSearching(!searching)} className="flex h-full ml-auto mr-7 w-fit items-center">{<SearchIcon/>}</button>
          <input className={`${searching ? 'w-[40%] mr-7':'w-0'} pb-1 font-sans text-[#6f4e37] font-semibold focus:outline-0 transition-all duration-300 ease-in-out border-b-4 border-[#6f4e37] text-2xl`} type="text" placeholder="Searching items" />
        </div>
        <button
          onClick={() => setMenu(!menu)}
          className="static mr-4 h-full ml-auto w-fit transition-all duration-200 ease-in-out font-bold text-5xl rotate-90 text-[#6f4e37]">
          <span
            className={`inline-block transition-all duration-200 ease-in-out ${menu ? "rotate-45 translate-x-5" : ""}`}>
            |
          </span>
          <span className= {`${menu ? "opacity-0" : ""} `}>|</span>
          <span
            className={`inline-block transition-all duration-200 ease-in-out ${menu ? "-rotate-45 -translate-x-5" : ""}`}>
            |
          </span>
        </button>
      </div>
    </div>
  );
};
