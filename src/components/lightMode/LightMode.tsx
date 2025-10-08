//src/components/LightMode/LightMode.tsx

"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function LightModeSwitch() {
  const [mode, setMode] = useState<"light" | "dark">("dark");

  // Theme aus LocalStorage laden
  useEffect(() => {
    const saved = localStorage.getItem("theme") as "light" | "dark" | null;
    if (saved) setMode(saved);
  }, []);

  // Body-Klasse setzen
  useEffect(() => {
    document.body.classList.toggle("light-mode", mode === "light");
    localStorage.setItem("theme", mode);
  }, [mode]);

  return (
    <div
      className="lightModeBtn relative flex bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full p-1 shadow-lg w-20 h-10"
      style={{
        background: "var(--accent-gradient)",
      }}
    >
      {/* Slider */}
      <div
        className={`absolute top-1 left-1 w-8 h-8 bg-gray-300 rounded-full shadow-md transition-transform duration-300
            ${mode === "light" ? "translate-x-10" : "translate-x-0"}`}
      />
      {/* Dark Button */}
      <button
        onClick={() => setMode("dark")}
        className="relative right-0.5 bottom-2 w-12 h-12 flex items-center justify-center z-10 text-cyan-400 hover:text-cyan-600"
      >
        <Moon
          className={`w-5 h-5 ${mode === "dark" ? "animate-bounce" : ""}`}
        />
      </button>
      {/* Light Button */}
      <button
        onClick={() => setMode("light")}
        className="relative left-0.5 bottom-2 w-12 h-12 flex items-center justify-center z-10 text-yellow-400 hover:text-yellow-600"
      >
        <Sun
          className={`w-5 h-5 ${mode === "light" ? "animate-bounce" : ""}`}
        />
      </button>
    </div>
  );
}
