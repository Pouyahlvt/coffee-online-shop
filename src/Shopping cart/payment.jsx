import { Navbar } from "../Home/componenetsHome/navbar";
import { MenuData } from "../Data/data";
import { useReducer , useMemo, useState , useEffect} from "react";
import { ShoppingBag } from "../helper/shopBag";

export const Payment = () => {
  const [state, dispatch] = useReducer(payReducer, intiliant);
  const [user , setUser] = useState(() => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : []; 
  })

  const {totalPrice, totalDiscount, grandTotal} = useMemo(() => {
    let totalPrice = 0;
    let totalDiscount = 0;

    user.shopBag.forEach((prud) => {
      const discountAmount = Math.floor((prud.price * (prud.discount || 0)) / 100);
      totalPrice += Math.floor(prud.price);
      totalDiscount += discountAmount; 
    })

    const grandTotal = Math.floor(totalPrice - totalDiscount);

    return {totalPrice , totalDiscount, grandTotal};
  }, [user.shopBag])

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [user]);

  return (
    <div className="w-full min-h-screen bg-[#6f4e37] ">
      {<Navbar data={MenuData} />}
      <div className="flex w-full justify-center mt-32 max-lg:mt-25 gap-9 max-sm:gap-4">
        <div className="w-fit">
          <button
            onClick={() => {
              dispatch({
                type: "set-page",
                value: "shopping",
              });
            }}
            onMouseEnter={() => {
              dispatch({
                type: "hover-btn",
                value: "shopping",
              });
            }}
            onMouseLeave={() => {
              dispatch({
                type: "hover-btn",
                value: "",
              });
            }}
            className="text-[#382206] text-2xl max-sm:text-xl font-semibold cursor-pointer">
            Shopping
          </button>
          <div
            className={`bg-[#382206] h-0.5 mt-1 ${state.hoverBtn === "shopping" || state.page === "shopping" ? "w-full" : "w-0"}
            transition-all duration-300 ease-in-out`}></div>
        </div>
        <div className="w-fit">
          <button
            onClick={() => {
              dispatch({
                type: "set-page",
                value: "delivered",
              });
            }}
            onMouseEnter={() => {
              dispatch({
                type: "hover-btn",
                value: "delivered",
              });
            }}
            onMouseLeave={() => {
              dispatch({
                type: "hover-btn",
                value: "",
              });
            }}
            className="text-[#382206] text-2xl max-sm:text-xl font-semibold cursor-pointer">
            Delivered
          </button>
          <div
            className={`bg-[#382206] h-0.5 mt-1 ${state.hoverBtn === "delivered" || state.page === "delivered" ? "w-full" : "w-0"}
            transition-all duration-300 ease-in-out`}></div>
        </div>
      </div>

      <div
        className={`absolute inset-0 mt-44 md:flex max-md:overflow-y-scroll scrollbar-hide w-[97%] h-[70vh] mx-auto border-0 rounded-2xl bg-[#ffffff85] p-4
        ${state.page === "shopping" ? "translate-x-0" : "-translate-x-[150%]"} transition-all duration-300 ease-in-out`}>
        <div className="w-[23%] max-md:w-full h-full max-md:h-fit max-md:mb-12 bg-[#ac866d] border-0 rounded-xl p-4 shadow-2xl/30">
          <div
            className="w-full h-fit border-2 max-md:flex max-sm:grid max-sm:grid-cols-2 max-md:items-center 
          border-[#382206] rounded-md pb-4 max-md:pb-2">
            <p className="mx-4 max-md:mx-2 py-2 px-4 text-xl max-lg:text-sm max-md:text-xl max-sm:text-sm text-[#382206] font-semibold border-b-2 max-md:border-0 border-[#38220650]">
              Count : {user.shopBag.length}
            </p>
            <p className="mx-4 max-md:mx-2 py-2 px-4 text-xl max-lg:text-sm max-md:text-xl max-sm:text-sm text-[#382206] font-semibold border-b-2 max-md:border-0 border-[#38220650]">
              {`sum : $ ${totalPrice}.00`}
            </p>
            <p className="mx-4 max-md:mx-2 py-2 px-4 text-xl max-lg:text-sm max-md:text-xl max-sm:text-sm text-[#382206] font-semibold border-b-2 max-md:border-0 border-[#38220650]">
              {`discount : $ ${totalDiscount}.00`}
            </p>
            <p
              className="mx-4 max-md:mx-2 py-2 px-4 text-2xl max-lg:text-sm max-md:text-xl max-sm:text-sm
             text-[#382206] font-semibold">
              {`Total : $ ${grandTotal}.00`}
            </p>
          </div>
          <button
            className="w-full h-15 max-sm:h-10 mt-4 text-2xl max-sm:text-xl text-[#ac866d] font-semibold border-0
            rounded-md flex justify-center items-center bg-[#382206] cursor-pointer active:scale-97 
            transition-all duration-200 ease-in-out shadow-2xl/30 hover:bg-[#422c0f]">
            Go Pay :/
          </button>
        </div>
        <div className="w-[75%] max-md:w-full max-md:mb-4 h-full bg-[#ac866d] border-0 rounded-xl ml-auto p-4 gap-4 overflow-y-scroll scrollbar-hide">
          <div className="ml-0 flex items-center">
            {<ShoppingBag width={50} height={50} stroke="#382206" />}
            <p
              className="text-[#382206] text-4xl max-sm:text-2xl font-semibold tracking-tighter cursor-default ml-4 
              transition-all duration-300 ease-in-out hover:tracking-widest max-sm:ml-0 max-sm:hover:ml-2 hover:ml-8">
              {"Shopping Bag :)"}
            </p>
          </div>
          {user.shopBag.map((a) => (
            <div
              id={a.id}
              className="flex w-full h-[20vh] max-sm:h-[15vh] border-0 rounded-xl bg-[#382206] mt-4 p-2">
              <div className="w-[25%] h-full overflow-hidden border-0 rounded-md cursor-pointer">
                <img
                  src={a.images[a.GrandImg]}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="ml-4 pl-2">
                <p className="text-2xl max-sm:text-[15px] text-[#ac866d] font-semibold cursor-default">
                  {a.name}
                </p>
                <p className="text-sm max-sm:text-[10px] text-[#ac866d70] cursor-default">
                  {a.desc}
                </p>
                <div className="flex mt-2">
                  {a.discount > 0 && (
                    <p
                    className={`text-xl max-sm:text-sm text-[#ac866d] font-semibold cursor-default mr-4 max-sm:mr-2`}>
                    {`$ ${Math.floor(a.price - ((a.discount * a.price) / 100))}.00`}
                  </p>
                  )}

                  <p
                    className={` max-sm:text-sm  font-semibold cursor-default 
                    ${a.discount > 0 ? "text-[#ac866d60] line-through text-sm my-auto" : "text-xl text-[#ac866d]"}`}>
                    {`$ ${a.price}.00`}
                  </p>
                </div>
              </div>
              <div className="ml-auto h-full flex items-baseline">
                <button 
                onClick={(e) => {
                  e.preventDefault();
                  setUser({...user , shopBag : user.shopBag.filter((U) => U.id !== a.id)})
                }}
                className="text-6xl max-sm:text-4xl text-[#ac866d] font-semibold cursor-pointer rotate-45">
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`absolute inset-0 mt-44 flex w-[97%] h-[70vh] mx-auto border-0 rounded-2xl bg-[#ffffff85] p-4
        ${state.page === "delivered" ? "translate-x-0" : "-translate-x-[150%]"} transition-all duration-300 ease-in-out p-4`}>
        <div className="w-full h-full grid grid-cols-6 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 bg-[#382206] border-0 rounded-xl p-4 overflow-y-scroll scrollbar-hide gap-4">
          {user.delivered.map((a) => (
            <div
              id={a.id}
              onMouseEnter={() => {
                dispatch({
                  type: "hover-btn",
                  value: `D${a.id}`,
                });
              }}
              className="w-[95%] h-[98%] cursor-pointer flex mx-auto justify-center items-center border-0 rounded-md 
              bg-[#ac866d] p-4">
              <div className="w-full h-full max-md:flex">
                <p
                  className={`text-8xl max-md:text-7xl max-sm:text-5xl text-center max-md:flex max-md:my-auto cursor-pointer transition-all duration-200 ease-in-out
                    ${state.hoverBtn === `D${a.id}` ? "scale-120" : ""}`}>
                  📦
                </p>
                <div className="max-sm:ml-4">
                  <p className="text-xl max-sm:text-sm font-semibold mt-16 max-md:mt-4 ml-2 text-[#382206] cursor-default text-center">
                    {a.date}
                  </p>
                  <p className="text-xl max-sm:text-sm font-semibold mt-4 mb-8 max-sm:mb-4 ml-2 text-[#382206] cursor-default text-center">
                    {a.TotalPrice}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const payReducer = (state, action) => {
  switch (action.type) {
    case "set-page":
      return {
        ...state,
        page: action.value,
      };
    case "hover-btn":
      return {
        ...state,
        hoverBtn: action.value,
      };
  }
};

const intiliant = {
  page: "shopping",
  hoverBtn: "",
};
