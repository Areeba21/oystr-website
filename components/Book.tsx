import React from "react";

const Book = () => {
  return (
    <>
      {
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image section */}
            <div className="w-full hidden sm:block md:block h-full lg:block order-2 lg:order-none">
              <img
                src="Rectangle.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>


            {/* Text section */}
            <div className="px-4 sm:px-6 md:py-30 md:pl-25 md:pr-40 lg:pl-15 lg:pr-2 lg:pt-20 lg:pb-10 xl:px-25 xl:pt-40 2xl:pl-30 2xl:pr-100 2xl:pt-60 py-10 text-[#101828] bg-white order-1 lg:order-none">
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-5xl 2xl:text-5xl font-semibold">
                Discover and Book<br/> Experiences From<br/> One Place
              </h1>
              <p className="text-base font-normal sm:text-base md:text-base lg:text-xl mt-4">
                Sign up today — the world is your{" "}
                <span className="font-bold">Oystr</span>
              </p>
              {/* <div className=" hidden md:flex flex-col sm:flex-row sm:gap-3 text-sm mt-8 font-poppins">
                <button className="bg-[#101828] text-white md:text-sm font-semibold rounded-2xl px-10 py-4 lg:px-10 lg:py-4 xl:px-10 xl:py-5  w-full sm:w-auto">
                  USER SIGN UP
                </button>
                <button className="text-[#101828] border-[#101828] border-2 md:text-sm font-semibold rounded-2xl px-10 py-4  lg:px-10 lg:py-4 xl:px-10 xl:py-5  w-full sm:w-auto">
                  COMPANY SIGN UP
                </button>
              </div> */}
            </div>
          </div>
        </section>
      }
    </>
  );
};

export default Book;