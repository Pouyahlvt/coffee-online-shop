import { useState, useEffect } from "react";
import { motion } from "framer-motion";

console.debug(motion);

export const Slider = ({ slider }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [completed, setCompleted] = useState(false);

  const nextslide = () => {
    setCurrentSlide((prev) => {
      if (prev === slider.length - 1) {
        setCompleted(true);
        return 0;
      }

      return prev + 1;
    });
  };

  const preSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slider.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    //Show Every one slide for one time.
    if (completed) {
      return;
    }

    const interval = setInterval(() => {
      nextslide();
    }, 3500);
    return () => {
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completed, currentSlide]);

  const transSlide = currentSlide * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { delay: 0.1, duration: 0.6 },
      }}
      viewport={{ once: 1 }}>
      <div className="flex relative justify-center mt-35 max-sm:mt-27 w-[95%] max-lg:w-full mx-auto h-fit ">
        <button
          onClick={() => preSlide()}
          className=" cursor-pointer flex justify-items-center h-fit w-fit text-6xl max-sm:text-2xl my-auto mr-7 
           z-10  text-[#382206] hover:scale-105 transition-all duration-200 ease-in-out active:scale-95
          max-sm:absolute max-sm:text-[#ac866d] max-sm:bg-[#382206] max-sm:px-2.5 max-sm:pb-1 max-sm:rounded-full
          max-sm:inset-0 max-sm:ml-2">
          {"<"}
        </button>
        <div
          className={`w-[80%] max-sm:w-full h-[70vh] max-md:h-80 max-sm:h-[30vh] flex border-0 overflow-hidden rounded-xl max-sm:rounded-none transitioin-all duration-200 ease-in-out shadow-2xl/50`}>
          {slider.map((items) => (
            <img
              className={`w-full h-full object-cover overflow-hidden shrink-0 transition-all duration-300 ease-in-out will-change-transform`}
              style={{ transform: `translateX(-${transSlide}%)` }}
              src={items.URL}
              alt={items.title}
            />
          ))}
        </div>
        <button
          onClick={() => nextslide()}
          className=" cursor-pointer flex justify-items-center h-fit w-fit text-6xl max-sm:text-2xl my-auto ml-7 
          z-10 text-[#382206] hover:scale-105 transition-all duration-200 ease-in-out active:scale-95
          max-sm:absolute max-sm:text-[#ac866d] max-sm:bg-[#382206] max-sm:px-2.5 max-sm:pb-1 max-sm:rounded-full
          max-sm:inset-0 max-sm:ml-auto mr-2">
          {">"}
        </button>
      </div>
      <div className="flex mx-auto mt-0 w-40 h-10 gap-2 justify-center ">
        {slider.map((f, index) => (
          <div
            key={index}
            onClick={() => {
              goToSlide(index);
            }}
            className={`${currentSlide === index ? "bg-[#382206] w-6" : "w-3"} cursor-pointer  h-3 mt-7 border-2 border-[#382206] rounded-full transition-all duration-100 ease-in ${currentSlide === index ? "" : "hover:bg-[#6f4e37]"}`}></div>
        ))}
      </div>
    </motion.div>
  );
};
