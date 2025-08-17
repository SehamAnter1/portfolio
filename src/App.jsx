import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, useContext, useEffect } from "react";
import "locomotive-scroll/dist/locomotive-scroll.css";

// Not_Found
const Not_Found = lazy(() => import("./app/pages/Not_Found"));


// lng
import { useTranslation } from "react-i18next";
import cookies from "js-cookie";
import AuthContext from "./app/Context/AuthContext.jsx";
import { useLocoScroll } from "./app/custom_hooks/useLocoScroll.js";
import Hero from "./app/sections/Hero.jsx";
import Projects from "./app/sections/Projects.jsx";
import New_Projects from "./app/sections/New_Projects.jsx";
import About from "./app/sections/About.jsx";
import InteractiveParticles from "./app/sections/Twinkles.jsx";
import DropletCursor from "./app/components/Custom_Cursor.jsx";
import Main_Header from "./app/root/Main_Header.jsx";
const languages = [
  {
    code: "en",
    name: "English",
    country_code: "gb",
  },
  {
    code: "ar",
    name: "العربية",
    dir: "rtl",
    country_code: "sa",
  },
];
function App() {
  const currentLanguageCode = cookies.get("i18next") || "en";
  const currentLanguage = languages.find((l) => l.code === currentLanguageCode);
  const { t } = useTranslation();
  useEffect(() => {
    document.body.dir = currentLanguage.dir || "ltr";
  }, [currentLanguage, t]);
  //   useLocoScroll(true);
  return (
    <>
      <div className={` main_layout overflow-x-hidden relative `}>
<Main_Header/>
        <InteractiveParticles />
        <Hero />
        <About />
        <Projects />
        <DropletCursor />
      </div>
    </>
  );
}

export default App;
