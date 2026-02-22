import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  ChevronRight,
  Mail,
  Link,
  Plus,
  ArrowUpRight,
} from "lucide-react";

const Team: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const coaches = [
    {
      name: "Marcus Thorne",
      role: "Tennis Director",
      img: "https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Sarah Jenkins",
      role: "Badminton Lead",
      img: "https://images.pexels.com/photos/5336142/pexels-photo-5336142.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "David Miller",
      role: "Elite Performance Coach",
      img: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="py-20 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <motion.div variants={itemVariants} className="text-center mb-16">
        <motion.div
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-14 h-14 mx-auto bg-black text-white rounded-full flex items-center justify-center mb-4 shadow-lg cursor-default"
        >
          <Users className="text-white" size={24} />
        </motion.div>
        <span className="bg-gray-100 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide text-gray-600">
          Team
        </span>
        <h2 className="text-4xl md:text-5xl font-medium mt-6 mb-4 text-slate-900 tracking-tight">
          Meet the dedicated team
        </h2>
        <motion.div
          whileHover={{ x: 5 }}
          className="flex items-center justify-center gap-1 cursor-pointer group w-fit mx-auto"
        >
          <span className="text-sm font-bold text-slate-900 uppercase tracking-wide group-hover:underline decoration-2 underline-offset-4">
            Read More
          </span>
          <ChevronRight
            className="bg-black text-white rounded-full p-0.5"
            size={16}
          />
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {coaches.map((coach, idx) => {
          const isHighlighted = hoveredIdx === idx;
          return (
            <motion.div
              variants={itemVariants}
              key={idx}
              onHoverStart={() => setHoveredIdx(idx)}
              onHoverEnd={() => setHoveredIdx(null)}
              className={`relative rounded-[20px] overflow-hidden aspect-[3/4] group shadow-lg transition-all duration-300 ${isHighlighted ? "ring-4 ring-red-500/10" : ""}`}
            >
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
                src={coach.img}
              />
              <div className="absolute top-5 right-5 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="bg-white rounded-full w-9 h-9 flex items-center justify-center text-black hover:bg-black hover:text-white transition shadow-sm"
                >
                  <Mail size={14} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="bg-white rounded-full w-9 h-9 flex items-center justify-center text-black hover:bg-black hover:text-white transition shadow-sm"
                >
                  <Link size={14} />
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                {isHighlighted ? (
                  <motion.div
                    key="highlight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-4 right-4 bg-red-600/90 backdrop-blur-md py-4 px-2 text-center rounded-2xl shadow-lg border border-white/10"
                  >
                    <h3 className="text-white font-bold text-xl mb-1">
                      {coach.name}
                    </h3>
                    <p className="text-white/80 text-xs font-medium uppercase tracking-wide">
                      {coach.role}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 p-6 pt-20 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-center"
                  >
                    <h3 className="text-white font-bold text-xl mb-1">
                      {coach.name}
                    </h3>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-wide">
                      {coach.role}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}

        <motion.div
          variants={itemVariants}
          className="bg-black rounded-[20px] p-8 flex flex-col items-center justify-center text-center aspect-[3/4] relative overflow-hidden shadow-2xl group"
        >
          <div className="absolute top-5 right-5 flex gap-1">
            <div className="w-8 h-8 bg-white/10 rounded-full border border-white/10"></div>
            <div className="w-8 h-8 bg-white/10 rounded-full border border-white/10"></div>
          </div>
          <div className="z-10 relative">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 90 }}
              className="w-20 h-20 bg-white/10 rounded-full mx-auto mb-6 flex items-center justify-center border border-white/10 transition"
            >
              <Plus className="text-white" size={30} />
            </motion.div>
            <h3 className="text-white font-medium text-xl mb-1">
              Join our community
            </h3>
            <p className="text-white/50 text-sm mb-8">of athletes.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/20 bg-white/5 backdrop-blur rounded-full px-5 py-2.5 text-white text-xs font-medium flex items-center gap-2 hover:bg-white hover:text-black transition duration-300 w-full justify-center"
            >
              hello-community.com{" "}
              <ArrowUpRight
                className="flex items-center justify-center"
                size={16}
              />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Team;
