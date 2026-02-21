import { DisappearDivY, DisappearDivScale } from "../../helper/disapearMotion";
import { CategoryMaker } from "../../helper/CreateCat";

export const Category = () => {
  return (
    <div className="pt-25 w-full min-h-screen bg-transparent">
      <DisappearDivY amount={0.8}>
        <div className="w-full py-7 flex justify-center">
          <h2 className="font-semibold text-6xl text-[#382206]">
            Category
          </h2>{" "}
        </div>
      </DisappearDivY>
      <DisappearDivScale amount={0.2}>
        <div
          key={"Coffee"}
          className="grid overflow-hidden cursor-pointer mt-10 mx-auto w-[95%] h-70 border-0 shadow-2xl/20
             rounded-2xl active:scale-98 transition-all duration-200 ease-in-out">
          <img
            className={`col-start-1 row-start-1 w-full h-full object-cover transition-all duration-[3s] ease-out hover:scale-120`}
            src="./image Slider/image-coffe-6.jpg"
            alt=""
          />
          <h2 className="col-start-1 row-start-1 absolute tracking-tighter ml-15 mt-10 text-7xl font-bold text-[#382206] ">
            Coffee
          </h2>
        </div>
      </DisappearDivScale>
      <div className="flex mt-10 mx-auto w-[95%] h-70">
        <CategoryMaker text={"Tea"} URL="./public/image Slider/tea-cup.png" />
        <CategoryMaker
          text={"Choklate"}
          lOr="Right"
          URL="./public/image Slider/chocklate.png"
        />
      </div>
      <div className="flex mt-10 mx-auto w-[95%] h-70">
        <CategoryMaker text={"Candy"} URL="./public/image Slider/candy.jpg" />
        <CategoryMaker
          text={"Stof"}
          lOr="Right"
          URL="./public/image Slider/mokapot.png"
        />
      </div>
    </div>
  );
};
{
  /*
  FOR TESTING SAVER
        1------------
        <DisappearDivScale className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-[48%] h-full ml-0 shadow-2xl/20">
          <div className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-full h-full ml-0 shadow-2xl/20">
            <img
              className="w-full h-full col-start-1 row-start-1 object-cover "
              src="./image Slider/image-coffe-6.jpg"
              alt=""
            />
            <h2 className="col-start-1 row-start-1 tracking-tighter ml-15 mt-10 text-7xl font-bold text-[#6f4e37]">
              Tea
            </h2>
          </div>
        </DisappearDivScale>

        2------------
                <DisappearDivScale className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-[48%] h-full ml-auto shadow-2xl/20">
          <div className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-full h-full ml-auto shadow-2xl/20">
            <img
              className="w-full h-full col-start-1 row-start-1 object-cover "
              src="./image Slider/image-coffe-6.jpg"
              alt=""
            />
            <h2 className="col-start-1 row-start-1 tracking-tighter ml-15 mt-10 text-7xl font-bold text-[#6f4e37]">
              Chochlate
            </h2>
          </div>
        </DisappearDivScale>

        3--------------
        <DisappearDivScale className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-[48%] h-full ml-0 shadow-2xl/20">
          <div className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-full h-full ml-0 shadow-2xl/20">
            <img
              className="w-full h-full col-start-1 row-start-1 object-cover "
              src="./image Slider/image-coffe-6.jpg"
              alt=""
            />
            <h2 className="col-start-1 row-start-1 tracking-tighter ml-15 mt-10 text-7xl font-bold text-[#6f4e37]">
              Candy
            </h2>
          </div>
        </DisappearDivScale>

        4---------------

        <DisappearDivScale className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-[48%] h-full ml-auto shadow-2xl/20">
          <div className="grid overflow-hidden cursor-pointer border-0 rounded-2xl w-full h-full ml-auto shadow-2xl/20">
            <img
              className="w-full h-full col-start-1 row-start-1 object-cover "
              src="./image Slider/image-coffe-6.jpg"
              alt=""
            />
            <h2 className="col-start-1 row-start-1 tracking-tighter ml-15 mt-10 text-7xl font-bold text-[#6f4e37]">
              Stof
            </h2>
          </div>
        </DisappearDivScale>
  */
}
