
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    "home",
    "about",
    "skills",
    "projects",
    "services",
    "contact",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks.map((id) =>
        document.getElementById(id)
      );

      sections.forEach((section) => {
        if (!section) return;

        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (
          window.scrollY >= top &&
          window.scrollY < bottom
        ) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#030712]/80 backdrop-blur-xl border-b border-green-500/20 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}

          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="text-3xl font-bold text-white"
          >
           S.Ramya
            <span className="text-green-400"></span>
          </motion.a>

          {/* Desktop Menu */}

          <ul className="hidden lg:flex items-center gap-8">

            {navLinks.map((item) => (

              <li key={item}>

                <a
                  href={`#${item}`}
                  className={`capitalize font-medium transition-all duration-300 ${
                    active === item
                      ? "text-green-400"
                      : "text-gray-300 hover:text-green-400"
                  }`}
                >
                  {item}
                </a>

              </li>

            ))}

          </ul>

          {/* Resume Button */}

          <a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="px-5 py-2 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition"
>
 View Resume
</a>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-green-400 text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
              {/* Mobile Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#030712]/95 backdrop-blur-xl border-t border-green-500/20"
          >

            <ul className="flex flex-col items-center py-8 space-y-6">

              {navLinks.map((item) => (

                <li key={item}>

                  <a
                    href={`#${item}`}
                    onClick={() => setMenuOpen(false)}
                    className={`capitalize text-lg font-medium transition ${
                      active === item
                        ? "text-green-400"
                        : "text-gray-300 hover:text-green-400"
                    }`}
                  >
                    {item}
                  </a>

                </li>

              ))}

              <a
                href="/resume.pdf"
                download
                onClick={() => setMenuOpen(false)}
                className="mt-4 px-6 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition"
              >
                Download Resume
              </a>

            </ul>

          </motion.div>

        )}

      </AnimatePresence>
    </div>
    </motion.nav>
    
  );
}

export default Navbar;