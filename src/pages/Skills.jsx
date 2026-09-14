import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaBootstrap,
  FaJava,
  FaCode,
} from "react-icons/fa";

import { VscVscode } from "react-icons/vsc";

import {
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiPostman,
  SiOpencv,
  SiScikitlearn,
} from "react-icons/si";

function Skills() {
 const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95, icon: <FaHtml5 /> },
      { name: "CSS", level: 90, icon: <FaCss3Alt /> },
      { name: "JavaScript", level: 90, icon: <FaJsSquare /> },
      { name: "React", level: 90, icon: <FaReact /> },
      { name: "Tailwind CSS", level: 92, icon: <SiTailwindcss /> },
      { name: "Bootstrap", level: 88, icon: <FaBootstrap /> },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85, icon: <FaNodeJs /> },
      { name: "Express.js", level: 84, icon: <SiExpress /> },
    ],
  },

  {
    title: "Database",
    skills: [
      { name: "MySQL", level: 88, icon: <SiMysql /> },
    ],
  },

  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 90, icon: <FaPython /> },
      { name: "Java", level: 80, icon: <FaJava /> },
      { name: "C", level: 82, icon: <FaCode /> },
    ],
  },

  {
    title: "Machine Learning",
    skills: [
      { name: "OpenCV", level: 80, icon: <SiOpencv /> },
      { name: "Scikit-Learn", level: 78, icon: <SiScikitlearn /> },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", level: 88, icon: <FaGitAlt /> },
      { name: "GitHub", level: 90, icon: <FaGithub /> },
      { name: "VS Code", level: 95, icon: <VscVscode /> },
      { name: "Postman", level: 85, icon: <SiPostman /> },
    ],
  },
];

const professionalSkills = [
  "Problem Solving",
  "Communication",
  "Team Collaboration",
  "Leadership",
  "Critical Thinking",
  "Time Management",
  "Adaptability",
  "Fast Learning",
  "Creativity",
  "Analytical Thinking",
  "Self Motivation",
];
  return (
    <section
      id="skills"
      className="relative bg-[#030712] py-24 px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-80 h-80 bg-green-500/20 rounded-full blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/20 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="uppercase tracking-[8px] text-green-400">
            My Skills
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">

            Technologies

            <span className="text-green-400">
              {" "}I Work With
            </span>

          </h2>

          <div className="w-32 h-1 bg-green-400 mx-auto mt-6 rounded-full"></div>

        </motion.div>

        {/* Description */}

        <motion.p

          initial={{
            opacity:0
          }}

          whileInView={{
            opacity:1
          }}

          transition={{
            delay:.2
          }}

          viewport={{
            once:true
          }}

          className="text-center text-gray-400 max-w-3xl mx-auto mt-8 leading-8"

        >

          I build modern full-stack web applications
          using industry-standard technologies while
          continuously learning new tools to improve
          performance, scalability, and user experience.

        </motion.p>
        {/* ================= TECHNICAL SKILLS ================= */}

<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="mt-20"
>
  <h3 className="text-4xl font-bold text-center text-white mb-12">
    💻 Technical Skills
  </h3>

  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

    {skillCategories.map((category, index) => (

      <motion.div
        key={index}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: index * 0.1,
        }}
        viewport={{ once: true }}
        whileHover={{
          y: -8,
          scale: 1.02,
        }}
        className="bg-[#111827]/70
        backdrop-blur-xl
        border border-green-500/20
        hover:border-green-400
        rounded-3xl
        p-6
        shadow-lg
        transition-all duration-300"
      >

        <h4 className="text-2xl font-bold text-green-400 mb-6 text-center">
          {category.title}
        </h4>

        <div className="flex flex-wrap gap-3">

          {category.skills.map((skill, skillIndex) => (

            <motion.div
              key={skillIndex}
              whileHover={{
                scale: 1.08,
              }}
              className="flex items-center gap-2
              px-4 py-2
              rounded-full
              bg-[#1f2937]
              border border-green-500/30
              text-green-300
              font-medium
              cursor-pointer
              transition-all duration-300"
            >

              <span className="text-xl">
                {skill.icon}
              </span>

              <span>
                {skill.name}
              </span>

            </motion.div>

          ))}

        </div>

      </motion.div>

    ))}

  </div>

</motion.div>


      
        {/* Currently Learning */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mt-24"
        >

          <div className="bg-[#111827]/70 backdrop-blur-xl border border-green-500/20 rounded-3xl p-10">

            <h3 className="text-3xl font-bold text-center text-white mb-10">
              📚 Currently Learning
            </h3>

            <div className="flex flex-wrap justify-center gap-5">

              {[
                "Artificial Intelligence",
                "Machine Learning",
                "MongoDB",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.1,
                    rotate: -3,
                  }}
                  className="px-6 py-3 rounded-full bg-[#030712] border border-green-500 text-green-400 font-semibold cursor-pointer"
                >
                  {item}
                </motion.div>
              ))}

            </div>

          </div>

        </motion.div>

       {/* ================= PROFESSIONAL SKILLS ================= */}

<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="mt-24"
>
  <div className="text-center mb-12">

    <p className="uppercase tracking-[6px] text-green-400 font-semibold">
      Professional Skills
    </p>

    <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
      Beyond Technical Knowledge
    </h2>

    <p className="text-gray-400 mt-4 max-w-3xl mx-auto">
      Along with technical expertise, I focus on collaboration,
      communication, leadership, and continuous learning to
      deliver high-quality solutions.
    </p>

  </div>

  <div className="flex flex-wrap justify-center gap-5">

    {professionalSkills.map((skill, index) => (

      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.4,
          delay: index * 0.05,
        }}
        viewport={{ once: true }}
        whileHover={{
          scale: 1.08,
          y: -6,
        }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 rounded-full
        bg-[#111827]
        border border-green-500/40
        text-green-300
        font-semibold
        shadow-lg
        hover:shadow-green-500/30
        hover:border-green-400
        transition-all duration-300"
      >
        ✅ {skill}
      </motion.div>

    ))}

  </div>

</motion.section>

        {/* Quote */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >

          <h3 className="text-2xl md:text-3xl font-bold text-white leading-relaxed max-w-4xl mx-auto">

            <span className="text-green-400">"</span>

            Learning never stops. Every technology I master
            helps me build faster, smarter, and more scalable
            applications.

            <span className="text-green-400">"</span>

          </h3>

        </motion.div>

      </div>

    </section>
  );
}

export default Skills;