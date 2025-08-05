import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function AboutSection() {
  const [ref, isVisible] = useScrollReveal();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center" ref={ref}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            <motion.h2
              className="text-5xl font-bold mb-6"
              variants={itemVariants}
            >
              <span className="animate-text-shimmer">
                About House of Fades
              </span>
            </motion.h2>

            <motion.p
              className="text-lg text-gray-300 mb-6"
              variants={itemVariants}
            >
              For over 15 years, House of Fades has been the premier destination for discerning gentlemen who demand excellence in grooming. Our master barbers combine time-honored techniques with contemporary style.
            </motion.p>

            <motion.p
              className="text-gray-400 mb-8"
              variants={itemVariants}
            >
              Every cut, every shave, every detail is crafted with precision and artistry. We don't just cut hair – we create experiences that leave you looking and feeling your absolute best.
            </motion.p>

            <motion.div
              className="flex gap-8"
              variants={itemVariants}
            >
              <div className="text-center">
                <motion.div
                  className="text-3xl font-bold text-white"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  5000+
                </motion.div>
                <div className="text-gray-400">Happy Clients</div>
              </div>
              <div className="text-center">
                <motion.div
                  className="text-3xl font-bold text-white"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                >
                  15+
                </motion.div>
                <div className="text-gray-400">Years Experience</div>
              </div>
              <div className="text-center">
                <motion.div
                  className="text-3xl font-bold text-white"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                >
                  4.9
                </motion.div>
                <div className="text-gray-400">Rating</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            <motion.div
              className="relative premium-hover-lift animate-liquid-morph"
              whileHover={{ 
                y: -15, 
                scale: 1.03, 
                rotateY: 5,
                rotateX: 2
              }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional barbershop interior"
                className="rounded-2xl shadow-2xl w-full animate-ultra-glow"
                whileHover={{ 
                  scale: 1.08,
                  filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
                }}
                transition={{ duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
              <motion.div
                className="absolute bottom-6 left-6 text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <div className="text-xl font-semibold">Premium Environment</div>
                <div className="text-gray-300">Comfort meets craftsmanship</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
