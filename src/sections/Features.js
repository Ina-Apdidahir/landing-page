"use client";

import { DotLottiePlayer } from "@dotlottie/react-player";
import productImage from "@/assets/product-image.png";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionTemplate, useMotionValue } from "framer-motion";

const tabs = [
  {
    icon: "/assets/lottie/vroom.lottie",
    title: "User-friendly dashboard",
    isNew: false,
    backgroundPositionX: 0,
    backgroundPositionY: 0,
    backgroundSizeX: 150,
  },
  {
    icon: "/assets/lottie/click.lottie",
    title: "One-click optimization",
    isNew: false,
    backgroundPositionX: 98,
    backgroundPositionY: 100,
    backgroundSizeX: 135,
  },
  {
    icon: "/assets/lottie/stars.lottie",
    title: "Smart keyword generator",
    isNew: true,
    backgroundPositionX: 100,
    backgroundPositionY: 27,
    backgroundSizeX: 177,
  },
];

const FeaturedTabs = ({ icon, title, isNew, selected, onClick }) => {
  const dotLottieRef = useRef(null);
  const tabRef = useRef(null);

  const handleTabHover = () => {
    if (!dotLottieRef.current) {
      console.error("DotLottiePlayer ref is not available");
      return;
    }
    dotLottieRef.current.seek(0);
    dotLottieRef.current.play();
  };

  const xpercentage = useMotionValue(0);
  const ypercentage = useMotionValue(0);
  const maskImage = useMotionTemplate`radial-gradient(80px 80px at ${xpercentage}% ${ypercentage}%, black, transparent)`;

  useEffect(() => {
    if (!tabRef.current) return;

    const { height, width } = tabRef.current.getBoundingClientRect();
    const circumference = height * 2 + width * 2;
    const times = [
      0,
      width / circumference,
      (width + height) / circumference,
      (width * 2 + height) / circumference,
      1,
    ];

    const options = {
      times,
      duration: 4,
      repeat: Infinity,
      ease: "linear",
      repeatType: "loop",
    };

    animate(xpercentage, [0, 100, 100, 0, 0], options);
    animate(ypercentage, [0, 0, 100, 100, 0], options);
  }, []);

  return (
    <div
      onClick={onClick}
      ref={tabRef}
      onMouseEnter={handleTabHover}
      className="border border-white/15 flex p-2.5 rounded-xl gap-2.5 items-center lg:flex-1 relative"
    >
      {selected && (
        <motion.div
          style={{
            maskImage,
          }}
          className="absolute inset-0 border border-[#A369FF] -m-px rounded-xl"
        ></motion.div>
      )}
      <div className="h-12 w-12 border border-white/15 rounded-lg inline-flex items-center justify-center">
        <DotLottiePlayer
          ref={dotLottieRef}
          autoplay
          src={icon}
          className="h-5 w-5"
        />
      </div>
      <div className="font-medium">{title}</div>
      {isNew && (
        <div className="text-xs px-2 py-0.5 bg-[#8C44ff] text-black font-semibold">
          New
        </div>
      )}
    </div>
  );
};

export const Features = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const backgroundPositionX = useMotionValue(tabs[0].backgroundPositionX)
  const backgroundPositionY = useMotionValue(tabs[0].backgroundPositionY)
  const backgroundSizeX = useMotionValue(tabs[0].backgroundSizeX)

  const backgroundPosition = useMotionTemplate `${backgroundPositionX}% ${backgroundPositionY}%`
  const backgroundSize = useMotionTemplate`${backgroundSizeX}% auto`

  const HandledSelectedTab =(index)=>{
     setSelectedTab(index)

     animate(
      backgroundSizeX,
      [backgroundSizeX.get(), 100, tabs[index].backgroundSizeX],
      {
        duration: 2,
        ease: 'easeInOut'
      }
     )

     animate(
      backgroundPositionX,
      [backgroundPositionX.get(), 100, tabs[index].backgroundPositionX],
      {
        duration: 2,
        ease: 'easeInOut'
      }
     )

     animate(
      backgroundPositionY,
      [backgroundPositionY.get(), 100, tabs[index].backgroundPositionY],
      {
        duration: 2,
        ease: 'easeInOut'
      }
     )
  }
  return (
    <section className="py-20 md:py-24">
      <div className="container">
        <h2 className="text-5xl md:text-6xl font-medium text-center tracking-tighter">
          Elevate Your SEO Efforts
        </h2>
        <p className="text-white/70 text-lg md:text-xl max-w-2xl tracking-tighter text-center mt-5 mx-auto">
          From small startups to large enterprises, our AI-driven tool has
          revolutionized the way businesses approach SEO.
        </p>
        <div className="mt-10 flex flex-col lg:flex-row gap-3">
          {tabs.map((tab, tabIndex) => (
            <FeaturedTabs
              key={tab.title}
              {...tab}
              onClick={() =>{
                HandledSelectedTab(tabIndex)
                 setSelectedTab(tabIndex)}}
              selected={selectedTab === tabIndex}
            />
          ))}
        </div>
        <div className="border border-white/20 p-2.5 rounded-xl mt-3">
          <motion.div
            className="aspect-video bg-cover border border-white/20 rounded-lg"
            style={{
              backgroundPosition,
              backgroundSize,
              backgroundImage: `url(${productImage.src})`,
            }}
          ></motion.div>
        </div>
      </div>
    </section>
  );
};
