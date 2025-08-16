// src/components/Experience/Experience.jsx
import React from "react";
import { motion } from "framer-motion";

import frontendImg from "../../assets/work_logo/frontend.jpg";
import backendImg from "../../assets/work_logo/backend.jpg";
import uiuxImg from "../../assets/work_logo/ui-ux-designer.jpg";

const experiences = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "My Projects",
    date: "Jan 2023 - Present",
    desc: "Built responsive and interactive web interfaces using React, Tailwind CSS, and modern JS frameworks.",
    skills: ["React", "Tailwind", "JavaScript", "HTML", "CSS"],
    accentColor: "#8245ec",
    img: frontendImg,
  },
  {
    id: 2,
    role: "Backend Developer",
    company: "My Projects",
    date: "Aug 2022 - Dec 2022",
    desc: "Developed and maintained backend APIs with Node.js and Express, ensuring scalability and security.",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    accentColor: "#f472b6",
    img: backendImg,
  },
  {
    id: 3,
    role: "UI/UX Designer",
    company: "My Projects",
    date: "Jun 2022 - Jul 2022",
    desc: "Designed intuitive and visually appealing user interfaces with a focus on user experience.",
    skills: ["TailwindCSS", "shadcn/ui", "Framer Motion", "lucide-react"],
    accentColor: "#22d3ee",
    img: uiuxImg,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const Experience = () => {
  return (
    <section className="px-6 py-12 bg-gray-900 text-white">
      <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {experiences.map((exp) => (
          <motion.div
            key={exp.id}
            variants={item}
            whileHover={{
              y: -6,
              scale: 1.02,
              transition: { type: "spring", stiffness: 280, damping: 18 },
            }}
            className="group relative rounded-2xl bg-gray-800/90 border border-gray-700 shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6"
          >
            {/* subtle accent glow */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full blur-2xl opacity-20"
              style={{ backgroundColor: exp.accentColor }}
            />

            {/* Header: image left + content right */}
            <div className="flex items-start gap-4">
              <div className="relative overflow-hidden rounded-xl border border-gray-700">
                <img
                  src={exp.img}
                  alt={exp.role}
                  className="h-16 w-16 object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              <div className="min-w-0">
                <h3
                  className="text-lg md:text-xl font-semibold leading-tight"
                  style={{ color: exp.accentColor }}
                >
                  {exp.role}
                </h3>
                <p className="text-gray-300">{exp.company}</p>
                <p className="text-gray-400 text-sm">{exp.date}</p>
              </div>
            </div>

            {/* Divider with accent */}
            <div
              className="mt-4 h-1 w-16 rounded-full"
              style={{ backgroundColor: exp.accentColor }}
            />

            {/* Description */}
            <p className="mt-4 text-gray-200">
              {exp.desc}
            </p>

            {/* Skills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {exp.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg text-sm bg-gray-700/80 border border-gray-600/60 transition-colors duration-300 group-hover:border-gray-500"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* hover ring accent */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl ring-0 group-hover:ring-2 transition-[box-shadow,ring-width] duration-300"
              style={{ boxShadow: `0 0 0 0 ${exp.accentColor}` }}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Experience;
