"use client";

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const LogoSlider = () => {
  const logos = [
    "Frame 19.png",
    "Frame 20.png",
    "Frame 21.png",
    "Frame 19.png",
    "Frame 22.png",
    "Frame 25.png",
    "Frame 25.png",
    "Frame 25.png",

  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    vertical: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 6 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <div className=" w-full overflow-hidden bg-white py-8">
      <Slider {...settings}>
        {logos.map((logo, index) => (
          <div key={index} className="px-4">
            <img
              src={logo}
              alt={`Logo ${index + 1}`}
              className="w-full h-20 object-contain"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default LogoSlider;