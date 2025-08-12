import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
// import { useLocoScroll } from "../custom_hooks/useLocoScroll";
export default function HorizontalScroll() {
   const containerRef = useRef(null);
//  useLocoScroll(true);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      // نقل حركة Y إلى X
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div
        ref={containerRef}
        className="w-full overflow-x-auto h-full whitespace-nowrap scroll-smooth px-4 py-6 bg-white shadow rounded-lg"
      >
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="inline-block w-72  mx-2 bg-blue-500 text-white text-xl font-bold flex items-center justify-center rounded-lg"
          >
            Item {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}