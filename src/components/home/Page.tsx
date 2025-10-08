"use client";

import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaDiscord,
  FaInstagram,
} from "react-icons/fa";

type Props = {};

export const HomePage = ({}: Props) => {
  const socials = [
    { icon: <FaFacebookF />, link: "https://www.facebook.com" },
    { icon: <FaTwitter />, link: "https://x.com" },
    { icon: <FaLinkedinIn />, link: "https://de.linkedin.com" },
    { icon: <FaDiscord />, link: "https://discord.com" },
    { icon: <FaInstagram />, link: "https://www.instagram.com" },
  ];

  return (
    <>
      <section
        id="home"
        className=" flex flex-col items-center px-6 md:flex-row md:px-24 py-12 gap-12 mt-30"
      >
        {/* Social Icons */}
        <div className="flex flex-row md:flex-col gap-0 md:gap-0  home-sci">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500 text-white shadow-lg hover:scale-110 transition-transform"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Text Content */}
        <div className="max-w-lg text-center md:text-left space-y-4 md:space-y-6 home-content">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            Hey, It's Marcel
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold ">Web Developer</h3>
          <p className=" text-base md:text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim
            voluptate nulla, distinctio deserunt blanditiis quisquam ducimus hic
            libero excepturi illum?
          </p>
          <button className="shadow-lg hover:scale-105 transition-transform btn cvDownload">
            Get my CV!
          </button>
        </div>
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
              />
            </div>
          </div>
        </div>
        {/* Glowing Image */}
      </section>
        <div className="trenner"></div> 

    </>
  );
};
