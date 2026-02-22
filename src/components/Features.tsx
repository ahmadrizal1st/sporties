import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

const Features: React.FC = () => {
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
      className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <motion.div
          variants={itemVariants}
          className="lg:col-span-4 flex flex-col justify-between h-full"
        >
          <div>
            <span className="inline-block bg-gray-100 text-gray-900 text-[10px] px-3 py-1.5 rounded-full mb-6 font-bold uppercase tracking-widest border border-gray-200">
              Sports center
            </span>
            <h2 className="text-4xl md:text-5xl font-medium text-slate-900 leading-[1.15] mb-10 tracking-tight">
              Welcome to Sporties, where we help athletes push their boundaries
              and achieve greatness every day.
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group self-start flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full transition-all hover:bg-gray-800 shadow-lg mt-auto"
          >
            <span className="font-medium">Get in touch</span>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 45 }}
              className="bg-white text-black w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
            >
              <ArrowUpRight size={16} />
            </motion.div>
          </motion.button>
        </motion.div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="relative group rounded-[20px] overflow-hidden h-[480px] shadow-xl"
          >
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              alt="Outdoor sports field"
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=1041&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
            <div className="absolute top-6 left-6 bg-white/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
              <span className="text-white text-xs font-bold uppercase tracking-wide">
                Outdoor area
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
              <div className="flex justify-between items-end">
                <p className="text-white font-medium text-lg max-w-[70%] leading-snug">
                  Versatile space for a wide range of activities
                </p>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 45 }}
                  className="bg-white text-black w-12 h-12 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
                >
                  <ArrowUpRight size={20} />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="rounded-[20px] overflow-hidden h-[480px] bg-gray-50 border border-gray-100 flex flex-col shadow-xl"
          >
            <div className="relative h-[65%] w-full overflow-hidden">
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full z-10 shadow-sm">
                <span className="text-black text-xs font-bold uppercase tracking-wide">
                  Indoor
                </span>
              </div>
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                alt="Modern Court"
                className="w-full h-full object-cover rounded-[20px]"
                src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              />
            </div>
            <div className="p-8 h-[35%] flex flex-col justify-between bg-white rounded-b-[20px]">
              <h4 className="text-2xl font-bold text-slate-900">
                Futsal Court
              </h4>
              <div className="flex items-end justify-between">
                <p className="text-sm text-slate-500 max-w-[65%] leading-relaxed">
                  Explore the ideal space to play, train, and reach new heights.
                </p>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ x: -5 }}
                    className="border border-gray-200 rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition text-slate-400 hover:text-slate-900"
                  >
                    <ArrowLeft size={18} />
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-800 transition shadow-md"
                  >
                    <ArrowRight size={18} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Features;
