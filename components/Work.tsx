import React from "react";

const Work = () => {
  return (
    <>
      <section className="bg-[#101828] text-white md:py-[100px] py-[40px] 2xl:px-[200px] overflow-x-hidden">
        <div className="container mx-auto px-4 lg:px-6 xl:max-w-7xl">
          <h1 className="text-center px-[40px] sm:text-[40px] font-semibold text-5xl">How does it work?</h1>
          <p className="text-base font-normal text-center leading-[28px]">Search. Find. Book</p>
          <div className="grid 2xl:grid-cols-3 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-1 px-4 sm:px-6 gap-8 lg:gap-12 pt-10 md:mt-30 lg:mt-12">
            <div className="text-center mt-4">
              <img src="search.png" alt="" className="m-auto w-20 h-20" />
              <h1 className="2xl:text-2xl xl:text-2xl lg:text-lg md:text-2xl text-2xl font-semibold leading-[36px]">
                Search
              </h1>
              <p className="2xl:text-base xl:text-base  lg:text-sm md:text-base text-base font-normal mx-auto w-65  lg:mx-0 lg:w-auto lg:h-auto leading-[28px]">
                Search using our suggestions feature, search engine or threads.
              </p>
              <img
                src="image 6.png"
                alt=""
                className="relative lg:left-40 bottom-60  xl:left-60  2xl:bottom-60 transform md:rotate-65  lg:rotate-0 xl:rotate-0 2xl:rotate-0 hidden lg:block"
              />
              <img
                src="/arrow1.png"
                alt="Example"
                className="block lg:hidden rotate-90 relative right-13 top-17 sm:left-20 md:top-20 md:left-35  lg:top-0 lg:left-0 h-8 md:h-10"
              />
            </div>

            <div className="text-center">
              <img src="discover.png" alt="" className="block mx-auto w-20 h-20" />
              <h1 className="2xl:text-2xl xl:text-2xl lg:text-lg md:text-2xl text-2xl font-semibold hidden lg:block leading-[36px]">
                Discover Your Experience
              </h1>
               <h1 className="2xl:text-2xl xl:text-2xl lg:text-lg md:text-2xl text-2xl font-semibold block lg:hidden leading-[36px]">
                Discover
              </h1>
              <p className="2xl:text-base xl:text-base  lg:text-sm md:text-base text-base font-normal md:mx-auto lg:mx-0 lg:w-auto lg:h-auto leading-[28px]">
                Browse through the results and decide<br/> on what tickles your
                fancy.
              </p>
              <img
                src="image 6.png"
                alt=""
                className="relative top-3 left-62 rotate-x-210 hidden lg:block"
              />
              <img
                src="/image 6.png"
                alt="Example"
                className="block lg:hidden rotate-90 relative top-18 left-55 sm:left-90 md:top-20 md:left-110 lg:top-0 lg:left-0 h-8 md:h-10"
              />
            </div>
            <div className="text-center mt-8 md:mt-5">
              <img src="book.png" alt="" className="mx-auto w-20 h-20" />

              <h1 className="2xl:text-2xl xl:text-2xl lg:text-lg md:text-2xl text-2xl font-semibold leading-[36px]">
                Book and Enjoy
              </h1>
              <p className="2xl:text-base xl:text-base lg:text-sm md:text-base text-base font-normal leading-[28px]">
                Book and enjoy!.
              </p>
              <img
  src="image 7.png"
  alt=""
  className="relative
             left-40 bottom-54
             sm:left-70
             md:left-85 md:bottom-53
             lg:left-35 lg:bottom-54
             xl:left-45 xl:bottom-54
             2xl:left-45 2xl:bottom-54"
/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Work;