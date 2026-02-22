import React from "react";
import { motion } from "framer-motion";
import { Share2, ArrowRight, Smartphone } from "lucide-react";

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as any },
    },
  };

  return (
    <header className="relative w-full min-h-95vh lg:h-[95vh] rounded-[20px] overflow-hidden bg-gray-900">
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          alt="Fitness training session at gym"
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1646912355041-3ce00cdbf56a?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      </motion.div>

      <motion.div
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute top-24 md:top-32 right-4 md:right-8 flex flex-col space-y-2 md:space-y-3 z-20"
      >
        <div className="flex flex-col gap-2">
          {["Instagram", "Twitter", "Facebook"].map((social) => (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              key={social}
              className="w-full h-8 md:h-10 px-3 md:px-5 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition bg-white/10 backdrop-blur-md border border-white/10"
            >
              <span className="font-bold text-[10px] md:text-xs">{social}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 h-full flex flex-col justify-end pb-10 md:pb-20 px-6 md:px-12 max-w-[1440px] mx-auto pt-32"
      >
        <motion.div
          variants={itemVariants}
          className="absolute top-40 left-12 hidden lg:block"
        >
          <div className="glass-panel p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">9.8</span>
              </div>
              <div>
                <p className="text-white font-bold text-lg">Rating</p>
                <p className="text-white/50 text-xs">from 2,500+ reviews</p>
              </div>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-4 h-4 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full">
          <motion.div variants={itemVariants} className="lg:col-span-8">
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-7xl font-medium text-white leading-[1.1] md:leading-[0.95] mb-6 md:mb-8 tracking-tight"
            >
              Energize, Evolve,
              <br />
              <span className="md:pl-2">and Elevate Your</span> <br />
              <span className="font-serif italic font-light md:ml-4 opacity-90">
                Athletic Potential
              </span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-white/70 max-w-lg text-sm font-light leading-relaxed mb-8 lg:mb-0"
            >
              Unlock peak performance with tailored training systems designed
              for modern athletes who demand excellence.
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="lg:col-span-4 flex flex-col items-center md:items-end space-y-6"
          >
            <motion.div
              whileHover={{ y: -5 }}
              className="glass-panel p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] w-full max-w-sm backdrop-blur-xl bg-black/20 border-white/10"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-white text-lg font-medium">
                  Refer a friend
                </h3>
                <Share2 className="text-white/60" size={20} />
              </div>
              <p className="text-white/60 text-sm mb-6">
                Share your referral link with friends
              </p>
              <div className="bg-white/10 rounded-full p-1.5 pl-5 flex items-center justify-between backdrop-blur-sm">
                <span className="text-white text-sm font-medium">
                  Share link
                </span>
                <div className="flex -space-x-2">
                  <img
                    alt="Member photo"
                    className="w-8 h-8 rounded-full border border-white/20 object-cover"
                    src="https://images.pexels.com/photos/8438086/pexels-photo-8438086.jpeg?auto=compress&cs=tinysrgb&w=150"
                  />
                  <img
                    alt="Member photo"
                    className="w-8 h-8 rounded-full border border-white/20 object-cover"
                    src="https://images.pexels.com/photos/5336142/pexels-photo-5336142.jpeg?auto=compress&cs=tinysrgb&w=150"
                  />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold border border-white/20 cursor-pointer"
                  >
                    <ArrowRight size={16} />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="glass-panel px-6 py-4 rounded-full flex items-center justify-between gap-6 w-full max-w-sm"
            >
              <span className="text-white text-sm font-medium leading-tight">
                Download
                <br />
                Our App
              </span>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-black hover:bg-gray-900 w-10 h-10 flex items-center justify-center text-white p-2.5 rounded-full transition border border-white/10"
                >
                  <span className="material-symbols-outlined text-lg">
                    <svg
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                  </span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-black hover:bg-gray-900 w-10 h-10 flex items-center justify-center text-white p-2.5 rounded-full transition border border-white/10"
                >
                  <Smartphone size={20} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </header>
  );
};

export default Hero;
