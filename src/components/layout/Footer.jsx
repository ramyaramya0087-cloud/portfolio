import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative bg-[#020617] border-t border-green-500/20 overflow-hidden">

      {/* Background Glow */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-500/10 rounded-full blur-[160px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">

        {/* Name */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <h2 className="text-4xl font-bold text-white">

           S.Ramya

            <span className="text-green-400">.</span>

          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">

            Passionate Full Stack Developer focused on
            creating modern, responsive and user-friendly
            web applications.

          </p>

        </motion.div>

        {/* Quick Links */}

        <div className="flex flex-wrap justify-center gap-8 mt-10">

          {[
            "Home",
            "About",
            "Skills",
            "Projects",
            "Services",
            "Contact",
          ].map((item, index) => (

            <motion.a
              key={index}
              href={`#${item.toLowerCase()}`}
              whileHover={{
                y: -4,
              }}
              className="text-gray-300 hover:text-green-400 transition"
            >
              {item}
            </motion.a>

          ))}

        </div>

        {/* Social Icons */}

        <div className="flex justify-center gap-6 mt-12">

          {[
            {
              icon: <FaGithub />,
              link: "https://github.com/ramyaramya0087-cloud/",
            },
            {
              icon: <FaLinkedin />,
              link: "https://linkedin.com/in/ramyakumar14406/",
            },
            {
              icon: <FaInstagram />,
              link: "https://instagram.com/rxmya_14/",
            },
          ].map((social, index) => (

            <motion.a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.2,
                y: -6,
              }}
              className="w-14 h-14 rounded-full
              bg-[#111827]
              border border-green-500/30
              flex items-center justify-center
              text-green-400
              text-2xl"
            >
              {social.icon}
            </motion.a>

          ))}

        </div>

        {/* Back to Top */}

        <motion.div
          whileHover={{
            scale: 1.1,
            y: -5,
          }}
          className="flex justify-center mt-12"
        >

          <a
            href="#home"
            className="w-14 h-14 rounded-full bg-green-500 text-black flex items-center justify-center text-xl"
          >
            <FaArrowUp />
          </a>

        </motion.div>

        {/* Divider */}

        <div className="border-t border-gray-700 mt-12 pt-8">

          <p className="text-center text-gray-400 flex justify-center items-center gap-2 flex-wrap">

            © {new Date().getFullYear()}

            Ramya.

            Made with

            <FaHeart className="text-red-500" />

            using React & Tailwind CSS.

          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;