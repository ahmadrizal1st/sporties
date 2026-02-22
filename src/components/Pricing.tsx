import React from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  ChevronRight,
  ArrowUpRight,
  Volleyball,
} from "lucide-react";

const Pricing: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as any },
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
      <motion.div
        variants={itemVariants}
        className="flex flex-col items-center mb-12 md:mb-16 text-center"
      >
        <motion.div
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-12 h-12 md:w-14 md:h-14 mx-auto bg-black text-white rounded-full flex items-center justify-center mb-4 shadow-lg cursor-default"
        >
          <DollarSign className="text-white" size={24} />
        </motion.div>
        <span className="bg-gray-100 px-5 py-1.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wide text-gray-600 mb-6">
          Pricing
        </span>
        <h2 className="text-3xl md:text-6xl font-medium text-slate-900 leading-tight md:leading-[1.1] tracking-tight mb-8">
          Discover the Ideal Program for Your
          <br />
          Sporties{" "}
          <span className="inline-flex align-middle justify-center items-center w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-full mx-1 md:mx-2">
            <Volleyball className="text-slate-900" size={22} />
          </span>{" "}
          Evolution
        </h2>
        <motion.div
          whileHover={{ x: 5 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <span className="text-[10px] md:text-sm font-bold uppercase tracking-wide text-slate-900 group-hover:underline decoration-2 underline-offset-4">
            See More Options
          </span>
          <button className="w-8 h-8 md:w-10 md:h-10 bg-black text-white rounded-full flex items-center justify-center transition transform font-bold">
            <ChevronRight size={18} />
          </button>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -10 }}
          className="bg-[#5B8C73] rounded-[24px] md:rounded-[20px] p-8 md:p-14 relative overflow-hidden group min-h-[500px] md:min-h-[550px] flex flex-col justify-between shadow-2xl transition-shadow hover:shadow-3xl"
        >
          <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <svg height="100%" width="100%">
              <pattern
                height="40"
                id="pattern-circles"
                patternUnits="userSpaceOnUse"
                width="40"
              >
                <circle cx="20" cy="20" fill="white" r="1.5"></circle>
              </pattern>
              <rect
                fill="url(#pattern-circles)"
                height="100%"
                width="100%"
              ></rect>
            </svg>
          </div>
          <div className="flex justify-between items-start z-10">
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="bg-black text-white px-4 md:px-5 py-1.5 md:py-2 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest shadow-lg"
            >
              Best Seller
            </motion.span>
            <div className="flex flex-col items-end">
              <div className="flex -space-x-3 mb-2">
                <img
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#5B8C73]"
                  src="https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                />
                <img
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#5B8C73]"
                  src="https://images.pexels.com/photos/5336142/pexels-photo-5336142.jpeg?auto=compress&cs=tinysrgb&w=150"
                />
              </div>
              <span className="text-white text-[9px] md:text-[10px] opacity-90 text-right leading-tight font-medium">
                Recommended by
                <br />
                US Coaches
              </span>
            </div>
          </div>
          <div className="text-center z-10 mt-6 md:mt-8 mb-6 md:mb-8">
            <h3 className="text-4xl md:text-5xl font-medium text-white mb-2 md:mb-3">
              6 Season
              <br />
              Package
            </h3>
            <p className="text-white/80 font-light text-base md:text-lg">
              Individualized
              <br />
              Training
            </p>
          </div>
          <div className="flex flex-col items-center z-10 w-full">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-black text-white px-8 md:px-10 py-3 md:py-4 rounded-full mb-8 md:mb-10 shadow-xl"
            >
              <span className="text-2xl md:text-3xl font-bold">$50</span>{" "}
              <span className="text-[10px] md:text-xs text-white/60 font-medium uppercase tracking-wide">
                /Session
              </span>
            </motion.div>
            <div className="w-full flex justify-between items-center border-t border-white/20 pt-6 md:pt-8">
              <span className="border border-white/40 rounded-full px-3 md:px-4 py-1.5 text-[9px] md:text-[10px] font-bold uppercase tracking-wide text-white">
                1 Year Expiry
              </span>
              <span className="text-white text-xs md:text-sm font-bold">
                $600 / Total
              </span>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 45 }}
                whileTap={{ scale: 0.9 }}
                className="bg-white text-[#5B8C73] w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-lg transition duration-300"
              >
                <ArrowUpRight size={16} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ y: -10 }}
          className="relative rounded-[24px] md:rounded-[20px] p-8 md:p-14 overflow-hidden group min-h-[500px] md:min-h-[550px] flex flex-col justify-between shadow-2xl transition hover:shadow-3xl"
        >
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1622599511051-16f55a1234d0?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#5C4033]/60 via-[#5C4033]/40 to-[#5C4033]/90 mix-blend-multiply"></div>
          <div className="flex justify-between items-start z-10 relative">
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="bg-black text-white px-4 md:px-5 py-1.5 md:py-2 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest shadow-lg"
            >
              Best Seller
            </motion.span>
            <div className="flex flex-col items-end">
              <div className="flex -space-x-3 mb-2">
                <img
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white/10"
                  src="https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                />
                <img
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white/10"
                  src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150"
                />
              </div>
              <span className="text-white text-[9px] md:text-[10px] opacity-90 text-right leading-tight font-medium text-shadow-sm">
                Recommended
                <br />
                by US Coaches
              </span>
            </div>
          </div>
          <div className="text-center z-10 relative mt-6 md:mt-8 mb-6 md:mb-8">
            <h3 className="text-4xl md:text-5xl font-medium text-white mb-2 md:mb-3 text-shadow-sm">
              12 Season
              <br />
              Package
            </h3>
            <p className="text-white/90 font-light text-base md:text-lg text-shadow-sm">
              Individualized
              <br />
              Training
            </p>
          </div>
          <div className="flex flex-col items-center z-10 relative w-full">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-black/80 backdrop-blur-md text-white px-8 md:px-10 py-3 md:py-4 rounded-full mb-8 md:mb-10 border border-white/10 shadow-xl"
            >
              <span className="text-2xl md:text-3xl font-bold">$98</span>{" "}
              <span className="text-[10px] md:text-xs text-white/60 font-medium uppercase tracking-wide">
                /Session
              </span>
            </motion.div>
            <div className="w-full flex justify-between items-center border-t border-white/30 pt-6 md:pt-8">
              <span className="border border-white/40 bg-black/20 backdrop-blur-sm rounded-full px-3 md:px-4 py-1.5 text-[9px] md:text-[10px] font-bold uppercase tracking-wide text-white">
                1 Year Expiry
              </span>
              <span className="text-white text-xs md:text-sm font-bold text-shadow-sm">
                $1176 / Total
              </span>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 45 }}
                whileTap={{ scale: 0.9 }}
                className="bg-white text-[#5C4033] w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-lg transition duration-300"
              >
                <ArrowUpRight size={16} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Pricing;
