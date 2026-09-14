import { motion } from "framer-motion";
// import CountUp from "react-countup";


function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#030712] py-24 px-6 lg:px-20"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-20 w-72 h-72 bg-green-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-green-400 uppercase tracking-[6px]">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold text-white mt-3">
            About Me
          </h2>

          <div className="w-28 h-1 bg-green-400 mx-auto rounded-full mt-5"></div>

        </motion.div>

        {/* Main Grid */}

        <div className="max-w-5xl mx-auto">

    

          {/* RIGHT CONTENT */}

          <motion.div

            initial={{
              opacity:0,
              x:80
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:1
            }}

            viewport={{
              once:true
            }}

          >

            <h3 className="text-4xl font-bold text-white mb-6 leading-tight">

              Passionate Full Stack Developer

              <span className="text-green-400">
                {" "}Ramya
              </span>

            </h3>

            <p className="text-gray-400 leading-8 text-lg">

              I am a passionate Computer Science Engineering student currently
              pursuing my 3rd year at <span className="text-green-400">ACGCET</span>.

              I enjoy creating modern web applications using React,
              Node.js, Express.js and MySQL.

            </p>

            <p className="text-gray-400 leading-8 text-lg mt-6">

              Apart from Full Stack Development, I am highly interested
              in Artificial Intelligence and Machine Learning.

              I always enjoy solving real-world problems through
              innovative software solutions.

            </p>

            {/* Quick Info */}

            <div className="grid sm:grid-cols-2 gap-6 mt-10">

              <div className="bg-[#111827]/70 backdrop-blur-xl border border-gray-700 rounded-2xl p-5">

                <h4 className="text-green-400 font-semibold mb-2">
                  Education
                </h4>

                <p className="text-gray-300">
                  B.E Computer Science
                </p>

                <p className="text-gray-500">
                  ACGCET,Karaikudi
                </p>

              </div>

              <div className="bg-[#111827]/70 backdrop-blur-xl border border-gray-700 rounded-2xl p-5">

                <h4 className="text-green-400 font-semibold mb-2">
                  Career Goal
                </h4>

                <p className="text-gray-300">
                  Full Stack Developer
                </p>

                <p className="text-gray-500">
                  AI Engineer
                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* Statistics */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24">
                  {/* Card 1 */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.05 }}
            className="bg-[#111827]/70 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 text-center"
          >
            <h3 className="text-4xl font-bold text-green-400">
              {/* <CountUp end={3} duration={3} />+ */}3+
            </h3>
            <p className="text-gray-300 mt-3">
              Projects Completed
            </p>
          </motion.div>

          {/* Card 2 */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.05 }}
            className="bg-[#111827]/70 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 text-center"
          >
            <h3 className="text-4xl font-bold text-green-400">
              {/* <CountUp end={10} duration={3} />+ */}10+
            </h3>

            <p className="text-gray-300 mt-3">
              Technologies
            </p>

          </motion.div>

          {/* Card 3 */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .3 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.05 }}
            className="bg-[#111827]/70 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 text-center"
          >

            <h3 className="text-4xl font-bold text-green-400">
              {/* <CountUp end={100} duration={3} />% */} 100%
            </h3>

            <p className="text-gray-300 mt-3">
              Passion
            </p>

          </motion.div>

          {/* Card 4 */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .4 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.05 }}
            className="bg-[#111827]/70 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 text-center"
          >

            <h3 className="text-4xl font-bold text-green-400">
              {/* <CountUp end={2026} duration={3} /> */}2028
            </h3>

            <p className="text-gray-300 mt-3">
              Graduation
            </p>

          </motion.div>

        </div>

        {/* ======================= */}
        {/* TECH STACK */}
        {/* ======================= */}

        <motion.div
          initial={{ opacity:0, y:60 }}
          whileInView={{ opacity:1, y:0 }}
          transition={{ duration:.8 }}
          viewport={{ once:true }}
          className="mt-28"
        >

          <h3 className="text-center text-4xl font-bold text-white mb-12">
            Tech Stack
          </h3>

          <div className="flex flex-wrap justify-center gap-5">

            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Tailwind",
              "Bootstrap",
              "Node.js",
              "Express",
              "MySQL",
              "Python",
              "Java",
              "C",
            ].map((tech,index)=>(

              <motion.div

                key={index}

                whileHover={{
                  scale:1.12,
                  rotate:-2
                }}

                className="px-6 py-3 rounded-full
                bg-[#111827]
                border border-green-500
                text-green-400
                font-semibold
                shadow-lg
                cursor-pointer"

              >

                {tech}

              </motion.div>

            ))}

          </div>

        </motion.div>

       

      </div>

    </section>

  );
}

export default About;