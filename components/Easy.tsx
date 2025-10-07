import React from "react";

const Easy = () => {
  return (
    <section className="bg-[#101828] text-white">
      <div className="container mx-auto lg:px-[80px] xl:px-[20px] 2xl:px-[100px]">
        {/* Header section */}
        <div className="grid lg:grid-cols-5 pt-10 pl-8 pb-5 md:px-[40px] lg:p-0">
          <div className="col-span-3 text-[36px] sm:text-4xl md:text-5xl  2xl:pr-30  lg:text-4xl xl:text-5xl 2xl:text-5xl font-semibold md:py-10 lg:py-15 xl:py-20 2xl:py-20">
            <h1>Easily discover bars, restaurants and activities</h1>
          </div>
          <div className="col-span-2 lg:py-18 xl:py-24 2xl:py-24">
            <p className="text-base sm:text-base md:text-base lg:text-xs xl:text-sm 2xl:text-base font-normal text-left  xl:pl-12 2xl:pl-13 lg:leading-[28px]">
              Fancy a cocktail? Feeling peckish? How about trying out a new
              activity? With Oystr, there's always something to do.
            </p>
          </div>
        </div>

        {/* Main content section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* White Block */}
         <div className="bg-white p-6 lg:pt-10 lg:px-4 lg:pb-0 md:pt-10 md:px-15 md:pb-0 pt-10 pl-10 pb-5 md:flex md:flex-row md:items-center md:justify-between lg:h-full lg:col-span-4 xl:hidden">
  {/* This entire block is hidden on XL and above */}
  {/* Text */}
  <div className="flex flex-col lg:justify-start md:justify-center gap-2 text-[#101828]flex-1 h-full">
    <h1 className="text-2xl sm:text-2xl md:text-2xl xl:text-2xl lg:text-2xl font-semibold text-balance text-[#101828] leading-[36px]">
      Explore your curated feed of places to go
    </h1>
    <p className="mt-3 md:mt-3 text-base sm:text-base font-normal xl:text-base  lg:text-xs xl:w-90 lg:w-62 md:w-90 w-70 text-[#101828] leading-[28px]">
      Bookmark your favorite spots and create a bucket list of experiences to
      tick off, one by one.
    </p>
  </div>

  {/* Image for medium screens (hidden on lg and xl) */}
  <img
    src="mobile.png"
    alt="Oystr app feed"
    className="hidden md:block lg:hidden w-60 h-60 flex-shrink-0 sm:mt-8"
  />

  {/* Image for large screens (hidden on md and xl) */}
  <img
    src="mobile2.png"
    alt="Oystr app feed"
    className="hidden lg:block md:hidden relative right-60 top-20 sm:mt-8"
  />
</div>

{/* --- */}

{/* This entire block is ONLY for XL and above screens */}
<div className="hidden xl:block relative overflow-hidden bg-white text-[#101828] lg:col-span-4 h-auto ">
  {/* Text - adapted for XL layout */}
  <div className="z-10 relative p-7 2xl:pr-30 2xl:pl-10">
    <h1 className="text-2xl font-semibold ">
      Explore your curated<br/> feed of places to go
    </h1>
    <p className="mt-3 text-base font-normal xl:w-90 2xl:w-90">
      Bookmark your favorite spots and create a bucket list of experiences to
      tick off, one by one.
    </p>
  </div>

  {/* Image for XL and above screens, with cropping */}
  <img
    src="mobile2.png"
    alt="Oystr app feed"
    className="absolute xl:left-[170px] xl:top-75 xl:h-[400px] xl:w-[300px] xl:object-cover xl:z-0 2xl:top-70 2xl:left-60"
  />
</div>
          {/* Blue & Pink blocks container */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {/* Blue Block */}
            <div className="flex flex-col p-6 lg:p-0 md:pt-10 md:px-15 md:pb-0 md:flex-row lg:gap-10 xl:gap-0 lg:px-1 md:gap-16 bg-[#C4F5FC] flex-1">
              <img
                src="mobile4.png"
                alt="Booking screen"
           
                className="mx-auto  mt-4 lg:mt-3 md:mt-0 md:w-60 lg:h-60 lg:w-60   xl:h-auto xl:w-auto "
              />
    <div className="block sm:hidden w-screen relative left-1/2 -translate-x-1/2">
  <hr className="h-[20px] bg-[#101828] border-0 m-0" />
</div>
              <div className="flex flex-col justify-center px-4 py-12 lg:pl-0 xl:pr-25 xl:pl-10  text-[#101828] 2xl:pl-30">
                <h1 className="text-2xl sm:text-2xl md:text-2xl lg:text-xl xl:text-2xl 2xl:text-2xl  font-semibold pt-5 leading-[36px]">
                  Book your experience <br/> directly on the app
                </h1>
                <p className="mt-3  text-base sm:text-base md:text-base font normal xl:text-base lg:text-sm lg:pr-0 xl:pr-15 2xl:pr-10 leading-[28px]">
                  Oystr not only allows you to discover new experiences, but
                  also book them - secure your booking on our platform today!
                </p>
              </div>
            </div>

            {/* Pink Block */}
            <div className="flex flex-col-reverse lg:p-0 md:pt-10 md:pr-15 md:pl-15 md:pb-0 xl:pr-5 xl:pl-1 2xl:pr-3 md:flex-row bg-[#FFD6E0] flex-1">
              <div className="flex flex-col justify-center text-[#101828] flex-1 px-8 py-12 lg:p-6 md:pl-0  md:pr-18 2xl:pl-10 ">
                <h1 className="text-2xl sm:text-2xl md:text-2xl 2xl:text-2xl xl:text-2xl lg:text-xl font-semibold 2xl:pr-30 leading-[36px]">
                  For your city and cities<br/> worldwide
                </h1> 
                <p className="mt-3 text-base sm:text-base md:text-base font-normal xl:text-base lg:text-sm xl:pr-18 2xl:pr-30 leading-[28px]">
                  The days of hopelessly searching are over! Oystr's
                  easy-to-use platform was designed to help you find something
                  to do in seconds, not minutes.
                </p>
              </div>
               <div className="block sm:hidden w-screen relative left-1/2 -translate-x-1/2">
  <hr className="h-[20px] bg-[#101828] border-0 m-0" />
</div>

              <img
  src="Frame 28.png"
  alt="Worldwide search"
  className="mx-auto md:w-60 lg:h-60 lg:w-60 xl:h-auto xl:w-auto"
/>
              
            </div>
            
          </div>
 
        </div>

      </div>
       <div className="hidden md:block lg:hidden w-screen relative left-1/2 -translate-x-1/2">
  <hr className="h-[30px] bg-[#101828] border-0 m-0" />
</div>
    </section>
  
  );
};

export default Easy;