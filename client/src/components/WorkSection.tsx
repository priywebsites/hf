import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import barbershopWork1 from "@assets/barbershop-work-1.jpeg";
import barbershopWork2 from "@assets/barbershop-work-2.jpeg";
import barbershopWork3 from "@assets/barbershop-work-3.jpeg";
import barbershopWork4 from "@assets/barbershop-work-4.jpeg";

export default function WorkSection() {
  const [ref, isVisible] = useScrollReveal();

  const workImages = [
    {
      src: barbershopWork1,
      alt: "House of Fades professional work - Haircut 1"
    },
    {
      src: barbershopWork2, 
      alt: "House of Fades professional work - Haircut 2"
    },
    {
      src: barbershopWork3,
      alt: "House of Fades professional work - Haircut 3"
    },
    {
      src: barbershopWork4,
      alt: "House of Fades professional work - Haircut 4"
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
              className="premium-hover-lift animate-liquid-morph animate-mega-rotate-3d"
              variants={imageVariants}
              whileHover={{ 
                y: -25, 
                scale: 1.1,
                rotateY: 15,
                rotateX: 8,
                rotateZ: 5,
                boxShadow: "0 70px 140px rgba(255, 255, 255, 0.35)"
              }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 10,
                duration: 0.8
              }}
            >
              <motion.img
                src={image.src}
                alt={image.alt}
                className="rounded-2xl shadow-2xl w-full h-80 object-cover animate-ultra-glow animate-quantum-pulse"
                whileHover={{ 
                  scale: [1, 1.12, 1.08, 1.15], 
                  filter: [
                    "grayscale(50%) brightness(0.8)",
                    "grayscale(0%) brightness(1.2) saturate(1.5) hue-rotate(10deg)",
                    "grayscale(0%) brightness(1.3) saturate(1.8) hue-rotate(-5deg)",
                    "grayscale(0%) brightness(1.4) saturate(2) hue-rotate(15deg)"
                  ],
                  rotateZ: [0, 5, -3, 8, -2, 0],
                  borderRadius: ["16px", "25px", "12px", "30px", "16px"]
                }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.175, 0.885, 0.32, 1.275],
                  times: [0, 0.25, 0.5, 0.75, 1]
                }}
                initial={{ 
                  filter: "grayscale(70%) brightness(0.8)",
                  scale: 0.95
                }}
                animate={{ 
                  filter: "grayscale(50%) brightness(0.9)",
                  scale: 1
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
