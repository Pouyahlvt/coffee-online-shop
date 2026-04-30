import { Navbar } from "../Home/componenetsHome/navbar";
import { User } from "../helper/User";
import { MenuData } from "../Data/data";
import * as Icons from "../helper/iconsFooter";
import { useEffect, useReducer, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

console.debug(motion);

let idc = 0;

export const Personal = () => {
  const inputRef = useRef(null);
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });
  const navigate = useNavigate();

  const [person, dispatch] = useReducer(personalReducer, intiliant);

  useEffect(() => {
    if (person.adding && inputRef.current) {
      inputRef.current.focus();
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  return (
    <div className="bg-[#6f4e37] w-full min-h-screen">
      {<Navbar data={MenuData} />}
      {
        <Alert
          dispatch={dispatch}
          person={person}
          text={"Your address list is full :/"}
        />
      }
      {/* adding section for adding location dont have map yet */}
      {person.adding && (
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
              className={`absolute text-2xl max-md:text-xl max-sm:text-[15px] text-[#382206] w-fit px-2 
              transition-all duration-300 ease-in-out cursor-default max-sm:text-xl     
              font-bold bottom-12 max-md:bottom-12 ml-15 max-md:ml-7 bg-transparent`}>
              {"Add Your address"}
            </p>
            <input
              ref={inputRef}
              onChange={(e) =>
                dispatch({
                  type: "set-Input",
                  value: e.target.value,
                })
              }
              className="text-[#382206] font-semibold flex mx-auto w-[90%] h-12 max-sm:h-10 pl-3 rounded-md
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
              onClick={() =>
                dispatch({
                  type: "adding",
                  value: false,
                })
              }
              className="w-[20%] max-sm:w-[35%] flex px-1 py-2 ml-0 mt-7  border-4 
          border-[#382206] rounded-xl cursor-pointer text-2xl max-md:text-xl max-sm:text-[15px] text-[#382206]
          hover:bg-[#6f4e3798] transition-all duration-200 ease-in-out font-semibold
          justify-center active:scale-98">
              {"←"} Back
            </button>
            <button
              onClick={() => {
                (setUser({
                  ...user,
                  address: [
                    ...user.address,
                    { id: idc++, address: person.addressInput },
                  ],
                }),
                  dispatch({
                    type: "adding",
                    value: false,
                  }));
              }}
              className="w-[20%] max-sm:w-[35%] flex px-1 py-2 ml-auto mt-7  border-4 
          border-[#382206] rounded-xl cursor-pointer text-2xl max-md:text-xl max-sm:text-[15px] text-[#382206]
          hover:bg-[#6f4e3798] transition-all duration-200 ease-in-out font-semibold
          justify-center active:scale-98">
              Add +
            </button>
          </div>
        </motion.div>
      )}
      <div className="md:flex justify-center max-md:pb-5 ">
        <div className="w-[30%] mx-auto max-md:mx-auto max-md:pt-2 max-md:w-[95%] h-[75vh] mt-30 bg-[#ffffff70]  backdrop-blur-sm mr-4 rounded-2xl ">
          <div className="relative flex w-[95%] my-3  mx-auto items-center h-fit bg-[#ffffff90] rounded-xl ">
            <button className="my-4 ml-2 w-fit bg-transparent left-4 top-4">
              {<User width={30} height={30} />}
            </button>
            <p
              className="text-xl text-[#6f4e37] font-semibold ml-4 cursor-default break-all 
            max-lg:text-[15px] max-md:text-xl max-sm:text-[17px]">
              {user.username}
            </p>
          </div>
          <div className="relative flex w-[95%] my-3  mx-auto items-center h-fit bg-[#ffffff90] rounded-xl">
            <p className="ml-2 my-2">{<Icons.EmailIcon size="30px" />}</p>
            <p
              className="text-xl text-[#6f4e37] font-semibold ml-4 my-2 cursor-default break-all 
            max-lg:text-[15px] max-md:text-xl max-sm:text-[17px]">
              {user.email}
            </p>
          </div>
          <div
            className={`relative w-[95%] my-3  mx-auto items-center h-fit
          bg-[#ffffff90] rounded-xl transition-all duration-200 ease-in-out `}>
            <div className="flex">
              <p className="ml-2 my-2">{<Icons.LocationIcon size="30px" />}</p>
              <p
                className="text-xl text-[#6f4e37] font-semibold ml-4 my-2 cursor-default 
              max-lg:text-[15px] max-md:text-xl max-sm:text-[17px]">
                Your address
              </p>
              {user.address.length !== 0 && (
                <button
                  onClick={() =>
                    dispatch({
                      type: "show-address",
                      value: !person.showAddress,
                    })
                  }
                  className={`text-2xl  text-[#6f4e37] font-semibold ml-auto  mr-4 ${person.showAddress ? "" : "rotate-450"}
                transition-all duration-200 ease-in-out cursor-pointer`}>
                  {">"}
                </button>
              )}
            </div>
            {!person.showAddress && (
              <>
                {user.address.map((item, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.2, delay: i * 0.2 },
                    }}
                    viewport={{ once: 1 }}
                    id={i}
                    className="ml-2 flex pb-2">
                    <p className="ml-2 mt-2 text-[#382206] max-lg:text-[15px]">
                      ◈
                    </p>
                    <p className="ml-2 mt-2 text-[#382206] max-lg:text-[15px]">
                      {item.address}
                    </p>
                    <button
                      onClick={() =>
                        setUser({
                          ...user,
                          address: user.address.filter((a) => a.id !== item.id),
                        })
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
            {user.address.length === 0 && (
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, delay: 0.2 },
                }}
                viewport={{ once: 1 }}
                className="text-center mt-2 text-2xl font-bold text-[#6f4e37]">
                :/
              </motion.p>
            )}
            <button
              onClick={() => {
                if (user.address.length < 5) {
                  dispatch({
                    type: "adding",
                    value: true,
                  });
                } else {
                  dispatch({
                    type: "show-alert",
                    value: true,
                  });
                  setTimeout(() => {
                    dispatch({
                      type: "show-alert",
                      value: false,
                    });
                  }, 5000);
                }
              }}
              className="text-xl text-[#6f4e37] font-semibold ml-4 mb-2 *:cursor-pointer
               hover:text-[#ac866d] transition-all duration-200 ease-in-out cursor-pointer 
               max-lg:text-[18px] max-md:text-xl max-sm:text-[18px]">
              <span className="text-4xl max-lg:text-[30px] max-md:text-4xl max-sm:text-[30px]">
                +{" "}
              </span>
              Add address
            </button>
          </div>
        </div>
        {/* delivery stuff section !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! */}
        <div className="w-[65%] max-md:w-[95%] mx-auto max-md:pt-2  h-[75vh] max-sm:h-[50vh] mt-30 max-sm:mt-15 bg-[#ffffff70]  backdrop-blur-sm ml-2 rounded-2xl">
          <div className="w-[95%] h-50 max-sm:h-30 flex mx-auto  bg-[#ffffff90] mt-4 rounded-xl">
            <div
              onMouseEnter={() => {
                dispatch({
                  type: "Hover-icons",
                  value: "one",
                });
              }}
              onMouseLeave={() => {
                dispatch({
                  type: "Hover-icons",
                  value: "",
                });
              }}
              className={`flex cursor-pointer justify-center items-center border-4 border-[#6f4e37] my-4
             w-[25%] rounded-xl bg-[#6f4e37]  ml-4 `}>
              <div className="cursor-pointer p-2">
                <p
                  className={` flex justify-center mb-6 max-sm:mb-2 text-6xl max-lg:text-4xl max-md:text-6xl max-sm:text-2xl 
                  transition-all duration-200 ease-in-out ${person.hoverIcons === "one" ? "scale-120" : ""}`}>
                  ⏳
                </p>
                <button className="flex mx-auto text-[#ac866d] max-sm:text-[12px] cursor-pointer font-semibold">
                  Observe
                </button>
              </div>
            </div>
            <div
              onMouseEnter={() => {
                dispatch({
                  type: "Hover-icons",
                  value: "two",
                });
              }}
              onMouseLeave={() => {
                dispatch({
                  type: "Hover-icons",
                  value: "",
                });
              }}
              className="flex justify-center cursor-pointer items-center border-4 border-[#6f4e37] my-4
             w-[25%] rounded-xl bg-[#6f4e37]  mx-auto ">
              <div className="cursor-pointer p-2">
                <p
                  className={` flex justify-center mb-6 max-sm:mb-2 text-6xl max-lg:text-4xl max-md:text-6xl max-sm:text-2xl 
                  transition-all duration-200 ease-in-out ${person.hoverIcons === "two" ? "scale-120" : ""}`}>
                  📦
                </p>
                <button className="flex mx-auto text-[#ac866d] max-sm:text-[12px] cursor-pointer font-semibold">
                  Delivery
                </button>
              </div>
            </div>
            <div
              onMouseEnter={() => {
                dispatch({
                  type: "Hover-icons",
                  value: "three",
                });
              }}
              onMouseLeave={() => {
                dispatch({
                  type: "Hover-icons",
                  value: "",
                });
              }}
              className="flex justify-center cursor-pointer items-center border-4 border-[#6f4e37] my-4
             w-[25%] rounded-xl bg-[#6f4e37]  mr-4 ">
              <div className="cursor-pointer p-2">
                <p
                  className={` flex justify-center mb-6 max-sm:mb-2 text-6xl max-lg:text-4xl max-md:text-6xl max-sm:text-2xl 
                  transition-all duration-200 ease-in-out ${person.hoverIcons === "three" ? "scale-120" : ""}`}>
                  ✔️
                </p>
                <button className="flex mx-auto text-[#ac866d] max-sm:text-[12px] cursor-pointer font-semibold">
                  Deliveried
                </button>
              </div>
            </div>
          </div>
          <div
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
              localStorage.removeItem("user");
            }}
            onMouseEnter={() => {
              dispatch({
                type: "Hover-icons",
                value: "Bookmark",
              });
            }}
            onMouseLeave={(e) => {
              e.preventDefault();
              dispatch({
                type: "Hover-icons",
                value: "",
              });
            }}
            className="w-[95%] cursor-pointer flex mx-auto items-center rounded-xl bg-[#ffffff90] mt-7 p-4 max-sm:p-2">
            <span className="text-4xl">👋🏻</span>
            <p
              className="text-2xl max-lg:text-[20px] max-sm:text-[12px] ml-4 text-[#6f4e37] 
            font-semibold cursor-default">
              {` Log out ${""} :(`}
            </p>
            {person.hoverIcons === "Bookmark" && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.2, delay: 0 },
                }}
                viewport={{ once: 1 }}
                className="flex ml-auto mr-4 text-4xl max-sm:text-2xl text-[#6f4e37]">
                →
              </motion.span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const personalReducer = (state, action) => {
  switch (action.type) {
    case "set-Input":
      return {
        ...state,
        addressInput: action.value,
      };
    case "show-address":
      return {
        ...state,
        showAddress: action.value,
      };
    case "adding":
      return {
        ...state,
        adding: action.value,
      };
    case "add-address":
      return {
        ...state,
        addressList: [
          ...state.addressList,
          { id: idc++, address: action.value },
        ],
      };
    case "remove-address":
      return {
        ...state,
        addressList: state.addressList.filter((i) => i.id !== action.index),
      };
    case "Hover-icons":
      return {
        ...state,
        hoverIcons: action.value,
      };
    case "show-alert":
      return {
        ...state,
        alert: action.value,
      };
    case "paylod":
      return action.payload;

    default:
      throw new Error(`The Unhandled action : ${action.type}`);
  }
};

const intiliant = {
  alert: false,
  hoverIcons: "",
  adding: false,
  showAddress: false,
  addressInput: "",
};

const Alert = ({ dispatch, person, text }) => {
  return (
    <div
      className={`absolute overflow-hidden shadow-2xl/40 flex justify-center items-center pl-4 rounded-md border-l-4 
            transition-all duration-200 ease-in-out z-100
            w-80 h-18 inset-0 top-2.5 mx-auto text-xl border-[#382206] text-[#382206] bg-[#ac866d]
            ${person.alert ? "translate-y-0" : "-translate-y-[220%]"} 
        `}>
      <p className={`wrap-break-word cursor-default font-semibold`}>{text}</p>
      <button
        onClick={() => {
          dispatch({
            type: "show-alert",
            value: false,
          });
        }}
        className={`rotate-45 ml-auto mr-2 text-5xl cursor-pointer mb-1.5
            active:scale-90 transition-all duration-150 ease-in-out`}>
        +
      </button>
    </div>
  );
};
