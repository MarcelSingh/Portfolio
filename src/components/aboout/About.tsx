"use client";

import { useState } from "react";
import Image from "next/image";

export const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fullText = `
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
    doloribus ex sed, repellat laborum tempora neque explicabo qui fugit
    voluptate quasi, earum, soluta corrupti! Explicabo ea esse excepturi
    quae quam? Reiciendis accusantium sequi, quod libero magni dignissimos
    est suscipit quis, aliquid rerum necessitatibus placeat hic nisi odio
    corporis tempora blanditiis?

    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
    doloribus ex sed, repellat laborum tempora neque explicabo qui fugit
    voluptate quasi, earum, soluta corrupti! Explicabo ea esse excepturi
    quae quam? Reiciendis accusantium sequi, quod libero magni dignissimos
    est suscipit quis, aliquid rerum necessitatibus placeat hic nisi odio
    corporis tempora blanditiis?
  `;

  return (
    <>
      <section className="aboutMe" id="about">
        <div className="flex sm:flex-col md:flex-row-reverse items-center mt-10">
          {/* Textbereich */}
          <div className="aboutTxt max-w-xl">
            <h2 className="text-3xl font-[Orbitron] mb-4">So, who am I?</h2>
            <p className="mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
              doloribus ex sed, repellat laborum tempora neque explicabo qui
              fugit voluptate quasi, earum, soluta corrupti!
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2 rounded-full font-[Orbitron] text-white hover:opacity-80 transition-all"
              style={{ background: "var(--button-bg)" }}
            >
              Read More
            </button>
          </div>
          {/* Bildbereich */}
          <div className="home-img">
            <div className="glowing-circle">
              <span></span>
              <span></span>
              <div className="image">
                <Image
                  src="/img/Marcel-Singh.jpg"
                  alt="Picture of Marcel"
                  width={384}
                  height={384}
                  className="rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="bg-[var(--bg)] text-white max-w-2xl p-8 rounded-xl relative mx-4"
              onClick={(e) => e.stopPropagation()} // Modal wird nicht geschlossen beim klicken
            >
              <button
                onClick={() => setIsModalOpen(false)} //klick auf den button mit x schließt das modal wieder
                className="absolute top-3 right-3 text-xl font-bold text-white shadow-lg hover:scale-150 transition-transform"
              >
                ✕
              </button>
              <h3 className="text-2xl mb-4 font-[Orbitron]">About Me</h3>
              <p className="whitespace-pre-line leading-relaxed">{fullText}</p>
            </div>
          </div>
        )}
      </section>
        <div className="trenner"></div> 
    </>
  );
};
