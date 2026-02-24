import { useState } from "react";
import { User } from "../../helper/User";
import { ShoppingBag } from "../../helper/shopBag";
import { SearchIcon } from "../../helper/searchIcon";

export const Navbar = ({ data }) => {
  const [Ismenu, setIsMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const [OnMenu, setOnMenu] = useState(null);
  const [drop, setDrop] = useState(null);

  return (
    <div
      className={`flex transition-all duration-300 ease-in-out mb-3 w-full h-auto bg-[#ac866d] `}>
      <div className="fixed flex items-center top-3 inset-0 mx-auto w-[97%] h-25 bg-[#ffffff88] z-50 backdrop-blur-sm border-0 rounded-2xl">
        <button className="flex h-full ml-2 w-fit">
          <img
            className="w-20 h-20 my-auto transition-all duration-500 ease-in-out hover:rotate-30"
            src="..\..\public\icons-coffee.png"
            alt=""
          />
        </button>
        <button className="flex h-full ml-4 w-fit ">{<User />}</button>
        <button className="flex h-full mx-4 w-fit">{<ShoppingBag />}</button>
        <div className="flex grow justify-center items-center mx-auto w-fit h-full">
          <h1
            className={`${searching ? " hidden " : "ml-auto"} w-fit flex text-4xl font-bold justify-items-center font-sans text-[#6f4e37] transition-all duration-200 ease-in-out`}>
            Coffee Shop
          </h1>
          <button
            onClick={() => setSearching(!searching)}
            className="flex h-full ml-auto mr-7 w-fit items-center">
            {<SearchIcon />}
          </button>
          <input
            className={`${searching ? "w-full mr-7" : "w-0"} pb-1 font-sans text-[#6f4e37] font-semibold focus:outline-0 transition-all duration-300 ease-in-out border-b-4 border-[#6f4e37] text-2xl`}
            type="text"
            placeholder="Searching items"
          />
        </div>
        {/* ---  Menu Stof is here ^_^ --- */}
        <button
          onClick={() => {
            setIsMenu(!Ismenu);
            setDrop(null);
          }}
          className="static mr-4 h-full ml-auto w-fit transition-all duration-200 ease-in-out font-bold text-5xl rotate-90 text-[#6f4e37]">
          <span
            className={`inline-block transition-all duration-200 ease-in-out ${Ismenu ? "rotate-45 translate-x-5" : ""}`}>
            |
          </span>
          <span className={`${Ismenu ? "opacity-0" : ""} `}>|</span>
          <span
            className={`inline-block transition-all duration-200 ease-in-out ${Ismenu ? "-rotate-45 -translate-x-5" : ""}`}>
            |
          </span>
        </button>
      </div>
      <div
        className={`fixed top-30 right-0 h-full mb-2 w-[40%] max-lg:w-[50%]
          bg-[#382206] text-[#ac866d] border-0 rounded-2xl
          transform transition-transform duration-500 ease-in-out 
          ${Ismenu ? "translate-x-0 mr-5 max-lg:mr-4 shadow-2xl/50" : "translate-x-full"} z-100`}>
        {data.map((item) => (
          <div>
            <h1
              key={item.id}
              onClick={(e) => {
                e.preventDefault()
                drop === item.id ? setDrop(null) : setDrop(item.id)
              }
                
              }
              onMouseEnter={() => setOnMenu(item.id)}
              onMouseLeave={() => setOnMenu(null)}
              className={`${item.id === 1 ? "mt-7" : ""}  flex pt-3 border-b-2 mx-5 w-[90%] text-[#ac866d] text-2xl font-sans transition-all duration-200 ease-in-out`}>
              <a
                href="#"
                className={`text-[#ac866d] flex w-full  text-2xl font-sans ${OnMenu !== null && OnMenu === item.id ? "translate-x-2" : ""} transition-all duration-200 ease-in-out`}>
                {item.title}
              </a>
              <span
                className={`inline-block ml-auto ${drop !== null && drop === item.id ? "rotate-90" : ""} transition-discrete transition duration-200 ease-in-out `}>
                ▷
              </span>
            </h1>
            <div
              className={`bg-[#382206] mx-5  w-[90%] h-fit ${drop !== null && drop === item.id ? "mt-2 min-h-[calc(100%+10px)]" : ""} transition-all duration-200 ease-in-out`}>
              {drop !== null &&
                drop === item.id &&
                item.dropDown.map((item) => (
                  <a onClick={(e) => {
                    e.preventDefault()
                  }}
                    href="#"
                    className={`flex text-[1rem] h-5 py-0 mt-1 w-fit px-2 transition-all duration-200 ease-in-out hover:translate-x-1.5 hover:-translate-y-1 hover:text-[1.3rem]  text-[#ac866d] font-sans`}>
                    {item}
                  </a>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
