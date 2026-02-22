import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Volleyball } from "lucide-react";

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="bg-gray-100 pt-20 pb-8 px-6 md:px-12 mt-12 rounded-[20px]"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 pr-0 md:pr-10"
          >
            <div className="flex items-center gap-2 mb-8">
              <Volleyball className="text-[#1A5D3A]" size={36} />
              <span className="font-bold text-2xl text-slate-900 tracking-tight">
                Sporties
              </span>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white p-8 rounded-[2rem] inline-block w-full shadow-sm border border-gray-200"
            >
              <h3 className="text-xl font-medium text-slate-900 leading-snug">
                <span className="bg-[#1A5D3A] text-white px-2 py-0.5 rounded-md box-decoration-clone">
                  Move Better,
                </span>{" "}
                Live Stronger- Modern{" "}
                <span className="bg-[#1A5D3A] text-white px-2 py-0.5 rounded-md box-decoration-clone">
                  Performance Ecosystems
                </span>{" "}
                for Every Ambition
              </h3>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-2">
            <h4 className="font-bold mb-6 text-slate-900 text-lg">
              Facilities
            </h4>
            <ul className="space-y-3 text-sm text-slate-500 font-medium">
              {[
                "Tennis Courts",
                "Basketball Courts",
                "Football Field",
                "Swimming Pool",
                "Gym & Fitness Center",
                "Multi-purpose Hall",
              ].map((item) => (
                <li key={item}>
                  <motion.a
                    whileHover={{ x: 5, color: "#1A5D3A" }}
                    className="transition block py-1"
                    href="#"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-2">
            <h4 className="font-bold mb-6 text-slate-900 text-lg">About</h4>
            <ul className="space-y-3 text-sm text-slate-500 font-medium">
              {["Our Mission", "Vision", "Community", "Careers"].map((item) => (
                <li key={item}>
                  <motion.a
                    whileHover={{ x: 5, color: "#1A5D3A" }}
                    className="transition block py-1"
                    href="#"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
            <h4 className="font-bold mb-4 mt-8 text-slate-900 text-lg">
              Social
            </h4>
            <div className="flex flex-wrap gap-2">
              {["Instagram", "Facebook", "Linkedin"].map((item) => (
                <motion.a
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "#000",
                    color: "#fff",
                  }}
                  key={item}
                  className="border border-gray-300 px-3 md:px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold text-slate-600 transition"
                  href="#"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-4">
            <h4 className="font-bold mb-6 text-slate-900 text-lg">Join us</h4>
            <form className="space-y-3 p-2 rounded-[2rem]">
              <input
                className="w-full rounded-full border border-gray-200 bg-white px-6 py-3 text-sm focus:ring-black focus:border-black outline-none transition placeholder:text-gray-400"
                placeholder="Type your email..."
                type="email"
              />
              <input
                className="w-full rounded-full border border-gray-200 bg-white px-6 py-3 text-sm focus:ring-black focus:border-black outline-none transition placeholder:text-gray-400"
                placeholder="Type your name here..."
                type="text"
              />
              <div className="relative">
                <select className="w-full rounded-full border border-gray-200 bg-white px-6 py-3 text-sm appearance-none focus:ring-black focus:border-black outline-none text-gray-500 cursor-pointer">
                  <option>Training Type</option>
                  <option>Personal</option>
                  <option>Group</option>
                </select>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-black text-white rounded-full py-2.5 pl-6 pr-2 text-xs font-bold flex items-center justify-between hover:bg-gray-800 transition uppercase tracking-wide group mt-2"
              >
                START MOVING
                <motion.span
                  whileHover={{ rotate: 45 }}
                  className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center group-hover:bg-gray-200 transition"
                >
                  <ArrowRight size={16} />
                </motion.span>
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-gray-400 uppercase tracking-wide"
        >
          <div className="flex gap-6">
            <a className="hover:text-gray-600" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-gray-600" href="#">
              Terms
            </a>
          </div>
          <p>All rights reserved ©2024</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
