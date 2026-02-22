import React from "react";
import { motion } from "framer-motion";
import { Search, ArrowUpRight, Volleyball, X, Equal } from "lucide-react";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" as any }}
      className="absolute top-[10px] w-[calc(100%-20px)] left-[10px] z-50 px-4 md:px-6 py-4 md:py-6"
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between relative">
        <div className="hidden md:flex items-center gap-2">
          {["About Us", "Offer", "Facilities", "Membership"].map((item) => (
            <motion.a
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
              key={item}
              className="bg-white/0 rounded-full border border-white/10 shadow-lg px-4 py-2 text-sm font-medium text-white transition"
              href="#"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white z-[60]"
          >
            {isMenuOpen ? <X size={24} /> : <Equal size={24} />}
          </motion.button>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 -top-4 md:-top-6 h-16 md:h-20 w-48 md:w-80 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-white header-notch shadow-sm"></div>
          <div className="relative flex items-center gap-2 -mt-1 md:-mt-2 z-10">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Volleyball className="text-black" size={22} />
            </motion.div>
            <span className="text-black font-bold text-base md:text-lg tracking-wide whitespace-nowrap">
              Sporties
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="hidden lg:flex items-center bg-white/10 backdrop-blur-md rounded-full px-5 py-3 border border-white/10 shadow-lg w-64 justify-between"
          >
            <span className="text-white/70 text-sm">Search here...</span>
            <Search className="text-white" size={18} />
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-4 md:px-6 py-2.5 md:py-3 rounded-full font-medium flex items-center gap-2 hover:bg-gray-900 transition shadow-lg text-sm md:text-base"
          >
            <span className="hidden sm:inline">Book Now</span>
            <span className="inline sm:hidden">Book</span>
            <motion.div
              whileHover={{ rotate: 45 }}
              className="flex items-center justify-center transition-transform"
            >
              <ArrowUpRight size={16} />
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: isMenuOpen ? 1 : 0, x: isMenuOpen ? 0 : -100 }}
        className={`fixed inset-0 bg-black/95 backdrop-blur-xl z-[55] flex flex-col items-center justify-center gap-8 ${isMenuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        {["About Us", "Offer", "Facilities", "Membership"].map((item) => (
          <motion.a
            key={item}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : 20 }}
            transition={{ delay: 0.1 }}
            className="text-white text-3xl font-medium"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            {item}
          </motion.a>
        ))}
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
