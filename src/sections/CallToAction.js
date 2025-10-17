"use client"

import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'framer-motion';
import starBg from '@/assets/stars.png'
import gridLines from '@/assets/grid-lines.png'
import { useEffect, useRef } from 'react';

export const CallToAction = () => {
  const sectionRef = useRef(null)
  const continerRef = useRef(null)

  const {scrollYProgress} = useScroll({
    target:sectionRef,
    offset:["start end", "end start"]
  })

  const backgroundPositionY = useTransform(scrollYProgress, [1,0], [-300, 300])

  const useRelativeMouse = (to)=>{
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const updateMousePosition = (event)=>{
      if(!to.current) return;
      const {top, left} = to.current.getBoundingClientRect();
      mouseX.set(event.x - left)
      mouseY.set(event.y - top)
    }
    useEffect(()=>{
      window.addEventListener("mousemove", updateMousePosition)

      return () =>{
        window.removeEventListener("mousemove", updateMousePosition)
      }
    }, [])

    return[mouseX, mouseY];
  }

  const [mouseX, mouseY] = useRelativeMouse(continerRef)

  const maskImage = useMotionTemplate`radial-gradient(50% 50% at ${mouseX}px ${mouseY}px, black, transparent)`
  
return (
    <section className="py-20 md:py-24">
      <div className="container">
        <motion.div
          className=" border border-white/15 py-24 rounded-lg overflow-hidden relative group "
          style={{
            backgroundImage: `url(${starBg.src})`,
            backgroundPositionY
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
          <div
            className="absolute inset-0 bg-[rgb(133,13,51)] bg-blend-overlay [mask-image:radial-gradient(50%_50%_at_50%_35%,black,transparent)] group-hover:opacity-0 transition duration-700 "
            style={{
              backgroundImage: `url(${gridLines.src})`
            }}
          ></div>
           <motion.div
          ref={continerRef}
            className="absolute inset-0 bg-[rgb(133,13,51)] bg-blend-overlay opacity-0 group-hover:opacity-100 transition duration-700 "
            style={{
              maskImage,
              backgroundImage: `url(${gridLines.src})`
            }}
          ></motion.div>
          <div className=" relative">
            <h2 className="text-5xl md:text-6xl max-w-sm mx-auto font-medium text-center tracking-tighter">
              Ai-driven SEO for Everyone
            </h2>
            <p className="text-white/70 text-center text-lg md:text-xl px-4 mt-5 tracking-tight max-w-sm mx-auto">
              Achive clear, impactfull results with out complexity
            </p>
            <div className=" w-full flex justify-center mt-10">
              <div className="relative after:content-[''] after:absolute after:inset-0 after:bg-[rgb(133,13,51)] after:mix-blend-soft-light before:content-[''] before:absolute before:inset-0 before:border before:border-white/10 before:z-10 before:rounded-lg ">
                <button className=" px-6 py-2 border border-white/5 bg-[linear-gradient(to_bottom_left,rgb(140,69,255,.3),black)] rounded-lg "> Join WishList</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
