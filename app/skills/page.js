"use client";
import React, { useState } from "react";
export default function Skills() {
  const [languages] = useState([
    {
      name: "HTML",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "JavaScript",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "React",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Node.js",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Python",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "Java",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    },
    {
      name: "C++",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    },
    {
      name: "PHP",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    },
    {
      name: "TypeScript",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
  ]);
  return (
    <div className="bg-white w-full h-[100vh] flex flex-col items-center justify-center">
      <div className="text-purple-500 border-2 rounded-2xl px-[5px] bg-gray-150">
        Skills
      </div>
      <div className="text-purple-500 text-2xl">
        The skills, tools and technologies I am really good at:
      </div>
      <div className="max-h-screen bg-white flex items-center justify-center p-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white p-4 rounded-2xl shadow-md hover:scale-105 transition-transform"
            >
              <img src={lang.img} alt={lang.name} className="w-20 h-20" />
              <p className="text-purple-500 mt-2 text-sm font-bold">
                {lang.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
