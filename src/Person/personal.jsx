import { Navbar } from "../Home/componenetsHome/navbar";
import { User } from "../helper/User";
import { MenuData } from "../Data/data";
import * as Icons from "../helper/iconsFooter";
import { useState } from "react";
import { motion } from "framer-motion";

console.debug(motion);

export const Personal = () => {
  const [adding, setAdding] = useState(false);
  const [addInput, setAddInput] = useState("");
  const [hideAddress, setHideAddress] = useState(true);
  const [addresslist, setAddressList] = useState([]);
  let addressid = 0;

  const handleAdd = () => {
    if (addInput === "") return;
    setAddressList([...addresslist, { id: addressid++, address: addInput }]);
    setAdding(false);
    setAddInput("");
    setHideAddress(false);
  };

  return (
    <div className="bg-[#6f4e37] w-full min-h-screen">
      {<Navbar data={MenuData} />}
      {/* adding section for adding location dont have map yet */}
      {adding && (
        <motion.div
          initial={{ opacity: 0, y: -200 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.2, delay: 0 },
          }}
          viewport={{ once: 1 }}
          className="absolute w-[80%] h-[65vh] rounded-2xl shadow-2xl/50 z-20 bg-[#ac866d] top-30 inset-0 mx-auto">
          <div className="relative mt-2 pt-10 max-sm:pt-7">
            <p
              className={`absolute text-2xl text-[#382206]  w-fit px-2 
        transition-all duration-300 ease-in-out cursor-default max-sm:text-xl     
        font-bold bottom-12 ml-15 bg-transparent`}>
              {"Add Your address"}
            </p>
            <input
              onChange={(e) => {
                setAddInput(e.target.value);
              }}
              className="text-[#382206] font-semibold flex mx-auto w-[90%] h-12 pl-3 rounded-md
              border-4 border-[#382206] focus:outline-0"
              type="text"
              placeholder="Write correct address ."
            />
          </div>
          <div className="w-[90%] border-4 rounded-xl border-[#382206] flex mx-auto h-[40%] mt-7 overflow-hidden">
            <img
              src="/image Slider/image-coffe-2.jpg"
              alt="map"
              className="w-full object-cover"
            />
          </div>
          <div className="flex mx-auto w-[90%]">
            <button
              onClick={(e) => {
                (e.preventDefault(), setAdding(false));
              }}
              className="w-[20%] flex px-1 py-2 ml-0 mt-7  border-4 
          border-[#382206] rounded-xl cursor-pointer text-2xl text-[#382206]
          hover:bg-[#6f4e3798] transition-all duration-200 ease-in-out font-semibold
          justify-center active:scale-98">
              {"←"} Back
            </button>
            <button
              onClick={handleAdd}
              className="w-[20%] flex px-1 py-2 ml-auto mt-7  border-4 
          border-[#382206] rounded-xl cursor-pointer text-2xl text-[#382206]
          hover:bg-[#6f4e3798] transition-all duration-200 ease-in-out font-semibold
          justify-center active:scale-98">
              Add +
            </button>
          </div>
        </motion.div>
      )}
      <div className="flex justify-center">
        <div className="w-[30%] h-[75vh] mt-30 bg-[#ffffff70]  backdrop-blur-sm mr-4 rounded-2xl">
          <div className="relative flex w-[95%] my-3  mx-auto items-center h-fit bg-[#ffffff90] rounded-xl ">
            <button className="my-4 ml-2 w-fit bg-transparent left-4 top-4">
              {<User />}
            </button>
            <p className="text-xl text-[#6f4e37] font-semibold ml-4">
              PouyaHalavat
            </p>
          </div>
          <div className="relative flex w-[95%] my-3  mx-auto items-center h-fit bg-[#ffffff90] rounded-xl">
            <p className="ml-2 my-2">{<Icons.PhoneIcon size="30px" />}</p>
            <p className="text-xl text-[#6f4e37] font-semibold ml-4 my-2">
              0912 000 0000
            </p>
          </div>
          <div
            className={`relative w-[95%] my-3  mx-auto items-center h-fit
          bg-[#ffffff90] rounded-xl transition-all duration-200 ease-in-out `}>
            <div className="flex">
              <p className="ml-2 my-2">{<Icons.LocationIcon size="30px" />}</p>
              <p className="text-xl text-[#6f4e37] font-semibold ml-4 my-2">
                Your address
              </p>
              <button
                onClick={() => setHideAddress(!hideAddress)}
                className={`text-2xl text-[#6f4e37] font-semibold ml-auto  mr-4 ${hideAddress ? "" : "rotate-90"}
                transition-all duration-200 ease-in-out cursor-pointer`}>
                {">"}
              </button>
            </div>
            {!hideAddress && (
              <>
                {addresslist.map((item, i) => (
                  <motion.div
                    id={item.id}
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.2, delay: i * 0.2 },
                    }}
                    viewport={{ once: 1 }}
                    className="ml-2 flex pb-2">
                    <p className="ml-2 mt-2 text-[#382206]">◈</p>
                    <p className="ml-2 mt-2 text-[#382206]">{item.address}</p>
                    <button
                      onClick={() =>
                        setAddressList(
                          addresslist.filter((a) => {
                            a.id !== item.id;
                          }),
                        )
                      }
                      className="ml-auto text-[#382206] mr-4 cursor-pointer">
                      <img
                        className="w-4 h-4 hover:scale-120 transition-all duration-200 ease-in-out"
                        src="/public/delete.png"
                        alt="Delete"
                      />
                    </button>
                  </motion.div>
                ))}
              </>
            )}
            {addresslist.length === 0 && (
              <p className="text-center mt-2 text-2xl font-bold text-[#382206]">
                :/
              </p>
            )}
            <button
              onClick={() => setAdding(true)}
              className="text-xl text-[#6f4e37] font-semibold ml-4 mb-2 transition-all duration-200 ease-in-out">
              <span
                className="text-4xl  text-[#6f4e37] font-semibold my-2 mr-2 cursor-pointer
               hover:text-[#ac866d] transition-all duration-200 ease-in-out">
                +
              </span>{" "}
              Add address
            </button>
          </div>
        </div>
        <div className="w-[65%] h-[75vh] mt-30 bg-[#ffffff70]  backdrop-blur-sm ml-2 rounded-2xl"></div>
      </div>
    </div>
  );
};
