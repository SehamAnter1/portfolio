import { useEffect, useState } from "react";
import {
  Animator,
  ScrollContainer,
  ScrollPage,
  batch,
  Fade,
  FadeIn,
  Move,
  MoveIn,
  MoveOut,
  Sticky,
  StickyIn,
  ZoomIn
} from "react-scroll-motion";
import { svgGlare } from "../../assets/Icons";

export default function About() {
  const ZoomInScrollOut = batch(StickyIn(), FadeIn(), ZoomIn());
  const FadeUp = batch(Fade(), Move(), Sticky());
  const name = "SEHAM".split("");
console.log("name",name)



  // const [position, setPosition] = useState({ x: 0, y: 0 });

  // useEffect(() => {
  //   const moveHandler = (e) => {
  //     setPosition({ x: e.clientX, y: e.clientY });
  //   };
  //   window.addEventListener("mousemove", moveHandler);
  //   return () => {
  //     window.removeEventListener("mousemove", moveHandler);
  //   };
  // }, []);
  return (
    <ScrollContainer className="text-center bg-amber-300">
   {/* <div
  className="fixed top-0 left-0 w-14 h-14 rounded-full pointer-events-none 
             bg-gradient-to-r opacity-80
             flex items-center justify-center animate-[pulse_2s_ease-in-out_infinite]"
  style={{
    transform: `translate(${position.x - 16}px, ${position.y - 16}px)`,
  }}
>
    {svgGlare}

        </div> */}
    {/* {svgGlare} */}
          {/* {name.map((letter, index) => ( */}
       <ScrollPage page={0}>
            <div className="flex  items-center justify-center gap-10 w-full h-full text-[40px]  sm:text-[80px]  lg:text-[100px] font-bold">
          <Animator animation={MoveOut(1200, 0)}>S</Animator>
          <Animator animation={MoveIn(1300, 0)}>E</Animator>
          <Animator animation={MoveIn(-1500, 0)}>H</Animator>
          <Animator animation={MoveOut(1000, 0)}>A</Animator>
          <Animator animation={MoveOut(1000, 0)}>M</Animator>
        </div>

      </ScrollPage>
          {/* ))} */}
      {/* Page 1 */}
      <ScrollPage page={0}>
  <div className="relative w-full h-full flex items-center justify-center">
    {/* Background Shapes */}
    <Animator animation={ZoomInScrollOut}>
    <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full opacity-30 blur-2xl">
      s
    </div>
    </Animator>
    <Animator animation={ZoomInScrollOut}>
    <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-blue-400 to-green-400 rounded-full opacity-30 blur-xl">
      e
    </div>

    </Animator>
    {/* Animated Text */}
    <Animator animation={batch(Fade(), Sticky(), MoveOut(0, 200))}>
      <span className="text-lg sm:text-xl lg:text-3xl font-bold text-center">
        Welcome to my portfolio 👋
      </span>
    </Animator>
  </div>
</ScrollPage>

      <ScrollPage page={0}>
        <Animator animation={batch(Fade(), Sticky(), MoveOut(0, 200))}>
          <span className="text-lg  sm:text-xl   lg:text-3xl font-bold text-center">
            Welcome to my portfolio 👋
          </span>
        </Animator>
      </ScrollPage>

      {/* Page 2 */}
      <ScrollPage  page={1}>
        <Animator animation={ZoomInScrollOut}>
          <span className="text-xl  sm:text-2xl  lg:text-4xl font-bold text-center">
            I’m a Frontend Developer specializing in React 🚀
          </span>
        </Animator>
      </ScrollPage >

      {/* Page 3 */}
      <ScrollPage  page={2}>
        <Animator animation={FadeUp}>
          <span className="text-xl  text-balance sm:text-2xl  lg:text-4xl font-semibold text-center">
            I create interactive and smooth web experiences ✨
          </span>
        </Animator>
      </ScrollPage>

      {/* Page 4 */}
      <ScrollPage  page={3}>
        <div className="flex flex-col items-center justify-center gap-5 h-full text-xl  sm:text-2xl  lg:text-3xl font-medium">
          <Animator animation={MoveIn(-1000, 0)}>Responsive UI 🎨</Animator>
          <Animator animation={MoveIn(1000, 0)}>Clean & Scalable Code 💻</Animator>
          <Animator animation={MoveOut(1000, 0)}>Performance Optimization ⚡</Animator>
          <Animator animation={MoveOut(-1000, 0)}>Great User Experience 🏆</Animator>
        </div>
      </ScrollPage>

      {/* Page 5 */}
      <ScrollPage  page={0}>
        <Animator className="grid gap-2" animation={batch(Fade(), Sticky())}>
          <span className="text-xl  sm:text-2xl  lg:text-4xl font-bold ">Thanks for visiting 🙏</span>
          
          <span className="text-lg  sm:text-xl  lg:text-2xl ">
            Feel free to reach out for collaborations or projects
          </span>
        </Animator>
      </ScrollPage>
    </ScrollContainer>
  );
}
