import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function ContactSection() {
  const [ref, isVisible] = useScrollReveal();
  
  // Get current status based on Michigan Eastern Time
  const getCurrentStatus = () => {
    const now = new Date();
    const michiganTime = new Date(now.toLocaleString("en-US", {timeZone: "America/Detroit"}));
    const day = michiganTime.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hours = michiganTime.getHours();
    const minutes = michiganTime.getMinutes();
    const currentTime = hours + minutes / 60;
    
    // Monday = 1 (Closed)
    if (day === 1) {
      return { isOpen: false, message: "Closed - Monday" };
    }
    
    // Tuesday-Thursday = 2,3,4 (10 AM - 7 PM)
    if (day >= 2 && day <= 4) {
      if (currentTime >= 10 && currentTime < 19) {
        return { isOpen: true, message: "Open until 7 PM" };
      } else if (currentTime < 10) {
        return { isOpen: false, message: "Closed - Opens at 10 AM" };
      } else {
        return { isOpen: false, message: "Closed - Opens tomorrow at 10 AM" };
      }
    }
    
    // Friday-Saturday = 5,6 (9 AM - 7 PM)
    if (day === 5 || day === 6) {
      if (currentTime >= 9 && currentTime < 19) {
        return { isOpen: true, message: "Open until 7 PM" };
      } else if (currentTime < 9) {
        return { isOpen: false, message: "Closed - Opens at 9 AM" };
      } else {
        return { isOpen: false, message: "Closed - Opens tomorrow at 9 AM" };
      }
    }
    
    // Sunday = 0 (10 AM - 2 PM)
    if (day === 0) {
      if (currentTime >= 10 && currentTime < 14) {
        return { isOpen: true, message: "Open until 2 PM" };
      } else if (currentTime < 10) {
        return { isOpen: false, message: "Closed - Opens at 10 AM" };
      } else {
        return { isOpen: false, message: "Closed - Opens Tuesday at 10 AM" };
      }
    }
    
    return { isOpen: false, message: "Closed" };
  };
  
  const status = getCurrentStatus();

  const handleBookAppointment = () => {
    window.location.href = "tel:+13132542281";
  };

  const handleMapClick = () => {
    window.open("https://www.google.com/maps/place/House+of+Fades+Barbershop/@42.2808119,-83.2726601,17z/data=!3m1!4b1!4m6!3m5!1s0x883b4a18c5a5ce2b:0x511eed884c29a4e0!8m2!3d42.280808!4d-83.2700852!16s%2Fg%2F11lsw640m2?entry=ttu&g_ep=EgoyMDI1MDczMC4wIKXMDSoASAFQAw%3D%3D", "_blank");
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
                    <div className="text-gray-300">4005 S Telegraph Rd, Dearborn Heights, MI 48125</div>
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
                    <div className="text-gray-300">(313) 254-2281</div>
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
                    <div className="text-gray-300">info@houseoffades.com</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gray-800 rounded-2xl p-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <h3 className="text-2xl font-bold">Hours of Operation</h3>
                <motion.div
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                    status.isOpen 
                      ? 'bg-green-500/20 text-green-400 border border-green-400' 
                      : 'bg-red-500/20 text-red-400 border border-red-400'
                  }`}
                  animate={{ 
                    scale: status.isOpen ? [1, 1.05, 1] : 1,
                    opacity: status.isOpen ? [1, 0.8, 1] : 1
                  }}
                  transition={{ 
                    repeat: status.isOpen ? Infinity : 0, 
                    duration: 2 
                  }}
                >
                  <Clock size={16} />
                  {status.isOpen ? 'OPEN' : 'CLOSED'}
                </motion.div>
              </div>
              
              <motion.div 
                className={`mb-4 p-3 rounded-lg ${
                  status.isOpen 
                    ? 'bg-green-500/10 border border-green-400/30' 
                    : 'bg-red-500/10 border border-red-400/30'
                }`}
                animate={{ 
                  boxShadow: status.isOpen 
                    ? ["0 0 0 rgba(34, 197, 94, 0)", "0 0 20px rgba(34, 197, 94, 0.3)", "0 0 0 rgba(34, 197, 94, 0)"]
                    : "0 0 0 rgba(239, 68, 68, 0)"
                }}
                transition={{ 
                  repeat: status.isOpen ? Infinity : 0, 
                  duration: 3 
                }}
              >
                <div className="text-center font-medium">
                  {status.message}
                </div>
              </motion.div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Monday</span>
                  <span className="text-red-400">Closed</span>
                </div>
                <div className="flex justify-between">
                  <span>Tuesday - Thursday</span>
                  <span className="text-gray-300">10:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday - Saturday</span>
                  <span className="text-gray-300">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-300">10:00 AM - 2:00 PM</span>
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
              className="bg-gray-800 rounded-2xl overflow-hidden hover-lift"
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(255, 255, 255, 0.1)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <div className="h-96 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2952.8537883842477!2d-83.27266008454787!3d42.2808119791885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883b4a18c5a5ce2b%3A0x511eed884c29a4e0!2s4005%20S%20Telegraph%20Rd%2C%20Dearborn%20Heights%2C%20MI%2048125%2C%20USA!5e0!3m2!1sen!2sus!4v1645678901234!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '16px' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="House of Fades Barbershop Location"
                ></iframe>
                <motion.div 
                  className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm font-semibold border border-white/20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 }}
                >
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    House of Fades
                  </div>
                </motion.div>
                <motion.button
                  onClick={handleMapClick}
                  className="absolute bottom-4 left-4 bg-white/90 hover:bg-white text-black px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MapPin size={16} />
                  Open in Google Maps
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
