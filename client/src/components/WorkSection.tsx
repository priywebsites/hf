import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function WorkSection() {
  const [ref, isVisible] = useScrollReveal();

  const workImages = [
    {
      src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
      alt: "Professional barber cutting client's hair"
    },
    {
      src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
      alt: "Professional barber tools and scissors"
    },
    {
      src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
      alt: "Modern men's haircut styling result"
    },
    {
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
      alt: "Modern barbershop exterior storefront"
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

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="work" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Our Work
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Showcasing the artistry and precision of our master barbers
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {workImages.map((image, index) => (
            <motion.div
              key={index}
              className="premium-hover-lift animate-liquid-morph"
              variants={imageVariants}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                rotateY: 5,
                rotateX: 3,
                boxShadow: "0 30px 60px rgba(255, 255, 255, 0.15)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <motion.img
                src={image.src}
                alt={image.alt}
                className="rounded-2xl shadow-2xl w-full h-80 object-cover animate-ultra-glow"
                whileHover={{ 
                  scale: 1.08, 
                  filter: ["grayscale(50%)", "grayscale(0%)", "brightness(1.1)"],
                  rotateZ: [0, 2, -1, 0]
                }}
                transition={{ duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
                initial={{ filter: "grayscale(70%) brightness(0.8)" }}
                animate={{ 
                  filter: "grayscale(50%) brightness(0.9)"
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            className="book-btn ripple px-8 py-4 rounded-full text-white font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View More Work
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
