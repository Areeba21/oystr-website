import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#101828]">
      <div className="px-[30px] py-5 xl:px-[100px] m-auto flex flex-col gap-[20px] sm:flex-row justify-between items-center sm:h-[100px]">
        {/* Logo */}
        <div className="image w-[98px] h-[33px]">
          <Link href="/">
            <img src="/logo.png" alt="Oystr Logo" className="object-contain cursor-pointer" />
          </Link>
        </div>

        {/* Email + Links */}
        <div className="text-white text-center">
          <p className="text-base font-semibold leading-[24px]">info@oystrapp.com</p>
          <div className="flex justify-center gap-3 mt-1">
            <Link href="/privacy-policy" className="text-sm text-gray-300 hover:text-white underline">
              Privacy Policy
            </Link>
            <span className="text-sm text-gray-400">|</span>
            <Link href="/support" className="text-sm text-gray-300 hover:text-white underline">
              Support
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-white">
          <p className="text-base font-normal leading-[24px]">© 2023 Oystr</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;