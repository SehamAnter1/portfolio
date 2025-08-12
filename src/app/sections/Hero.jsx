import Tilt from 'react-parallax-tilt';
import { logo, task_img } from '../../assets/images/Images';
// import { useLocoScroll } from '../custom_hooks/useLocoScroll';
import { motion, useScroll, useTransform ,useMotionValue } from "framer-motion";
import LocomotiveScroll from "locomotive-scroll";
import { useEffect, useRef } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export default function Hero() {

 const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
    gsap.fromTo(
        ".title",
        { y: 0, opacity:1,duration: 1.05, },
        {
          y: 120,
          opacity: 1,
          duration: 0.05,
          scrollTrigger: {
            trigger: ".title",
            start: "top 40%",
            end: "top 10%",
            scrub: true,
            markers: false, 
          },
        }
      );

      gsap.fromTo(
        ".subtitle",
        { y: -50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 50,
          scrollTrigger: {
            trigger: ".subtitle",
            start: "top 100%",
            end: "top 60%",
            scrub: true,
            markers: false,
          },
        }, )
    }, sectionRef);

    return () => ctx.revert();
  }, []);
   const svgGlare = (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
    >
      <radialGradient id="glareGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="red" stopOpacity="0.9" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <circle cx="100" cy="100" r="100" fill="url(#glareGradient)" />
    </svg>
  );

  return (
    <>
  <main className="min-h-screen  flex justify-center text-center w-full">
      <section ref={sectionRef} className="grid m-auto relative z-[999999999] w-fit gap-[20px] items-center h-fit justify-center ">
        <h1 className="title text-6xl font-bold ">Hello, I'm Seham</h1>
        <p className="subtitle text-2xl">Frontend Developer / Creative Coder</p>

      </section>

  </main>
        <Tilt 
        
        glareEnable={true} glareMaxOpacity={0.9} glareColor="green" glarePosition="all" glareBorderRadius="0px"
           glareCustomElement={svgGlare}
        className={" relative z-[999999999999] mx-auto "} 
        // tiltMaxAngleX={30} tiltMaxAngleY={30} scale={1.105}
        >
          <div className="w-60 h-60  bg-amber-500 flex items-center justify-center  font-bold rounded-lg shadow-lg cursor-pointer">
            Hover Me
          </div>
        {/* {svgGlare} */}
        </Tilt>
           <Tilt
      className="my-10   mx-auto sm:w-[500px] relative z-[999999999999] h-[200px] "
      tiltMaxAngleX={135}
      tiltMaxAngleY={135}
      perspective={900}
      scale={1.1}
      transitionSpeed={1000}
      gyroscope={true}
    >
      <img src={logo} className="inner-element " alt="NYC" />
    </Tilt>
    </>
  );
}
