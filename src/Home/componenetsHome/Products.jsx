import { useState, useRef } from "react";

export const Products = () => {
  const fakeProducts = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: `coffee ${i + 1}`,
    desc: "This for seeing the app is working or not and seeing how page is look like .",
    image: "../../public/image Slider/image-coffe-5.jpg",
  }));

  const topRef = useRef(null);

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const [curPage, setCurpage] = useState(1);
  const [curMouse, setCurMouse] = useState(1);
  const productPerPage = 10;

  const totalPage = Math.ceil(fakeProducts.length / productPerPage);

  const startProducts = (curPage - 1) * productPerPage;
  const showProducts = fakeProducts.slice(
    startProducts,
    startProducts + productPerPage,
  );

  return (
    <div ref={topRef} className="w-full h-auto flex justify-center mt-10 pt-20">
      <div className="w-[95%] h-auto">
        <div className="mt-10 mb-0 w-full h-20 mx-auto flex justify-center bg-[#ac866d] rounded-full border-b-0">
          <div className="w-full h-full bg-[#6f4e37] rounded-b-4xl border-0"></div>
          <h1 className="text-6xl relative text-center -top-8 w-200 text-[#382206] bg-[#ac866d] border-0 rounded-t-4xl pb-0 px-8 pt-2 tracking-tight font-semibold">
            Top Seller
          </h1>
          <div className=" w-full h-full bg-[#6f4e37] rounded-b-4xl border-0"></div>
        </div>
        <div className=" p-4 bg-[#ac866d] border-0 rounded-t-4xl">
          {showProducts.map((product) => (
            <div
              key={product.id}
              className={`w-full flex h-40 border-0 rounded-2xl mb-8 bg-[#382206]`}>
              <div className="w-[20%] h-[90%] my-auto ml-2 overflow-hidden border-0 rounded-2xl">
                <img
                  className="w-full h-full object-cover"
                  src={product.image}
                  alt="Image"
                />
              </div>
              <div className="w-[75%] ml-4 h-full">
                <h2 className="font-semibold ml-2 mt-4 mb-6 text-4xl text-[#ac866d]">
                  {product.name}
                </h2>
                <p className="text-xl text-[#ac866dcc] ml-2 ">{product.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full flex justify-center bg-[#ac866d] mb-8 pb-7 border-0 rounded-b-2xl">
          <button
            className="mr-5 text-4xl font-bold text-[#382206] cursor-pointer active:scale-95 transition-all duration-200 ease-in-out"
            onClick={() => {setCurpage(curPage - 1), scrollToTop()}}>
            ←
          </button>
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
              className={`text-2xl text-[#ac866d] flex justify-center items-center cursor-pointer font-semibold border-2 border-[#382206] rounded-full mx-2 w-10 h-10 ${curPage === index + 1 ? "bg-[#6f4e37]" : ""}`}>
              <div className={`w-${ curMouse === index + 1 ? "full" : "0"} h-${curMouse === index + 1 ? "full" : "0"}  border-0 rounded-full flex justify-center items-center bg-[#382206] transition-all duration-200 ease-in-out`}>
                <p className={` ${(curMouse === index + 1) ? "text-[#ac866d]" : "text-[#382206]"}`}>{index + 1}</p>
              </div>
            </button>
          ))}
          <button
            className="ml-5 text-4xl font-bold text-[#382206] cursor-pointer active:scale-95 transition-all duration-200 ease-in-out"
            onClick={() => {setCurpage(curPage + 1) , scrollToTop()}}>
            →
          </button>
        </div>
      </div>
    </div>
  );
};
