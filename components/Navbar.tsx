import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <>
      <header className="bg-[#101828]">
        <div className="max-w-[1921px] px-[30px] py-[15px] m-auto flex flex-row justify-between items-center h-[100px]">
          <div className="image w-[98px] h-[33px]">
            <Link href="/">
              <img src="/logo.png" alt="Logo" className="object-contain cursor-pointer" />
            </Link>
          </div>

          {/* <div className="hidden xl:flex gap-[25px]">
            <Link href="/login" className="px-[20px] py-[12px] text-white">
              LOG IN
            </Link>
            <Link
              href="/signup"
              className="px-[20px] py-[12px] bg-white text-[#101828] rounded-lg"
            >
              SIGN UP
            </Link>
          </div> */}
        </div>
      </header>
    </>
  );
};

export default Navbar;