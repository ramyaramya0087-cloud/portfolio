import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
// import {
//   FaGithub,
//   FaExternalLinkAlt,
// } from "react-icons/fa";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/projects")
      .then((res) => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section
        id="projects"
        className="min-h-screen bg-[#030712] flex items-center justify-center"
      >
        <h2 className="text-3xl text-green-400 font-bold animate-pulse">
          Loading Projects...
        </h2>
      </section>
    );
  }

  return (
    <section
      id="projects"
      className="relative bg-[#030712] py-24 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-green-500/20 blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-cyan-500/20 blur-[170px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[8px] text-green-400">
            Projects
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            My
            <span className="text-green-400">
              {" "}Projects
            </span>
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto leading-8">
            These projects showcase my experience in Full Stack Development,
            React, Node.js, Express, MySQL and Machine Learning. Each project
            demonstrates practical problem-solving and modern web development
            skills.
          </p>
        </motion.div>

        {/* Dynamic Project Cards */}

        <div className="grid md:grid-cols-2 gap-8 mt-20">
          {projects.map((project, index) => (
  <motion.div
    key={project.id}
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.7,
      delay: index * 0.2,
    }}
    viewport={{ once: true }}
    whileHover={{
      y: -10,
      scale: 1.02,
    }}
    className="bg-[#111827]/70 backdrop-blur-xl border border-gray-700 hover:border-green-400 rounded-3xl overflow-hidden shadow-xl transition-all duration-300"
  >

    {/* Project Preview */}

    <div className="h-56 bg-gradient-to-br from-green-500/10 to-cyan-500/10 flex flex-col items-center justify-center">

      <div className="text-6xl mb-4">
        {index % 4 === 0
          ? "💻"
          : index % 4 === 1
          ? "📦"
          : index % 4 === 2
          ? "🤖"
          : "🚀"}
      </div>

      <h3 className="text-2xl font-bold text-white text-center px-4">
        {project.title}
      </h3>
      <div className="mt-3">
  {project.project_type === "Team" ? (
    <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium">
      👥 Team Project
    </span>
  ) : (
    <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
      👤 Individual Project
    </span>
  )}
</div>

      {/* <p className="text-green-400 mt-2">
        Full Stack Project
      </p> */}

      <div className="mt-3">
  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-semibold">
    {project.category}
  </span>
</div>

    </div>

    {/* Content */}

    <div className="p-8">

      <h3 className="text-3xl font-bold text-white">
        {project.title}
      </h3>

      <p className="text-gray-400 mt-5 leading-8">
        {project.description}
      </p>

      {/* Tech Stack */}

      <div className="flex flex-wrap gap-3 mt-8">

        {project.tech_stack
          ?.split(",")
          .map((tech, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full bg-[#1f2937] border border-green-500/30 text-green-300 text-sm"
            >
              {tech.trim()}
            </span>
          ))}

      </div>

      {/* Buttons */}

      {/* <div className="flex gap-4 mt-8">

        {project.github_link && (
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={project.github_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition"
          >
            <FaGithub />
            GitHub
          </motion.a>
        )}

        {project.live_demo && (
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={project.live_demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-green-500 text-green-400 hover:bg-green-500 hover:text-black transition"
          >
            <FaExternalLinkAlt />
            Live Demo
          </motion.a>
        )}

      </div> */}

    </div>

  </motion.div>
))}
        </div>

        {/* No Projects Found */}

        {projects.length === 0 && (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold text-white">
              No Projects Found
            </h2>

            <p className="text-gray-400 mt-4">
              Add projects to your MySQL database to display them here.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

export default Projects;