//src/components/Nav/Nav.tsx

"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import LightModeSwitch from "../lightMode/LightMode";


export default function Nav() {
  const [scrolling, setScrolling] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = () => {
    setScrolling(window.scrollY > 20);
  };

  const menuItems = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <nav   className={`fixed flex items-center gap-5 z-50 px-6 py-4 md:px-10 md:py-4 transition-all duration-300 ${
    scrolling ? "navbar-scroll" : ""
  }`}
>
      {/* Hintergrund */}
      <div
        className="absolute inset-0 bg-gradient-to-ropacity-30 animate-pulse blur-3xl rounded-full"
        style={{
          background: "var(--btn-bg)",
        }}
      />

      <div className="relative z-10 flex justify-between items-center">
        {/* Desktop Menü */}
        <div className="hidden lg:flex gap-10 font-[Orbitron] tracking-widest uppercase">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group"
            >
              <span
                className="transition-all duration-300"
                style={{
                  color: "var(--text)",
                  textShadow: "var(--text-shaddow)",
                }}
              >
                {item}
              </span>
              <span
                className="absolute left-0 -bottom-1 w-0 h-[2px] group-hover:w-full transition-all duration-300"
                style={{ background: "var(--button-bg)" }}
              ></span>
            </a>
          ))}
        </div>

        {/* Burger Menü*/}
        <button className="text-white lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent hover:opacity-90 transition-all">
        <h2 style={{ color: "var(--accent-gradient)" }}>My Portfolio</h2>
      </div>

      {/* Mobile Menü */}
      {open && (
        <div className="absolute top-full right-6 left-6 bg-gray-900/90 backdrop-blur-md rounded-xl mt-2 p-4 flex flex-col gap-4 text-white font-[Orbitron] uppercase">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="relative group"
            >
              <span className="transition-all duration-300 group-hover:text-cyan-400">
                {item}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>
      )}
      <LightModeSwitch />
    </nav>
  );
}
