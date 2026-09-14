import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaServer,
//   FaRobot,
  FaPalette,
  FaMobileAlt,
  FaCloud,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description:
        "Build modern, responsive and user-friendly websites using React, HTML, CSS and JavaScript.",
    },
    {
      icon: <FaServer />,
      title: "Full Stack Development",
      description:
        "Develop complete web applications using React, Node.js, Express.js and MySQL with secure authentication.",
    },
    // {
    //   icon: <FaRobot />,
    //   title: "Machine Learning",
    //   description:
    //     "Develop intelligent applications using Python, OpenCV and Machine Learning for solving real-world problems.",
    // },
    {
      icon: <FaPalette />,
      title: "UI / UX Design",
      description:
        "Design attractive, clean and responsive user interfaces with smooth animations and modern layouts.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      description:
        "Create websites that look perfect on desktops, tablets and mobile devices.",
    },
    {
      icon: <FaCloud />,
      title: "REST API Development",
      description:
        "Build scalable REST APIs and connect frontend applications with secure backend services.",
    },
  ];

  return (
    <section
      id="services"
      className="relative bg-[#030712] py-24 px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-80 h-80 bg-green-500/20 rounded-full blur-[150px]" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[170px]" />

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
            My Services
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            What
            <span className="text-green-400"> I Can Do</span>
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto leading-8">
            I build modern web applications, responsive user
            interfaces, and AI-powered solutions using the latest
            technologies while focusing on performance and user
            experience.
          </p>

        </motion.div>

        {/* Service Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">
                    {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            className="group relative bg-[#111827]/70 backdrop-blur-xl border border-green-500/20 hover:border-green-400 rounded-3xl p-8 shadow-xl transition-all duration-300 overflow-hidden"
          >
            {/* Hover Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-green-500/10 to-cyan-500/10"></div>

            <div className="relative z-10">

              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.2,
                }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-3xl text-green-400 mb-6"
              >
                {service.icon}
              </motion.div>

              <h3 className="text-2xl font-bold text-white mb-5">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-8">
                {service.description}
              </p>

              <motion.button
                whileHover={{ x: 5 }}
                className="mt-8 text-green-400 font-semibold"
              >
                Learn More →
              </motion.button>

            </div>

          </motion.div>
        ))}

      </div>

      {/* Why Choose Me */}

      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-28"
      >

        <div className="bg-[#111827]/70 backdrop-blur-xl border border-green-500/20 rounded-3xl p-10">

          <h3 className="text-4xl font-bold text-center text-white">
            Why Choose Me?
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

            {[
              {
                number: "01",
                title: "Modern Design",
                text: "Clean, attractive and user-friendly interfaces."
              },
              {
                number: "02",
                title: "Responsive",
                text: "Works perfectly on desktop, tablet and mobile."
              },
              {
                number: "03",
                title: "Fast Performance",
                text: "Optimized applications with smooth performance."
              },
              {
                number: "04",
                title: "Quality Code",
                text: "Well-structured, scalable and maintainable code."
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="bg-[#1f2937]/70 rounded-2xl p-6 border border-green-500/20"
              >

                <h2 className="text-5xl font-bold text-green-400">
                  {item.number}
                </h2>

                <h4 className="text-xl font-semibold text-white mt-5">
                  {item.title}
                </h4>

                <p className="text-gray-400 mt-4 leading-7">
                  {item.text}
                </p>

              </motion.div>
            ))}

          </div>

        </div>

      </motion.div>

      

      </div>

    </section>
  );
}

export default Services;