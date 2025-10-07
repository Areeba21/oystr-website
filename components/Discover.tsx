import React from "react";

const Discover = () => {
  return (
    <>
      <div className="container m-auto px-4 py-15 sm:px-6 md:px-10 lg:px-[30px] hidden sm:block bg-white text-[#15191C]">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Text section */}
          <div className="lg:col-span-3  flex flex-col justify-center text-center md:text-left 2xl:pl-20  lg:text-left mt-10 lg:mt-5">
            <h1 className="text-5xl md:text-5xl lg:text-5xl 2xl:text-5xl font-semibold text-balance leading-[52px] ">
              Need inspiration? <br/> We've got you
            </h1>
            <p className=" md:text-base lg:text-base font-normal text-[#15191C] mt-3  leading-[28px]">
              The 'Threads' feature is perfect for the times when you're
              strapped<br/> for ideas and need some inspiration.
            </p>
            <div className="flex flex-col sm:flex-row  lg:justify-start gap-10 lg:gap-5 xl:gap-10 2xl:gap-20 mt-10 lg:mt-20">
              <div className="flex flex-col items-center sm:items-start space-y-1 text-center sm:text-left text-[#15191C]">
                <img src="headphone.png" alt="" />
                <p className="md:text-2xl lg:text-xl xl:text-2xl 2xl:text-2xl font-semibold">
                  Discover and Explore
                </p>
                <p className="md:text-base lg:text-base font-normal max-w-[270px]">
                  Discover new experiences with our themed Threads.
                </p>
              </div>
              <div className="flex flex-col items-center sm:items-start space-y-1 text-center sm:text-left text-[#15191C]">
                <img src="market.png" alt="" />
                <p className="md:text-2xl lg:text-xl xl:text-2xl 2xl:text-2xl font-semibold">
                  Book and Modify Bookings
                </p>
                <p className="text-base md:text-base lg:text-base font-normal">
                  We inspire, you book. Simple.
                </p>
              </div>
            </div>
          </div>

          {/* Image section */}
          <div className="hidden lg:flex justify-center items-center lg:col-span-2   mt-10 lg:mt-0">
            <img src="mobile1.png" alt="" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Discover;