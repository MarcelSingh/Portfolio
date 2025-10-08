"use client";

import React from "react";

export default function Skills() {
  return (
    <>
      <section className="skills mb-30 mx-auto" id="skills">
        <h2 className="text-3xl text-center  font-[Orbitron] text-[var(--text)] mb-6 mt-10">My Skills</h2>
        <div className="skillContainer one md:flex sm:flex-col md:flex-row justify-center items-center">
          <div>
            <img src="/img/HTML.png" alt="HTML 5 Logo" />
            <h3>HTML 5</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae,
              nam.
            </p>
          </div>
          <div>
            <img src="/img/Css.png" alt="Css Logo" />
            <h3>CSS 3</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae,
              nam.
            </p>
          </div>
          <div>
            <img src="/img/JS.png" alt="JS logo" />
            <h3>JavaScript</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae,
              nam.
            </p>
          </div>
        </div>
        <div className="skillContainer two md:flex sm:flex-col md:flex-row justify-center items-center">
          <div>
            <img src="/img/sass.png" alt="sass logo" />
            <h3>SASS</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae,
              nam.
            </p>
          </div>
          <div>
            <img src="/img/ts.png" alt="ts logo" />
            <h3>TypeScript</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae,
              nam.
            </p>
          </div>
        </div>
      </section>
        <div className="trenner"></div> 

    </>
  );
}
