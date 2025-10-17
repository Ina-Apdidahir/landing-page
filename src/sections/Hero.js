"use client"
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

import logo from '@/assets/Asset28.png'
import starBg from '@/assets/stars.png'
import uiux from '@/assets/user-interface.png'
import appdev from '@/assets/mobile-development.png'
import branding from '@/assets/branding.png'
import captre from '@/assets/video-camera.png'
import software from '@/assets/software-dev.png'
import marketting from '@/assets/laptop.png'


import { useRef } from 'react';
import Image from 'next/image';

export const Hero = () => {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundPositionY = useTransform(
    scrollYProgress,
    [0, 1],
    [-300, 300]
  )

  return (
    <motion.section
      ref={sectionRef}
      className="h-[492px] md:h-[750px] flex items-center overflow-hidden relative 
    [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      style={{
        backgroundImage: `url(${starBg.src})`,
        backgroundPositionY,
      }}
      animate={{
        backgroundPositionX: starBg.width
      }}
      transition={{
        repeat: Infinity,
        duration: 120,
        ease: 'linear'
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(75%_75%_at_center_center,rgb(133,13,51,.35)_15%,rgb(63,0,36,.35)_78%,transparent)]"></div>
      {/* start planet */}
      {/* <div className="absolute h-64 w-64 md:h-96 md:w-96 bg-[#850d33] rounded-full border border-white/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(50%_50%_at_16.8%_18.3%,white,rgb(133,13,51)_37.7%,rgb(133,13,51))] shadow-[-20px_-20px_50px_rgb(255,255,255,.5),-20px_-20px_80px_rgb(255,255,255,.1),0_0_50px_rgb(133,13,51)]">
        <img src={logo.src} className="absolute top-0 right-1" alt="logo" />
      </div> */}
      <img src={logo.src} className="absolute h-64 w-64 md:h-96 md:w-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" alt="logo" />

      {/* end planet */}
      {/* start ring 1 */}
      <motion.div
        style={{
          translateY: "-50%",
          translateX: "-50%"
        }}
        animate={{
          rotate: "1turn"
        }}
        transition={{
          repeat: Infinity,
          duration: 60,
          ease: 'linear'
        }}
        className='absolute h-[344px] w-[344px] md:h-[580px] md:w-[580px] border border-white/40 rounded-full left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2 opacity-45 '>
        {/* <div
          className='absolute h-2 w-2 left-0 top-1/2 rounded-full -translate-x-1/2 -translate-y-1/2'></div> */}

        <img
          className='absolute h-8 lg:h-10 w-8 lg:w-10 left-0 top-1/2 rounded-full -translate-x-1/2 -translate-y-1/2'
          src={branding.src}
        />

        <img
          className='absolute h-8 lg:h-10 w-8 lg:w-10 left-1/2 top-0 rounded-full -translate-x-1/2 -translate-y-1/2'
          src={marketting.src}
        />

        <img
          className='absolute h-8 lg:h-10 w-8 lg:w-10 left-1/2 top-full rounded-full -translate-x-1/2 -translate-y-1/2'
          src={uiux.src}
        />

        {/* <div className='absolute h-2 w-2 bg-white left-1/2 top-0 rounded-full -translate-x-1/2 -translate-y-1/2'></div> */}
        {/* <div className='absolute h-5 w-5 border border-white left-full top-1/2 rounded-full -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center'>
          <div className='h-2 w-2 bg-white rounded-full '></div>
        </div> */}
        <img
          className='absolute h-8 lg:h-10 w-8 lg:w-10 left-full top-1/2 rounded-full -translate-x-1/2 -translate-y-1/2'
          src={software.src}
        />
      </motion.div>
      {/* end ring1 */}

      {/* start ring2 */}
      <motion.div
        style={{
          translateY: "-50%",
          translateX: "-50%"
        }}
        animate={{
          rotate: "-1turn"
        }}
        transition={{
          repeat: Infinity,
          duration: 60,
          ease: 'linear'
        }}
        className='absolute h-[444px] w-[444px]  md:h-[780px] md:w-[780px] border border-white/20 rounded-full left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2 border-dashed'></motion.div>
      {/* end ring2 */}

      {/* start ring3 */}
      <motion.div
        style={{
          translateY: "-50%",
          translateX: "-50%"
        }}
        animate={{
          rotate: "1turn"
        }}
        transition={{
          repeat: Infinity,
          duration: 90,
          ease: 'linear'
        }} className='absolute h-[544px] w-[544px] md:h-[980px] md:w-[980px] border border-white/40 rounded-full left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2 opacity-45 '>
        <img
          className='absolute h-8 lg:h-10 w-8 lg:w-10 left-0 top-1/2 rounded-full -translate-x-1/2 -translate-y-1/2'
          src={appdev.src}
        />
        <img
          className='absolute h-8 lg:h-10 w-8 lg:w-10 left-1/2 top-full rounded-full -translate-x-1/2 -translate-y-1/2'
          src={captre.src}
        />
        <svg
          className='absolute text-white h-8 lg:h-10 w-8 lg:w-10 left-1/2 top-0 rounded-full -translate-x-1/2 -translate-y-1/2'
          id="Bahan_copy_2" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" data-name="Bahan copy 2"><g fill="currentColor"><path d="m14.44 17.83a4.91011 4.91011 0 0 0 -4.9 4.91v24.43a4.91006 4.91006 0 0 0 4.9 4.91h35.12a4.91006 4.91006 0 0 0 4.9-4.91v-24.43a4.91011 4.91011 0 0 0 -4.9-4.91zm33.02 8.93a3.15 3.15 0 1 1 .0001-6.30005 3.15 3.15 0 1 1 -.0001 6.30005zm-15.46-2.01c5.94 0 10.78 4.58 10.78 10.21-.60278 13.53253-20.95955 13.52822-21.56-.00011 0-5.62989 4.84-10.20989 10.78-10.20989z" /><path d="m41.29 15.83-1.83-2.34a4.50511 4.50511 0 0 0 -3.58-1.57h-7.76a4.54043 4.54043 0 0 0 -3.59 1.57l-1.82 2.34zm-11.22-2.96h4.85a1.00015 1.00015 0 0 1 0 2h-4.85a1.00013 1.00013 0 0 1 0-2z" /><path d="m32 43.16c4.84 0 8.78-3.68 8.78-8.2-.45046-10.881-17.11151-10.87762-17.56007.00009.00007 4.51991 3.94007 8.19991 8.78007 8.19991z" /><path d="m51.06 16a2.24844 2.24844 0 0 0 -2.21-1.75h-2.77a2.2605 2.2605 0 0 0 -2.17 1.58c1.14407.05184 6.12369-.14691 7.15.17z" /><path d="m47.46 22.46a1.15024 1.15024 0 1 0 .00007 2.3 1.15024 1.15024 0 1 0 -.00007-2.3z" /><path d="m56.75 4h-6.64355a1 1 0 0 0 0 2h6.64355a1.25116 1.25116 0 0 1 1.25 1.25v6.75a1.00019 1.00019 0 0 0 2-.00007v-6.74993a3.25377 3.25377 0 0 0 -3.25-3.25z" /><path d="m59 49.10645a.99973.99973 0 0 0 -1 1v6.64355a1.25116 1.25116 0 0 1 -1.25 1.25h-6.75a1 1 0 0 0 0 2h6.75a3.25377 3.25377 0 0 0 3.25-3.25v-6.64355a.99973.99973 0 0 0 -1-1z" /><path d="m13.89355 58h-6.64355a1.25116 1.25116 0 0 1 -1.25-1.25v-6.75a1.00019 1.00019 0 0 0 -2 .00007v6.74993a3.25377 3.25377 0 0 0 3.25 3.25h6.64355a1.00019 1.00019 0 0 0 0-2z" /><path d="m5 14.89355a.99973.99973 0 0 0 1-1v-6.64355a1.25116 1.25116 0 0 1 1.25-1.25h6.75a1 1 0 0 0 0-2h-6.75a3.25377 3.25377 0 0 0 -3.25 3.25v6.64355a.99973.99973 0 0 0 1 1z" /></g>
        </svg>
        <svg
          className='absolute h-8 lg:h-10 w-8 lg:w-10 text-white left-full top-1/2 -translate-x-1/2 -translate-y-1/2'
          fill="currentColor" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g id="data_database_mysql_server_sql_storage"><g><g><path d="m16.186 191.542c-10.454 5.528-16.186 11.513-16.186 17.764v93.388c0 27.986 114.617 50.678 256 50.678s256-22.691 256-50.678v-93.388c0-6.251-5.732-12.235-16.186-17.764-36.359 19.226-130.005 32.913-239.814 32.913s-203.455-13.687-239.814-32.913z" /></g><g><path d="m16.186 350.17c-10.454 5.529-16.186 11.514-16.186 17.764v93.389c0 27.986 114.617 50.677 256 50.677s256-22.691 256-50.678v-93.389c0-6.25-5.732-12.234-16.186-17.764-36.359 19.226-130.005 32.915-239.814 32.915s-203.455-13.689-239.814-32.914z" /></g><path d="m256 0c-141.383 0-256 22.689-256 50.679v93.387c0 27.988 114.617 50.678 256 50.678s256-22.689 256-50.678v-93.387c0-27.99-114.617-50.679-256-50.679z" /></g></g><g id="Capa_1" />
        </svg>
      </motion.div>
      {/* end ring3 */}

      <div className='container relative mt-16'>
        {/* <h1 className='text-8xl md:text-[168px] font-semibold tracking-tighter text-transparent bg-clip-text text-center bg-[radial-gradient(100%_100%_at_top_left,white,white,rgb(74,32,138,0.5))]'>
          AI SEO
        </h1>
        <p className='text-lg md:text-xl max-w-xl mx-auto text-white/70 mt-5 text-center'>
          Evelete your site visibility effortless with AI where smart technology
          meets user friendly SEO
        </p> */}
        {/* <Image src={logo.src} className='w-32 h-32' /> */}
      </div>
    </motion.section>
  )
};
