import { useState , useEffect} from "react";
import { Navbar } from "../Home/componenetsHome/navbar";
import { MenuData } from "../Data/data";
import { useParams , useNavigate } from "react-router-dom";


export const PerProduct = ({ products }) => {
  const [pic, setPic] = useState(0);
  const [selpic, setSelpic] = useState(false);
  const [user , setUser] = useState(() => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : []; 
  })
  const {productId} = useParams();
  const navigate = useNavigate();
  
  const product = products.find((p) => (p.slug === productId))

  useEffect(() => {
    if (selpic) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selpic]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [user]);

  if(!product) {
    return (
      <div className="flex justify-center items-center w-full h-screen bg-[#382206]">
        <div>
          <p className="flex ml-4 -mt-20 text-6xl text-[#ac866d] cursor-default">{`Product Not Fond :(`}</p>
        <button 
        className="flex mx-auto mt-20 text-4xl border-0 rounded-xl bg-[#ac866d70] p-4 cursor-pointer text-[#ac866d]"
        onClick={() => navigate(-1)}>{`<- Go Back`}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen bg-[#ac866d]">
      <div
        className={`flex z-105 w-full h-screen absolute overflow-hidden max-sm:bg-[#382206] transition-all duration-300 ease-in-out 
            ${selpic ? "translate-y-0" : "-translate-y-[120%]"}`}>
        <img
          className="w-full max-sm:h-[50vh]  h-full object-cover"
          src={product.images[pic]}
        />
        <p
          onClick={() => setSelpic(false)}
          className="flex z-10 cursor-pointer rotate-45 text-7xl max-sm:text-5xl text-[#ac866d] absolute right-6 top-4 max-sm:right-2 max-sm:top-2">
          +
        </p>
      </div>
      {<Navbar data={MenuData} />}

      <div className="mt-27 max-lg:mt-24 lg:flex">
        <div
          className="fixed flex items-center w-[40%] max-md:inset-0 max-md:mt-auto max-md:mb-4 max-lg:mx-auto 
      max-lg:w-[97%] h-[15vh] max-sm:h-[12vh] bottom-4 md:left-4 bg-[#ffffff60] backdrop-blur-md rounded-2xl ">
          <div>
            {product.discount > 0 && (
              <p className="flex cursor-defult ml-8 max-sm:ml-4 font-semibold text-2xl max-sm:text-xl text-[#382206]">
                {"$ " +
                  Math.floor(product.price - (product.price / 100) * product.discount) +
                  ".00"}
              </p>
            )}
            <p
              className={`flex  cursor-defult ml-8 font-semibold text-2xl max-sm:text-xl text-[#382206] 
                    ${product.discount > 0 ? "mt-15 max-sm:mt-12 font-medium text-[17px] max-sm:text-[14px] absolute inset-0 my-auto ml-10 max-sm:ml-8 text-[#38220660] line-through w-fit" : ""}`}>
              {"$ " + product.price + ".00"}
            </p>
          </div>
          <button
          onClick={(e) => {
            e.preventDefault();
            setUser({...user , shopBag: [...user.shopBag, product]})
          }}
            className="w-[40%] flex justify-center ml-auto text-xl max-sm:text-[15px] font-semibold text-[#6f4e37] bg-[#ac866d] 
                mr-4 py-4 border-0 rounded-xl transition-all duration-200 ease-in-out hover:bg-[#ac866d70] cursor-pointer active:scale-98">
            Add Bucket
          </button>
        </div>
        <div
          className="w-[40%] max-lg:w-full h-[60vh] max-lg:h-[60vh] mt-6 max-lg:mt-0 max-sm:mt-0 ml-4 max-lg:mx-auto 
      border-2 max-lg:border-0 rounded-xl border-[#382206] p-4 max-sm:p-2 lg:shadow-2xl/20">
          <div
            onClick={() => {
              setSelpic(true);
            }}
            className={`w-full mb-4 h-[65%] max-lg:h-[80%] border-0 rounded-md overflow-hidden cursor-pointer`}>
            <img
              src={product.images[pic]}
              className="object-cover w-full h-full"
            />
          </div>
          <div
            className={`flex w-full max-lg:w-[50%] mx-auto h-[10vh] max-lg:h-[7vh] gap-2 border-0 rounded-md overflow-auto`}>
            {product.images.map((a, i) => (
              <div
                className={`w-[30%] h-full overflow-hidden rounded-md cursor-pointer ${pic === i ? "scale-90 " : " "}
                transition-all duration-200 ease-in-out`}>
                <img
                  src={a}
                  onClick={() => setPic(i)}
                  className={`w-full h-full object-cover `}
                />
              </div>
            ))}
          </div>
        </div>
        <div
          className="w-[55%]  h-[75vh]  ml-4 mt-8 p-4 
        max-lg:mx-auto max-lg:w-[97%] max-lg:h-auto max-lg:pb-35">
          <h1 className="cursor-default text-4xl max-sm:text-3xl font-semibold tracking-tighter text-[#382206] ">
            {product.name}
          </h1>
          <div className="border-y-2 border-[#382206] mt-4 ">
            <p className="cursor-default ml-4 text-xl max-sm:text-[15px] text-[#382206] tracking-tight border-b-2 mt-4 mb-6 pb-6">
              {product.desc}
            </p>
            {product.detail.map((a) => (
              <div className="flex ml-4 my-4 max-sm:my-2">
                <p className="ml-2 text-xl font-semibold text-[#382206] max-lg:text-sm">{`${a.name} : ${a.desc}`}</p>
              </div>
            ))}
          </div>
          <p className="cursor-default text-2xl max-sm:text-xl text-[#382206] font-black mt-2">{`Because we dont care your comments we dont get any :)`}</p>
        </div>
      </div>
    </div>
  );
};
