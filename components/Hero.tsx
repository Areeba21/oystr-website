"use client";
import React from "react";

const Hero = () => {
  return (
    <>
      {/* Wrapper for large screen with background image */}
      <section
        className="hidden lg:flex bg-cover bg-center bg-no-repeat bg-[#101828] text-white items-center"
        style={{
          backgroundImage: "url('/bg.png')",
        }}
      >
        <div className="container m-auto px-[150px] 2xl:pb-50 lg:px-[80px] lg:pb-30  xl:pr-20 xl:pt-20 xl:mb-40 ">
          <div className="grid grid-cols-2">
            {/* Left column with text */}
            <div className="flex flex-col justify-center w-full md:pr-60 lg:pr-0 lg:pt-50 xl:pt-40  lg:py-10 2xl:pt-40 2xl:pr-40">
              <h1
                className="font-semibold max-w-[200px]  
    sm:max-w-none text-[40px] md:text-5xl lg:text-[45px] xl:text-[55px] 2xl:text-[55px] "
              >
                Rediscover the city you call home
              </h1>

              <p className="lg:text-xs xl:text-base 2xl:text-base text-balance mt-4">
                Whether you’re a tourist planning an itinerary, a couple looking
                for date-night inspiration or friends looking for something new
                to try – Oystr is your go-to library of fun things to do and new
                places to try.
              </p>
              {/* <div className="flex  gap-5  lg:text-xs xl:text-sm 2xl:text-sm mt-15">
                <button className="bg-[#ffff] text-[#303456] rounded-2xl px-[45px] py-[20px]">
                  USER SIGN UP
                </button>
                <button className="text-[#ffff] px-[40px] py-[20px] border-[#ffff] border-2 rounded-2xl">
                  COMPANY SIGN UP
                </button>
              </div> */}

              <div className="flex gap-4 mt-8">
                <img src="/Group.png" alt="" />
                <img src="/logo1.png" alt="" />
              </div>
            </div>

            {/* Right column (empty) */}
            <div></div>
          </div>
        </div>
      </section>
{/* for small and md screens */}
      <section className="flex lg:hidden bg-[#101828]  text-white items-center">
        <div className="container mx-auto px-[30px] ">
          <div className="flex flex-col justify-center w-full md:pr-45">
            <h1 className="mt-12 text-3xl sm:text-4xl md:text-5xl tracking-[2px]  max-w-[210px] 
    sm:max-w-none font-semibold">
              Rediscover the city you call home
            </h1>
            <p className="text-base text-pretty mt-5 font-normal  ">
              Whether you’re a tourist planning an itinerary, a couple looking
              for date-night inspiration or friends looking for something new to
              try – Oystr is your go-to library of fun things to do and new
              places to try.
            </p>

            {/* <div className="flex flex-col md:flex-row gap-5 text-sm font-semibold md:text-sm mt-5 md:mt-10 pr-20 ">
              <button className="bg-[#ffff] text-[#303456] rounded-2xl px-5 py-5 md:px-[40px] md:py-[15px]">
                USER SIGN UP
              </button>
              <button className="text-[#ffff] border-[#ffff] border-2 rounded-2xl px-5 py-5 md:px-[40px] md:py-[15px]">
                COMPANY SIGN UP
              </button>
            </div> */}

            <div className="flex flex-col md:flex-row gap-4 mt-8 size-auto pb-15">
              <img src="/Group.png" alt="" className="w-40 md:w-40" />
              <img src="/logo1.png" alt="" className="w-40 md:w-40" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;