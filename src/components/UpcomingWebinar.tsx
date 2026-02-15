"use client";
import React from "react";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import Link from "next/link";
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinar() {
  const featuredWebinars = [
  {
    title: "Understanding Music Theory",
    description:
      "Dive deep into the fundamentals of music theory and enhance your musical skills.",
    link: "/h",
  },
  {
    title: "The Art of Songwriting",
    description:
      "Learn the craft of songwriting from experienced musicians and songwriters.",
    link: "/e",
  },
  {
    title: "Mastering Your Instrument",
    description:
      "Advanced techniques to master your musical instrument of choice.",
    link: "/f",
  },
  {
    title: "Music Production Essentials",
    description:
      "Get started with music production with this comprehensive overview.",
    link: "/d",
  },
  {
    title: "Live Performance Techniques",
    description:
      "Enhance your live performance skills with expert tips and strategies.",
    link: "/p",
  },
  {
    title: "Digital Music Marketing",
    description:
      "Learn how to promote your music effectively in the digital age.",
    link: "/a",
  },
];


  return (
    <div className="py-12 bg-[#111]">
      {/* heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-base text-teal-600 font-semibold md:text-3xl mb-4 tracking-wide uppercase">
            FEATURED WEBINARS
          </h2>
          <p className="mt-2 text-3xl leading-8 md:text-5xl font-extrabold  text-white sm:text-4xl">
            Enhance Your Musical Journey
          </p>
        </div>
      </div>
      {/* card */}
      <div className="mt-10 px-5">
        <HoverEffect  items={featuredWebinars}/>

       
      </div>
      {/* button */}
      <div className="mt-10 flex justify-center text-center">
        <Link href={"/"}>
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            className="dark:bg-black text-lg bg-white active:scale-95 text-black cursor-pointer dark:text-white flex items-center space-x-2"
          >
            <span>View All webinars</span>
          </HoverBorderGradient>
        </Link>
      </div>
    </div>
  );
}

export default UpcomingWebinar;
