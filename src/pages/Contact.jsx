import { motion } from "framer-motion";
import axios from "axios";
import { useState } from "react";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {

  const [formData, setFormData] = useState({
  name: "",
  email: "",
  subject: "",
  message: "",
});

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "ramyaramya0087@gmail.com",
    },
    {
      icon: <FaPhoneAlt />,
      title: "Phone",
      value: "+91 79041 86206",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "7/132-5 Chinnanchettipatti,Pandalgudi,Aruppukottai,Virudhunagar. Pincode:626113 Tamil Nadu, India",
    },
  ];
    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/contact",
        formData
      );

      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {
      alert("Failed to send message");
      console.error(err);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#030712] py-24 px-6 overflow-hidden"
    >

      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-80 h-80 bg-green-500/20 rounded-full blur-[150px]" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[170px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity:0, y:-50 }}
          whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.8 }}
          viewport={{ once:true }}
          className="text-center"
        >

          <p className="uppercase tracking-[8px] text-green-400">
            Contact
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Let's
            <span className="text-green-400">
              {" "}Connect
            </span>
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto leading-8">
            Have a project idea, internship opportunity, or just want
            to connect? Feel free to reach out. I'd love to hear from you.
          </p>

        </motion.div>

        {/* Contact Layout */}

        <div className="grid lg:grid-cols-2 gap-12 mt-20">
                    {/* Contact Information */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#111827]/70 backdrop-blur-xl border border-green-500/20 rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-white mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">

              {contactInfo.map((item, index) => (

                <motion.div
                  key={index}
                  whileHover={{
                    x: 8,
                    scale: 1.02,
                  }}
                  className="flex items-center gap-5 p-5 rounded-2xl bg-[#1f2937]/70 border border-green-500/20"
                >

                  <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 text-2xl">
                    {item.icon}
                  </div>

                  <div>

                    <h4 className="text-white font-semibold">
                      {item.title}
                    </h4>

                    <p className="text-gray-400">
                      {item.value}
                    </p>

                  </div>

                </motion.div>

              ))}

            </div>

            {/* Social Links */}

            <h3 className="text-2xl font-bold text-white mt-10 mb-5">
              Follow Me
            </h3>

            <div className="flex gap-5">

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
                    y: -6,
                    scale: 1.15,
                  }}
                  className="w-14 h-14 rounded-full bg-[#1f2937] border border-green-500/30 flex items-center justify-center text-green-400 text-2xl"
                >
                  {social.icon}
                </motion.a>

              ))}

            </div>

          </div>

        </motion.div>

        {/* Contact Form */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <form  onSubmit={handleSubmit}
          className="bg-[#111827]/70 backdrop-blur-xl border border-green-500/20 rounded-3xl p-8 space-y-6">

            <input
             type="text"
             name="name"
             value={formData.name}
             onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Name"
              className="w-full bg-[#1f2937] border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-green-400"
/>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Your Email"
              className="w-full bg-[#1f2937] border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-green-400"
            />

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              placeholder="Subject"
              className="w-full bg-[#1f2937] border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-green-400"
            />

            <textarea
              rows="6"
              name="message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Your Message"
              className="w-full bg-[#1f2937] border border-gray-700 rounded-xl px-5 py-4 text-white outline-none resize-none focus:border-green-400"
            />

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition"
            >
              <FaPaperPlane />
              <button type="submit">
               Send Message
              </button>
            </motion.button>

          </form>

        </motion.div>

      </div>

    </div>

  </section>
);

}

export default Contact;