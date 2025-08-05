import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Clock, ChevronDown } from "lucide-react";
import { useParallax } from "@/hooks/use-parallax";
import heroBackground from "@assets/hero-background.jpeg";

export default function HeroSection() {
  const [currentTime, setCurrentTime] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const parallaxY = useParallax(0.5);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
      
      let isCurrentlyOpen = false;
      
      if (day === 0) { // Sunday: 10 AM - 2 PM
        isCurrentlyOpen = hours >= 10 && hours < 14;
      } else if (day === 1) { // Monday: Closed
        isCurrentlyOpen = false;
      } else if (day === 5 || day === 6) { // Friday & Saturday: 9 AM - 7 PM
        isCurrentlyOpen = hours >= 9 && hours < 19;
      } else { // Tuesday, Wednesday, Thursday: 10 AM - 7 PM
        isCurrentlyOpen = hours >= 10 && hours < 19;
      }
      
      setIsOpen(isCurrentlyOpen);
      setCurrentTime(now.toLocaleTimeString());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleBookNow = () => {
    window.location.href = "tel:+13132542281";
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-bg">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 parallax-bg"
        style={{ y: parallaxY }}
      >
        <img
          src={heroBackground}
          alt="House of Fades Barbershop Interior"
          className="w-full h-full object-cover opacity-30"
          style={{ filter: 'brightness(0.4) contrast(1.1)' }}
        />
      </motion.div>

      <div className="container mx-auto px-6 text-center z-10">
        <motion.h1
          className="text-6xl lg:text-8xl font-bold mb-6"
          initial={{ opacity: 0, y: 80, rotateX: 15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, ease: [0.175, 0.885, 0.32, 1.275] }}
        >
          <span className="animate-text-shimmer animate-liquid-morph">
            House of Fades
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
            className="luxury-ripple px-8 py-4 rounded-full text-white font-semibold flex items-center gap-3 bg-gradient-to-r from-gray-800 via-black to-gray-800 animate-ultra-glow"
            whileHover={{ 
              scale: 1.08, 
              rotateX: 5,
              boxShadow: "0 20px 40px rgba(255, 255, 255, 0.2)" 
            }}
            whileTap={{ scale: 0.95, rotateX: -5 }}
            animate={{ 
              y: [0, -15, 0],
              rotateZ: [0, 2, -2, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 4,
              ease: [0.175, 0.885, 0.32, 1.275]
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            >
              <Phone size={20} />
            </motion.div>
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
              <div className="text-sm">Tue-Thu: 10AM-7PM | Fri-Sat: 9AM-7PM</div>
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
