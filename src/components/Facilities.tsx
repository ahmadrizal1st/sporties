import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronRight,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const Facilities: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const items = [
    {
      title: "Professional Sports Arena for Competition",
      zone: "Pro Arena",
      img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Modern Gym Equipment for Training",
      zone: "Training Lab",
      badge: "New",
      img: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=2070",
    },
    {
      title: "Multi-Purpose Sports Court",
      zone: "Multi-Hub",
      img: "https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Professional Football Field",
      zone: "Elite Courts",
      img: "https://images.pexels.com/photos/47730/the-ball-stadion-football-the-pitch-47730.jpeg?auto=compress&cs=tinysrgb&w=2070",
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
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as any },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-20 bg-gray-50 overflow-hidden rounded-[20px] mx-[10px]"
    >
      <div className="px-6 md:px-12 max-w-[1440px] mx-auto mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2 md:mb-4">
            <span className="bg-gray-200 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider text-gray-700">
              Facilities
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-medium text-slate-900 tracking-tight">
            Explore Our Facilities
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="relative w-full md:w-72">
            <input
              className="w-full bg-white border-0 rounded-full py-3 pl-6 pr-12 text-sm focus:ring-2 focus:ring-black shadow-sm text-slate-900 placeholder:text-slate-400 font-medium"
              placeholder="Search here..."
              type="text"
            />
            <Search
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2 w-full sm:w-auto shadow-lg hover:bg-gray-800 transition"
          >
            View All <ChevronRight className="inline-block ml-1" size={14} />
          </motion.button>
        </div>
      </div>

      <div className="pl-6 md:pl-12 w-full overflow-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-10 pr-6 md:pr-12"
        >
          {items.map((item, idx) => {
            const isHighlighted = hoveredIdx === idx;
            return (
              <motion.div
                variants={itemVariants}
                key={idx}
                onHoverStart={() => setHoveredIdx(idx)}
                onHoverEnd={() => setHoveredIdx(null)}
                className={`min-w-[300px] w-[300px] md:w-[380px] relative rounded-[20px] overflow-hidden group aspect-[4/5] shadow-xl transition-all duration-300 ${isHighlighted ? "ring-4 ring-offset-4 ring-orange-100" : ""}`}
              >
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover"
                  src={item.img}
                />
                <AnimatePresence>
                  {isHighlighted ? (
                    <motion.div
                      key="overlay-highlight"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-t from-[#B45309]/90 via-[#B45309]/30 to-transparent mix-blend-multiply transition-all duration-300"
                    />
                  ) : (
                    <motion.div
                      key="overlay-default"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-all duration-300"
                    />
                  )}
                </AnimatePresence>
                <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-full border border-white/20">
                  {item.zone}
                </div>
                <div className="absolute bottom-8 left-8 right-8">
                  {item.badge && (
                    <span className="inline-block border border-white/40 text-white text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4">
                      {item.badge}
                    </span>
                  )}
                  <div className="flex justify-between items-end gap-4">
                    <h3 className="text-white text-2xl font-medium leading-tight">
                      {item.title}
                    </h3>
                    <AnimatePresence>
                      {isHighlighted && (
                        <motion.button
                          key="arrow-button"
                          initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.5, rotate: -45 }}
                          whileHover={{ rotate: 45, scale: 1.1 }}
                          className="bg-black text-white rounded-full p-3 w-12 h-12 flex-shrink-0 flex items-center justify-center hover:bg-gray-800 transition shadow-lg"
                        >
                          <ArrowUpRight size={16} />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="px-6 md:px-12 max-w-[1440px] mx-auto flex justify-between items-center mb-12">
        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="w-14 h-14 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white hover:shadow-lg transition text-gray-600"
          >
            <ArrowLeft size={24} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="w-14 h-14 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white hover:shadow-lg transition text-gray-600"
          >
            <ArrowRight size={24} />
          </motion.button>
        </div>
        <p className="text-sm text-right text-slate-800 max-w-sm leading-relaxed hidden md:block">
          Reserve a court for individual practice, team sessions, or
          personalized coaching to elevate your performance.
        </p>
      </div>
    </motion.section>
  );
};

export default Facilities;
