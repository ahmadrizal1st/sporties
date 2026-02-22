import React from "react";
import { motion } from "framer-motion";
import { Trophy, ArrowUpRight, Plus, ThumbsUp } from "lucide-react";

const Training: React.FC = () => {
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
      id="training"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="py-20 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden"
    >
      <motion.div
        variants={itemVariants}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16"
      >
        <h2 className="text-3xl md:text-6xl font-medium text-slate-900 leading-tight tracking-tight max-w-3xl">
          Build Your Strength
          <br />
          <span className="text-slate-300 italic font-light font-serif">
            with professional coaching
          </span>
        </h2>
        <div className="hidden lg:block pb-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-[1px] bg-slate-200"></span>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
              Excellence / 2024
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[1000px]">
        <motion.div
          variants={itemVariants}
          className="md:col-span-8 relative rounded-[32px] md:rounded-[48px] overflow-hidden group h-[400px] md:h-full shadow-2xl border border-slate-100"
        >
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>

          <div className="absolute top-6 md:top-10 left-6 md:left-10 flex flex-col md:flex-row items-start md:items-center gap-3">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-2xl flex items-center justify-center border border-white/20 shadow-2xl"
            >
              <Trophy className="text-white" size={26} />
            </motion.div>
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-full px-4 md:px-6 py-2 md:py-3 flex items-center gap-3 md:gap-4 shadow-2xl">
              <div className="flex -space-x-2 md:-space-x-3">
                <img
                  className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-white/20"
                  src="https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                />
                <img
                  className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-white/20"
                  src="https://images.pexels.com/photos/5336142/pexels-photo-5336142.jpeg?auto=compress&cs=tinysrgb&w=150"
                />
              </div>
              <span className="text-white text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em]">
                Join Experience
              </span>
            </div>
          </div>

          <div className="absolute bottom-10 md:bottom-12 left-8 md:left-12 max-w-xl pr-12">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <span className="w-8 md:w-12 h-[2px] bg-emerald-400"></span>
              <span className="text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] opacity-90">
                Certified Coaching
              </span>
            </div>
            <h3 className="text-white text-6xl md:text-9xl font-bold mb-4 md:mb-6 tracking-tighter leading-none">
              Experience
            </h3>
            <p className="text-white/80 text-lg md:text-xl font-light max-w-sm leading-relaxed">
              Our coaching staff has over 12 years of professional athletic
              experience.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 45 }}
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-8 md:bottom-12 right-6 md:right-12 bg-white text-black w-14 h-14 md:w-28 md:h-28 rounded-full flex items-center justify-center shadow-lg z-10"
          >
            <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12" />
          </motion.button>
        </motion.div>

        <div className="md:col-span-4 flex flex-col gap-8 h-full">
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="bg-white rounded-[32px] md:rounded-[48px] p-8 md:p-10 flex flex-col items-center justify-center text-center shadow-xl h-auto md:h-1/2 border border-slate-100 relative overflow-hidden group min-h-[350px]"
          >
            <motion.div
              whileHover={{ rotate: 90, scale: 1.1 }}
              className="absolute top-6 md:top-8 left-6 md:left-8 w-12 h-12 md:w-14 md:h-14 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-500 cursor-pointer"
            >
              <Plus size={20} />
            </motion.div>
            <div className="relative w-36 h-36 md:w-44 md:h-44 mb-6 md:mb-8">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 176 176"
              >
                <circle
                  className="text-slate-100"
                  cx="88"
                  cy="88"
                  fill="transparent"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="6"
                ></circle>
                <motion.circle
                  initial={{ strokeDashoffset: 502 }}
                  whileInView={{ strokeDashoffset: 130 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" as any }}
                  className="text-emerald-600"
                  cx="88"
                  cy="88"
                  fill="transparent"
                  r="80"
                  stroke="currentColor"
                  strokeDasharray="502"
                  strokeLinecap="round"
                  strokeWidth="8"
                ></motion.circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tighter">
                  08<span className="text-lg">hr</span>
                </span>
                <span className="text-[10px] md:text-[11px] text-slate-400 uppercase tracking-[0.3em] font-bold">
                  Daily Training
                </span>
              </div>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <img
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full border-4 border-white shadow-2xl"
                  src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=150"
                />
              </div>
            </div>
            <h4 className="font-bold text-2xl md:text-3xl leading-tight text-slate-900 tracking-tight">
              Comprehensive
              <br />
              Athletic Solutions
            </h4>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="relative rounded-[32px] md:rounded-[48px] overflow-hidden h-auto md:h-1/2 min-h-[300px] group shadow-xl border border-slate-100"
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full object-cover"
              src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=2070"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute top-6 md:top-8 left-6 md:left-8 bg-white/10 backdrop-blur-2xl rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white border border-white/20 shadow-2xl transform transition-transform group-hover:-translate-y-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
                Ultimate
              </p>
              <span className="opacity-90 font-serif italic text-base md:text-lg leading-none">
                Attention Details
              </span>
            </div>
            <motion.div
              whileHover={{ rotate: 90, scale: 1.1 }}
              className="absolute top-6 md:top-8 right-6 md:right-8 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-2xl hover:bg-white hover:text-black transition-colors duration-500 cursor-pointer"
            >
              <Plus size={22} />
            </motion.div>
            <motion.div
              whileInView={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute bottom-6 md:bottom-8 right-6 md:right-8 w-12 h-12 md:w-16 md:h-16 rounded-full bg-emerald-500 flex items-center justify-center shadow-2xl text-white transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500"
            >
              <ThumbsUp size={24} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Training;
