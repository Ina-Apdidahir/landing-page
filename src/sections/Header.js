"use client"
import { useState } from 'react'
import Logo from '@/assets/Asset28.png'
import Menue from '@/assets/icon-menu.svg'

export const Header = () => {
  const [showNav, setShowNav] = useState(false);
  return (
    <header className="py-4 sticky top-0 z-10 ">
      <div className="flex items-center justify-between p-3 border border-white/15 backdrop-blur-sm rounded-sm">
        <div className="">
          <img src={Logo.src} className="w-8 h-8" />
        </div>
        <div className="hidden md:block">
          <nav className="flex gap-4 lg:gap-8 items-center text-[15px] uppercase">
            <a href=''>Home</a>
            <a href=''>About</a>
            <a href=''>Testimonial</a>
            <a href=''>Pricing</a>
            <a href=''>Contact</a>
          </nav>
        </div>
        {/* <div className="  ">
          <Menue className="w-8 h-8 lg:hidden" />
        </div> */}

        <div className="hidden max-lg:block z-30 "
         onClick={() => setShowNav((prev) => !prev)}
          >
          {/* <img
            className=' sm:ml-10 transition-all duration-300  '
            onClick={() => setShowNav((prev) => !prev)}
            src={showNav ? close : menu} width={26} alt="Menu" /> */}
          {showNav ?
            <svg 
            className="w-10 "
            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"></path></svg>
            :
            <svg 
            className="w-10 "
            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z"></path></svg>
          }
        </div>
        {/* Mobile Menu with Transition */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-[rgba(33,14,20,0.7)] backdrop-blur-sm z-20 transition-all duration-[700ms] transform ${showNav ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
            }`}
        >
          <div className="max-container pt-12 flex flex-col max-h-screen overflow-y-auto">

            <ul className="p-4 pt-[4rem] flex flex-col items-center justify-center gap-4 lg:hidden overflow-y-auto max-h-[calc(100vh-24px)]">
              <li
                onClick={() => setShowNav((prev) => !prev)}
                className="relative px-2 py-2 group flex flex-col justify-center gap-6 text-sm md:text-lg uppercase" 
                >
                <a href=''>Home</a>
                <a href=''>About</a>
                <a href=''>Testimonial</a>
                <a href=''>Pricing</a>
                <a href=''>Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};
