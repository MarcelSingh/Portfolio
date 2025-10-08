"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "../../styles/projects-iframe.css";

export default function Projects() {
  const pagination = {
    clickable: true,
    renderBullet: (index: number, className: string) =>
      `<span class="${className}">${index + 1}</span>`,
  };

  const sites = [
    {
      id: "project1",
      title: "Project 1",
      src: "/sites/ygo-offline/index.html",
    },
    {
      id: "project2",
      title: "Project 2",
      src: "/sites/Todo-list-project/index.html",
    },
    {
      id: "project3",
      title: "Project 3",
      src: "/sites/Final-Project-D10A-Marcel-S/1Hauptseite/index.html",
    },
  ];

  return (
    <>
      <section className="projects-iframe-section py-12 w-full mb-30" id="projects">
        <h2 className="text-3xl text-center  font-[Orbitron] text-[var(--text)] mb-6 mt-10">
          My Projects
        </h2>

        <div className="w-full flex justify-center">
          <Swiper
            pagination={pagination}
            modules={[Pagination]}
            className="myIframeSwiper"
            spaceBetween={0}
            slidesPerView={1}
            style={{ height: "100vh" }}
          >
            <SwiperSlide key={sites[0].id} className="iframe-slide">
              <div className="iframe-wrapper">
                <iframe
                  src={sites[0].src}
                  title={sites[0].title}
                  className="embedded-iframe"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-presentation"
                  allow="geolocation; microphone; camera; fullscreen; autoplay; clipboard-write"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide key={sites[1].id} className="iframe-slide">
              <div className="iframe-wrapper">
                <iframe
                  src={sites[1].src}
                  title={sites[1].title}
                  className="embedded-iframe"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-presentation"
                  allow="geolocation; microphone; camera; fullscreen; autoplay; clipboard-write"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide key={sites[2].id} className="iframe-slide">
              <div className="iframe-wrapper">
                <iframe
                  src={sites[2].src}
                  title={sites[2].title}
                  className="embedded-iframe"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-presentation"
                  allow="geolocation; microphone; camera; fullscreen; autoplay; clipboard-write"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
        <div className="trenner"></div> 

    </>
  );
}
