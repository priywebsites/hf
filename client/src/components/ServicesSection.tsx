import { motion } from "framer-motion";
import { Scissors, Sparkles, Zap, Package, User, Crown } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function ServicesSection() {
  const [ref, isVisible] = useScrollReveal();

  const services = [
    {
      icon: <Scissors size={32} />,
      title: "Precision Cuts",
      description: "Expert styling tailored to your face shape and lifestyle",
      price: "$45"
    },
    {
      icon: <Sparkles size={32} />,
      title: "Traditional Shave",
      description: "Hot towel treatment with straight razor precision",
      price: "$35"
    },
    {
      icon: <Zap size={32} />,
      title: "Beard Styling",
      description: "Professional beard trimming and shaping",
      price: "$25"
    },
    {
      icon: <Package size={32} />,
      title: "Deluxe Package",
      description: "Cut, shave, beard trim, and scalp massage",
      price: "$80"
    },
    {
      icon: <User size={32} />,
      title: "Business Cut",
      description: "Professional styling for the corporate gentleman",
      price: "$55"
    },
    {
      icon: <Crown size={32} />,
      title: "VIP Experience",
      description: "Premium service with complimentary beverage",
      price: "$120"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const handleBookService = (service: string) => {
    window.location.href = `tel:+13132542281`;
  };

  return (
    <section id="services" className="py-20 gradient-bg">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Premium grooming services tailored to the modern gentleman
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="premium-card rounded-2xl p-8 text-center animate-liquid-morph"
              variants={cardVariants}
              whileHover={{ 
                y: -12,
                scale: 1.03,
                rotateY: 5,
                rotateX: 3,
                boxShadow: "0 25px 50px rgba(255, 255, 255, 0.15)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <motion.div
                className="text-4xl mb-4 text-white"
                whileHover={{ 
                  rotate: [0, -15, 15, -10, 10, 0],
                  scale: [1, 1.2, 1.1, 1.15, 1],
                  y: [-5, -10, -5]
                }}
                transition={{ duration: 0.8, ease: [0.175, 0.885, 0.32, 1.275] }}
                animate={{ 
                  y: [0, -5, 0],
                  rotateZ: [0, 2, -2, 0]
                }}
                style={{ 
                  transformOrigin: "center",
                  filter: "drop-shadow(0 0 15px rgba(255, 255, 255, 0.3))"
                }}
              >
                {service.icon}
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              
              <motion.div
                className="text-2xl font-bold text-white mb-4"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
              >
                {service.price}
              </motion.div>
              
              <motion.button
                onClick={() => handleBookService(service.title)}
                className="luxury-ripple px-6 py-3 rounded-full text-white font-semibold w-full bg-gradient-to-r from-gray-800 via-black to-gray-800 animate-ultra-glow"
                whileHover={{ 
                  scale: 1.08,
                  rotateX: 5,
                  boxShadow: "0 15px 30px rgba(255, 255, 255, 0.2)"
                }}
                whileTap={{ scale: 0.92, rotateX: -5 }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  backgroundPosition: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }
                }}
              >
                Book Service
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
