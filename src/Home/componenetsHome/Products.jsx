import { useState , useRef } from "react";

export const Products = () => {
  const fakeProducts = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: `coffee ${i + 1}`,
    desc: "This for seeing the app is working or not and seeing how page is look like .",
    image: "../../public/image Slider/image-coffe-5.jpg",
  }));

const topRef = useRef(null)

const scrollToTop = () => {
    topRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })
}

  const [curPage, setCurpage] = useState(1);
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
        <div className="my-10 w-full flex justify-center"><h1 className="text-6xl text-[#382206] ">Top Seller</h1></div>
        <div>
          {showProducts.map((product) => (
            <div
              key={product.id}
              className="w-full flex h-40 border-0 rounded-2xl mt-4 bg-[#6f4e37]">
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
        <div className="w-full flex justify-center my-8">
            <button className="mr-5 text-4xl font-bold text-[#382206]" onClick={() => setCurpage(curPage - 1)}>←</button>
            {Array.from({length:totalPage} , (_, index) => (
                <button
                key={index + 1}
                onClick={() => {
                    setCurpage(index + 1);
                    scrollToTop()
                }}
                className={`text-2xl text-[#ac866d] font-semibold border-0 rounded-full mx-2 px-3 py-1 ${(curPage === (index + 1)) ? "bg-zinc-700" : "bg-[#382206]"}`}>

                    {index + 1}
                </button>
            ))}
            <button className="ml-5 text-4xl font-bold text-[#382206]" onClick={() => setCurpage(curPage + 1)}>→</button>
        </div>
      </div>
    </div>
  );
};
