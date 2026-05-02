import { useState, useRef } from "react";
import { Navbar } from "../Home/componenetsHome/navbar";
import { MenuData } from "../Data/data";
import { useNavigate, useParams } from "react-router-dom";

export const ProductsPage = ({ fakeProducts, header }) => {
  const navigate = useNavigate();
  const { catId } = useParams();
  const topRef = useRef(null);

  let prud = fakeProducts;

  const makePrud = () => {
    prud =
      catId?.length > 2
        ? fakeProducts.filter((a) => a.cat === catId)
        : fakeProducts.slice(0, 54);
  };

  makePrud();

  const products = prud

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const [curPage, setCurpage] = useState(1);
  const [curMouse, setCurMouse] = useState(null);
  const productPerPage = 14;

  const totalPage = Math.ceil(products.length / productPerPage);

  const startProducts = (curPage - 1) * productPerPage;
  const showProducts = products.slice(
    startProducts,
    startProducts + productPerPage,
  );

  return (
    <div className="w-full h-auto bg-[#6f4e37]">
      {catId?.length > 2 && <>{<Navbar data={MenuData} />}</>}
      <div
        ref={topRef}
        className={`w-full h-auto bg-[#6f4e37] flex justify-center mt-0 pt-30`}>
        <div className="w-[95%] h-auto">
          <div className="mt-10 mb-0 w-full h-20 mx-auto flex justify-center bg-[#ac866d] rounded-full border-b-0">
            <div className="w-full h-full bg-[#6f4e37] rounded-b-4xl border-0"></div>
            <h1
              className="text-8xl max-md:text-5xl relative text-center -top-8 w-400 max-md:w-200 max-sm:w-100
           text-[#382206] bg-[#ac866d] 
          border-0 rounded-t-4xl pb-0 px-8 max-sm:px-2 pt-2 tracking-tight font-semibold max-sm:text-4xl">
              {header ? header : showProducts[0].cat}
            </h1>
            <div className=" w-full h-full bg-[#6f4e37] rounded-b-4xl border-0"></div>
          </div>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-4 p-4 bg-[#ac866d] border-0 rounded-t-4xl">
            {showProducts.map((product) => (
              <div
                key={product.id}
                className={`w-full flex h-60 max-sm:h-35 border-0 rounded-2xl mb-8 max-md:mb-4 bg-[#382206] cursor-pointer`}>
                <div className="w-[50%] h-[90%] my-auto ml-3 overflow-hidden border-0 rounded-xl cursor-pointer">
                  <img
                    onClick={() => {
                      navigate(`/Products/${product.slug}`);
                    }}
                    className="w-full h-full object-cover"
                    src={product.images[product.GrandImg]}
                    alt="Image"
                  />
                </div>
                <div className="w-[75%] ml-4 h-full">
                  <h2 className="font-semibold w-fit ml-2 mt-4 mb-6 max-sm:mb-2 max-md:mb-3 text-4xl max-sm:text-xl text-[#ac866d] cursor-pointer">
                    {product.name}
                  </h2>
                  <p className="text-xl w-fit max-sm:text-[10px] break-all cursor-pointer text-[#ac866dcc] mx-2">
                    {product.desc}
                  </p>
                  <p className="text-xl w-fit max-sm:text-[13px] break-all cursor-pointer text-[#ac866d] font-semibold mx-2 mt-2">{`$${product.price}.00`}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="w-full flex justify-center bg-[#ac866d] mb-8 pb-7 border-0 rounded-b-2xl">
            <button
              className="mr-5 max-sm:mr-2 text-4xl font-bold text-[#ad866d] cursor-pointer 
            active:scale-95 transition-all duration-200 ease-in-out"
              onClick={() => {
                (curPage === 1
                  ? setCurpage(totalPage)
                  : setCurpage(curPage - 1),
                  scrollToTop());
              }}>
              <div className="w-10 h-10 border-0 rounded-full bg-[#382206] flex justify-center items-center pb-2">
                <p>‹</p>
              </div>
            </button>
            <div className="flex relative border-0 px-4 max-sm:px-2 rounded-full items-center h-10 bg-[#6f4e38]">
              {/* <div className={`absolute flex h-8 w-8 mx-2 mt-2 border-b-4 border-[#382206] `} ></div> */}
              {Array.from({ length: totalPage }, (_, index) => (
                <button
                  key={index + 1}
                  onMouseEnter={() => setCurMouse(index + 1)}
                  onMouseLeave={() => setCurMouse(null)}
                  onClick={() => {
                    setCurpage(index + 1);
                    scrollToTop();
                  }}
                  // ${curPage === index + 1 ? "bg-zinc-700" : "bg-[#382206]"}`}
                  className={`text-2xl max-sm:text-xl text-[#382206] flex justify-center items-center font-semibold 
                mx-2 max-sm:mx-0 w-8 h-full relative ${curMouse === index + 1 ? "" : ""} transition-all duration-200 ease-in-out`}>
                  <div
                    className={` flex cursor-pointer w-8 max-sm:w-6 h-8 max-sm:h-6 border-0 rounded-xl max-sm:rounded-md justify-center items-center ${curPage === index + 1 ? "bg-[#ac866d] shadow-2xl/50" : ""}`}>
                    {index + 1}
                  </div>
                  <div
                    className={`absolute bottom-0 ${curMouse === index + 1 ? "w-8 max-sm:w-4" : "w-0"} h-[7%] left-0 max-sm:left-2 bg-[#382206] transition-all duration-500 ease-in-out`}></div>
                </button>
              ))}
            </div>
            <button
              className="ml-5 max-sm:ml-2 text-4xl  font-bold text-[#ac866d] cursor-pointer h-10 w-10  
            active:scale-95 transition-all duration-200 ease-in-out"
              onClick={() => {
                (curPage === totalPage
                  ? setCurpage(1)
                  : setCurpage(curPage + 1),
                  scrollToTop());
              }}>
              <div className="w-10 h-10 border-0 rounded-full bg-[#382206] flex justify-center items-center pb-2">
                <p>›</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
