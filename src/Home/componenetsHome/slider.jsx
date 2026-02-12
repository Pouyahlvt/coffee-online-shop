import { useState, useEffect } from "react";

export const Slider = ({ slider }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextslide = () => {
    setCurrentSlide((prev) => (prev === slider.length - 1 ? 0 : prev + 1));
  };

  const preSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slider.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextslide();
    }, 6000);
    return () => {
      clearInterval(interval);
    };
  });

  return (
    <div>
      <div className="flex justify-center mt-35 w-[95%] mx-auto h-fit ">
        <button
          onClick={() => preSlide()}
          className="absulote cursor-pointer h-fit w-fit text-6xl my-auto mr-7 text-[#382206] hover:scale-105 transition-all duration-200 ease-in-out active:scale-95">
          ⟨
        </button>
        <div
          className={`static flex w-[80%] h-[70vh] border-0 rounded-xl overflow-hidden  shadow-2xl/50`}>
          <img
            className="w-full h-full object-cover bg-cover"
            src={slider[currentSlide].URL}
            alt={slider[currentSlide].title}
          />
        </div>
        <button
          onClick={() => nextslide()}
          className=" cursor-pointer h-fit w-fit text-6xl my-auto ml-7 text-[#382206] hover:scale-105 transition-all duration-200 ease-in-out active:scale-95">
          ⟩
        </button>
      </div>
      <div className="flex mx-auto mt-0 w-40 h-10 gap-2 justify-center ">
        {slider.map((f, index) => (
          <div
            key={index}
            onClick={() => {
              goToSlide(index);
            }}
            className={`${currentSlide === index ? "bg-[#382206]" : ""} cursor-pointer w-3 h-3 mt-7 border-2 border-[#382206] rounded-full transition-all duration-100 ease-in hover:bg-[#382206]`}></div>
        ))}
      </div>
    </div>
  );
};
