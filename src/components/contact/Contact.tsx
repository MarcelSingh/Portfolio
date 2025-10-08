"use client";

import React from "react";



export default function Contact() {



  return (
 <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <form action="#">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit" className="shadow-lg hover:scale-105 transition-transform btn contactBtn">Send</button>
      </form>
    </section>
  );
}