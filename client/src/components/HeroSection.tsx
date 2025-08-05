import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Clock, ChevronDown } from "lucide-react";
import { useParallax } from "@/hooks/use-parallax";

export default function HeroSection() {
  const [currentTime, setCurrentTime] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const parallaxY = useParallax(0.5);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      setIsOpen(hours >= 9 && hours < 20);
      setCurrentTime(now.toLocaleTimeString());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleBookNow = () => {
    window.location.href = "tel:+1555123CUTS";
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-bg">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 parallax-bg"
        style={{ y: parallaxY }}
      >
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
          alt="Modern barbershop interior"
          className="w-full h-full object-cover opacity-20"
        />
      </motion.div>

      <div className="container mx-auto px-6 text-center z-10">
        <motion.h1
          className="text-6xl lg:text-8xl font-bold mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
            Elite Cuts
          </span>
        </motion.h1>

        <motion.p
          className="text-xl lg:text-2xl mb-8 text-gray-300"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Premium Barbershop Experience
        </motion.p>

        <motion.p
          className="text-lg mb-12 text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Where traditional craftsmanship meets modern style. Experience the ultimate in men's grooming.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.button
            onClick={handleBookNow}
            className="book-btn ripple px-8 py-4 rounded-full text-white font-semibold flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            <Phone size={20} />
            Book Now
          </motion.button>

          <motion.div
            className="flex items-center gap-3 text-gray-300"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            <div className="relative">
              <Clock size={24} />
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
              >
                <div className="w-1 h-3 bg-white absolute top-1 left-1/2 transform -translate-x-1/2 origin-bottom"></div>
              </motion.div>
            </div>
            <div>
              <div className={`font-semibold ${isOpen ? "text-green-400" : "text-red-400"}`}>
                {isOpen ? "Open Now" : "Closed"}
              </div>
              <div className="text-sm">Mon-Sat: 9AM-8PM</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={24} className="text-gray-400" />
      </motion.div>
    </section>
  );
}
