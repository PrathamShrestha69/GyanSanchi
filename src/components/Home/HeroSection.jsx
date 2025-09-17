import React from "react";
import { Link } from "react-router";
import {
  FaUserFriends,
  FaBookOpen,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const HeroSection = () => {
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from("#head", { y: -100, opacity: 0, duration: 1 });
    tl.from("#para", { y: -100, opacity: 0, duration: 1 }, "-=0.5");
    tl.from(
      "#features",
      {
        y: 100,
        opacity: 0,
        duration: 2,
        scrollTrigger: {
          trigger: "#features",
          start: "top 60%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
        ease: "power2.out",
        stagger: 0.3,
      },
      "-=0.5"
    );
  });

  return (
    <>
      <div className="flex flex-col w-full px-4 md:px-12 lg:px-32">
        <div
          id="head"
          className="text-5xl md:text-7xl lg:text-9xl font-extrabold text-center mt-16 md:mt-24"
        >
          <span className="gradient-text">Sanchi</span> Gyan
        </div>
        <div
          id="para"
          className="text-center mt-6 md:mt-9 mb-8 md:mb-12 px-2 md:px-20 text-base md:text-lg"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi qui ea
          excepturi beatae animi voluptas fugiat cumque nam velit explicabo,
          illo, quae incidunt sapiente repellat dolores obcaecati atque
          corrupti. Sequi.
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-10 text-lg md:text-2xl font-semibold">
          <div className="btn btn-outline btn-accent rounded-3xl mb-4 md:mb-0">
            <a href="#features">Features</a>
          </div>
          <div className="btn btn-primary rounded-3xl">
            <Link to={"/course"}>Courses</Link>
          </div>
        </div>
      </div>
      <div className="flex md:flex-row justify-center items-center gap-10 md:gap-24 lg:gap-60 mt-12 md:mt-24 w-full px-4">
        {/* Users */}
        <div className="flex flex-col items-center mb-8 md:mb-0">
          <FaUserFriends className="text-2xl md:text-4xl mb-2" />
          <span className="font-semibold text-base md:text-lg mb-1">Users</span>
          <span className="text-xl md:text-2xl font-bold">100k+</span>
        </div>
        {/* Courses */}
        <div className="flex flex-col items-center mb-8 md:mb-0">
          <FaBookOpen className="text-xl md:text-4xl mb-2" />
          <span className="font-semibold text-base md:text-lg mb-1">
            Courses
          </span>
          <span className="text-xl md:text-2xl font-bold">50k+</span>
        </div>
        {/* Location */}
        <div className="flex flex-col items-center mb-8 md:mb-0">
          <FaMapMarkerAlt className="text-xl md:text-4xl mb-2" />
          <span className="font-semibold text-base md:text-lg mb-1">
            Location
          </span>
          <span className="text-xl md:text-2xl font-bold">Nepal</span>
        </div>
      </div>
      <div className="flex justify-center items-center mt-10 md:mt-20">
        <FaArrowRight className="text-xl rotate-90  items-center justify-center md:hidden lg:hidden" />
      </div>
    </>
  );
};

export default HeroSection;
