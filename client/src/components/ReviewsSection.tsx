import { motion } from "framer-motion";
import { Star, User } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function ReviewsSection() {
  const [ref, isVisible] = useScrollReveal();

  const reviews = [
    {
      name: "Michael Johnson",
      role: "Regular Client",
      rating: 5,
      text: "Absolutely the best barbershop experience I've ever had. The attention to detail is incredible, and the atmosphere is perfect for relaxation."
    },
    {
      name: "David Rodriguez",
      role: "Business Professional",
      rating: 5,
      text: "The master barbers here are true artists. Every cut is perfection, and the traditional shave is an experience you won't find anywhere else."
    },
    {
      name: "James Wilson",
      role: "Loyal Customer",
      rating: 5,
      text: "Elite Cuts lives up to its name. Premium service, skilled barbers, and an atmosphere that makes you feel like royalty. Highly recommended!"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section id="reviews" className="py-20 gradient-bg">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Client Reviews
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            What our clients say about their Elite Cuts experience
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              className="service-card rounded-2xl p-8 hover-lift"
              variants={cardVariants}
              whileHover={{ 
                y: -5,
                boxShadow: "0 20px 40px rgba(255, 255, 255, 0.1)"
              }}
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                delay: index * 2
              }}
            >
              <motion.div 
                className="flex mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.2 }}
              >
                {[...Array(review.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                  >
                    <Star className="text-yellow-400 fill-current" size={20} />
                  </motion.div>
                ))}
              </motion.div>

              <motion.p
                className="text-gray-300 mb-6 italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 + index * 0.3 }}
              >
                "{review.text}"
              </motion.p>

              <motion.div
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + index * 0.3 }}
              >
                <motion.div
                  className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center mr-4"
                  whileHover={{ scale: 1.1 }}
                >
                  <User className="text-white" size={20} />
                </motion.div>
                <div>
                  <div className="font-semibold">{review.name}</div>
                  <div className="text-gray-400 text-sm">{review.role}</div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
