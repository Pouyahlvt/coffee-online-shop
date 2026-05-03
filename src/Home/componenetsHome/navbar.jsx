import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { User } from "../../helper/User";
import { ShoppingBag } from "../../helper/shopBag";
import { SearchIcon } from "../../helper/searchIcon";
import { useNavigate } from "react-router-dom";
import { fakeProducts } from "../../Data/data";
import { div } from "framer-motion/client";

console.debug(motion);

export const Navbar = ({ data }) => {
  const [Ismenu, setIsMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const [OnMenu, setOnMenu] = useState(null);
  const [drop, setDrop] = useState(null);
  const [search, setSearch] = useState("");
  const searchInput1 = useRef(null);
  const searchInput2 = useRef(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const logIn = user?.logIn;

  const searchedItem = fakeProducts.filter((item) =>
    item.cat.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    if (searchInput1.current && searching) {
      searchInput1.current.focus();
    }
    if (searchInput2.current && searching) {
      searchInput2.current.focus();
    }
  });

  return (
    <div
      className={`flex transition-all duration-300 ease-in-out mb-3 w-full h-auto bg-[#ac866d] `}>
      {searching && (
        <motion.div
          initial={{ opacity: 0, y: -90 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.2, delay: 0 },
          }}
          viewport={{ once: 1 }}
          className={`overflow-hidden lg:hidden fixed items-center w-full h-25 z-70 border-0 rounded-b-2xl 
          bg-[#ac866d] pt-2 ${search.length >= 1 ? "h-fit" : ""}`}>
          <div className="flex h-full w-full items-center pb-2">
            <button className="mr-2">{<SearchIcon />}</button>
            <input
              ref={searchInput2}
              value={search}
              onChange={(a) => {
                (setSearch(a.target.value));
              }}
              type="text"
              placeholder="Searching items"
              className="mx-auto border-b-4 h-10 px-2 w-full border-[#6f4e37] text-[#6f4e37] text-sm sm:text-xl font-semibold 
            outline-0"
            />
            <button
              onClick={() => {setSearching(false), setSearch("")}}
              className="text-6xl text-[#6f4e37] rotate-45 ml-2 cursor-pointer">
              +
            </button>
          </div>
          <div className="w-full h-fit my-2 bg-[#ac866d]">
            {search.length >= 1 && (
              <div
                className="max-h-[50vh] overflow-y-auto 
              [&::-webkit-scrollbar]:w-2
              [&::-webkit-scrollbar]:mr-1
            [&::-webkit-scrollbar-track]:bg-[#ac866d]
            [&::-webkit-scrollbar-thumb]:bg-[#6f4e3775]
              [&::-webkit-scrollbar-thumb]:rounded-full">
                {searchedItem.map((item, i) => (
                  <div
                    id={i}
                    className="w-[90%] relative flex py-2 ml-4 pl-4 border-b-2 text-[#6f4e37] text-xl max-sm:text-xl max-sm:py-2">
                    <h2 className="font-semibold">{item.name}</h2>
                  </div>
                ))}
              </div>
            )}
            {
              (searchedItem.length < 1) && (
                <div className="w-full h-fit my-2 bg-[#ac866d]">
                  <p className="text-center font-semibold text-xl text-[#6f4e37] sm:mb-4 max-sm:text-sm">No item found :/</p>
                </div>
              )
            }
          </div>
        </motion.div>
      )}
      <div
        className="fixed flex items-center top-3 inset-0 mx-auto w-[97%] h-25 max-lg:h-20  bg-[#ffffff88] z-50 
      backdrop-blur-sm border-0 rounded-2xl">
        <button
          onClick={(e) => {
            (e.preventDefault(), navigate("/"));
          }}
          className="flex h-full ml-2 w-fit">
          <img
            className="w-20 h-20 max-sm:h-10 max-sm:w-10 my-auto 
            transition-all duration-500 ease-in-out hover:rotate-30"
            src="..\..\public\icons-coffee.png"
            alt=""
          />
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            !logIn ? navigate("/Log-In") : navigate(`/Person/${user.username}`);
          }}
          className="flex h-full ml-4 max-sm:-ml-1 w-fit max-sm:scale-75">
          {<User />}
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            !logIn
              ? navigate("/Log-In")
              : navigate(`/Shopping-cart/${user.username}`);
          }}
          className="flex h-full mx-4 max-sm:-mx-3 w-fit max-sm:scale-75">
          {<ShoppingBag />}
        </button>
        <div
          className={`relative flex grow justify-center items-center mx-auto w-fit h-full`}>
          <h1
            className={`${searching ? "lg:hidden max-sm:hidden" : "max-sm:hidden"} mx-2 w-fit flex text-3xl max-md:-ml-8 
            max-sm:text-xl font-bold justify-items-center font-sans text-[#6f4e37] 
            transition-all duration-500 ease-in-out`}>
            Coffee
          </h1>
          <button
            onClick={() => {setSearching(!searching), setSearch("")}}
            className="flex h-full  mr-4 max-sm:ml-0 max-sm:scale-75 w-fit max-sm:w-10 items-center">
            {<SearchIcon />}
          </button>
          <input
            ref={searchInput1}
            value={search}
            onChange={(a) => setSearch(a.target.value)}
            className={`${searching ? "w-100 max-lg:w-0 " : "w-0"} mr-2  pb-1 font-sans
             text-[#6f4e37] font-semibold focus:outline-0 transition-all duration-300 ease-in-out border-b-4
              border-[#6f4e37] text-xl `}
            type="text"
            placeholder="Searching items"
          />
          {searching && (
            <div className={`w-115 h-fit absolute inset-0 mx-auto mt-25 backdrop-blur-xl bg-[#ffffff88] z-50 
            border-0 rounded-b-2xl ${search.length >= 1 ? "pb-4" : "pb-0"}`}>
              {(search.length >= 1) && (
                <div
                className="max-h-[34vh] overflow-y-auto
              [&::-webkit-scrollbar]:w-2
              [&::-webkit-scrollbar]:mr-1
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-[#6f4e3775]
              [&::-webkit-scrollbar-thumb]:rounded-full">
                {searchedItem.map((item, i) => (
                  <div
                  onClick={() => navigate(`/Products/${item.slug}`)}
                    id={i}
                    className="w-[90%] relative flex py-2 ml-4 pl-4 hover:pl-8 border-b-2 text-[#6f4e37] text-xl 
                    max-sm:text-xl max-sm:py-2 cursor-pointer transition-all duration-200 ease-in" >
                    <h2 className="font-semibold">{item.name}</h2>
                  </div>
                ))}
                {(searchedItem.length < 1) && (
                  <h2 className="text-center font-semibold text-2xl text-[#6f4e37] ">No item founded :/</h2>
                )} 
              </div>
              )}
            </div>
          )}
        </div>
        {/* ---  Menu Stof is here ^_^ --- */}
        <button
          onClick={() => {
            setIsMenu(!Ismenu);
            setDrop(null);
          }}
          className="static mr-4 h-full ml-2 max-sm:ml-0 w-fit transition-all duration-200 ease-in-out font-bold 
          text-5xl max-sm:text-3xl rotate-90 text-[#6f4e37]">
          <span
            className={`inline-block transition-all duration-200 ease-in-out 
            ${Ismenu ? "rotate-45 max-sm:rotate-40 translate-x-5 max-sm:translate-x-3" : ""}`}>
            |
          </span>
          <span className={`${Ismenu ? "opacity-0" : ""} inline-block`}>|</span>
          <span
            className={`inline-block transition-all duration-200 ease-in-out 
            ${Ismenu ? "-rotate-45 max-sm:-rotate-40 -translate-x-5 max-sm:-translate-x-3" : ""}`}>
            |
          </span>
        </button>
      </div>
      <div
        className={`fixed top-30 max-lg:top-25 right-0 h-full mb-2 w-[40%] max-lg:w-[50%] max-sm:w-[96%]
          bg-[#382206] text-[#ac866d] border-0 rounded-2xl max-sm:left-2
          transform transition-transform duration-500 ease-in-out 
          ${Ismenu ? "translate-x-0 mr-5 max-lg:mr-4 shadow-2xl/50" : "translate-x-[120%]"} z-100`}>
        {data.map((item) => (
          <div key={item.id}>
            <h1
              key={item.id}
              onClick={(e) => {
                e.preventDefault();
                drop === item.id ? setDrop(null) : setDrop(item.id);
              }}
              onMouseEnter={() => setOnMenu(item.id)}
              onMouseLeave={() => setOnMenu(null)}
              className={`${item.id === 1 ? "mt-7" : ""}  flex pt-3 border-b-2 mx-5 w-[90%] 
              text-[#ac866d] text-2xl font-sans transition-all duration-200 ease-in-out`}>
              <a
                href="#"
                className={`text-[#ac866d] flex w-full  text-2xl max-sm:text-2xl font-sans 
                ${OnMenu !== null && OnMenu === item.id ? "translate-x-2" : ""} transition-all duration-200 ease-in-out`}>
                {item.title}
              </a>
              <span
                className={`inline-block ml-auto ${drop !== null && drop === item.id ? "rotate-90" : ""} 
                transition-discrete transition duration-200 ease-in-out `}>
                ▷
              </span>
            </h1>
            <div
              className={`bg-[#382206] mx-5  w-[90%] h-fit 
              ${drop !== null && drop === item.id ? "mt-2 min-h-[calc(100%+10px)]" : ""} transition-all duration-200 ease-in-out`}>
              {drop !== null &&
                drop === item.id &&
                item.dropDown.map((drop) => (
                  <h2
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/category/${item.title}`);
                    }}
                    className={`flex text-[1rem] max-sm:text-sm h-5 py-0 mt-1 max-sm:mt-1 w-fit px-2 
                    transition-all duration-200 ease-in-out hover:translate-x-1.5 max-sm:hover:translate-y-0 
                    hover:-translate-y-1 hover:text-[1.3rem] max-sm:hover:text-[18px] text-[#ac866d] font-sans`}>
                    {drop}
                  </h2>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
