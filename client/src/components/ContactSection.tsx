import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function ContactSection() {
  const [ref, isVisible] = useScrollReveal();

  const handleBookAppointment = () => {
    window.location.href = "tel:+1555123CUTS";
  };

  const handleMapClick = () => {
    // In a real implementation, this would open Google Maps with the location
    window.open("https://maps.google.com/?q=123+Premium+Street,+Downtown+District,+City+12345", "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Find Us
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Visit our premium barbershop in the heart of the city
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16" ref={ref}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="bg-gray-800 rounded-2xl p-8 mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <MapPin className="text-2xl text-white mr-4" />
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="text-gray-300">123 Premium Street, Downtown District, City 12345</div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                  >
                    <Phone className="text-2xl text-white mr-4" />
                  </motion.div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-gray-300">(555) 123-CUTS</div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Mail className="text-2xl text-white mr-4" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-gray-300">info@elitecuts.com</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gray-800 rounded-2xl p-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <h3 className="text-2xl font-bold mb-6">Hours of Operation</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-gray-300">9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-gray-300">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-300">Closed</span>
                </div>
              </div>

              <div className="mt-8 text-center">
                <motion.button
                  onClick={handleBookAppointment}
                  className="book-btn ripple px-8 py-4 rounded-full text-white font-semibold w-full flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone size={20} />
                  Call to Book Appointment
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="bg-gray-800 rounded-2xl overflow-hidden hover-lift cursor-pointer"
              onClick={handleMapClick}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(255, 255, 255, 0.1)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <div className="h-96 relative bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <motion.div
                    className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(255, 255, 255, 0.7)",
                        "0 0 0 10px rgba(255, 255, 255, 0)",
                        "0 0 0 0 rgba(255, 255, 255, 0)"
                      ]
                    }}
                    transition={{ repeat: Infinity, duration: 3 }}
                  >
                    <MapPin className="text-black text-2xl" />
                  </motion.div>
                  <p className="text-white font-semibold">Interactive Map</p>
                  <p className="text-gray-300 text-sm">Click to view location</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
