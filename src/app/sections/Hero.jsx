import Tilt from 'react-parallax-tilt';
import { logo, task_img } from '../../assets/images/Images';
// import { useLocoScroll } from '../custom_hooks/useLocoScroll';
import { useEffect, useRef } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from '../components/Button';
import { GoMoveToBottom } from "react-icons/go";
import { MdArrowOutward } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);
export default function Hero() {

  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        ".title",
        { y: 0, opacity: 1, duration: 1.05, },
        {
          y: 120,
          opacity: 1,
          duration: 0.05,
          scrollTrigger: {
            trigger: ".title",
            start: "top 25%",
            end: "top 0%",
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
        },)
      gsap.fromTo(
        ".control-bar",
        { y: 0, opacity: 1, duration: 1.05, },
        {
          y: 60,
          opacity: 1,
          duration: 0.05,
          scrollTrigger: {
            trigger: ".title",
            start: "top 20%",
            end: "top 10%",
            scrub: true,
            markers: false,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);
  return (
      <section className="min-h-screen  flex justify-center text-center w-full">
        <div ref={sectionRef} className="grid m-auto relative z-[999999999] w-fit gap-[20px] items-center h-fit justify-center ">
          <h1 className="title text-6xl font-bold ">Hello, I'm Seham</h1>
          <p className="subtitle text-2xl">Frontend Developer / Creative Coder</p>
          <div className="flex control-bar items-center  gap-6 justify-between">

            <Button size={"full"} text={"Download CV"}>
              <GoMoveToBottom size={22} />
            </Button>

            <Button variant='outline' size={"full"} text={"Github"}>
              <MdArrowOutward size={22} />
            </Button>
          </div>
        </div>
      </section>
  );
}
