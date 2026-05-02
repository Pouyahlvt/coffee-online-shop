import { DisappearDivY, DisappearDivScale } from "../../helper/disapearMotion";
import { CategoryMaker } from "../../helper/CreateCat";
import { useNavigate } from "react-router-dom";

export const Category = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-25 max-sm:pt-5 w-full min-h-screen bg-transparent">
      <DisappearDivY amount={0.8}>
        <div className="w-full py-7 max-sm:pt-4 max-sm:pb-2 flex justify-center">
          <h2 className="font-semibold text-6xl max-sm:text-4xl text-[#382206]">
            Category
          </h2>{" "}
        </div>
      </DisappearDivY>
      <DisappearDivScale amount={0.2}>
        <div
          onClick={(e) => {
            e.preventDefault();
            navigate(`/category/Coffee`);
          }}
          key={"Coffee"}
          className="grid overflow-hidden cursor-pointer mt-10 mx-auto w-[95%] h-70 max-lg:h-50 max-sm:h-40 border-0 shadow-2xl/20
             rounded-2xl active:scale-98 transition-all duration-200 ease-in-out">
          <img
            className={`col-start-1 row-start-1 w-full h-full object-cover transition-all duration-[3s] ease-out hover:scale-120`}
            src="/image Slider/image-coffe-6.jpg"
            alt=""
          />
          <h2 className="col-start-1 row-start-1 absolute tracking-tighter ml-15 max-sm:ml-5 mt-10 text-7xl max-sm:text-5xl font-bold text-[#382206] ">
            Coffee
          </h2>
        </div>
      </DisappearDivScale>
      <div className="flex max-sm:grid max-sm:gap-5 mt-10 max-sm:mt-5 mx-auto w-[95%] h-70 max-lg:h-50 max-sm:h-60">
        <CategoryMaker
          handleClick={(e) => {
            e.preventDefault();
            navigate("/category/Tea");
          }}
          text={"Tea"}
          URL="/image Slider/tea-cup.png"
        />
        <CategoryMaker
          handleClick={(e) => {
            e.preventDefault();
            navigate("/category/Chocklate");
          }}
          text={"Choklate"}
          lOr="Right"
          URL="/image Slider/chocklate.png"
        />
      </div>
      <div className="flex max-sm:grid max-sm:gap-5 mt-10 max-sm:mt-5 mx-auto w-[95%] h-70 max-lg:h-50 max-sm:h-60">
        <CategoryMaker
          handleClick={(e) => {
            e.preventDefault();
            navigate("/category/Candy");
          }}
          text={"Candy"}
          URL="/image Slider/candy.jpg"
        />
        <CategoryMaker
          handleClick={(e) => {
            e.preventDefault();
            navigate("/category/Stof");
          }}
          text={"Stof"}
          lOr="Right"
          URL="/image Slider/mokapot.png"
        />
      </div>
    </div>
  );
};
