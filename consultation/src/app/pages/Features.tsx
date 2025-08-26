"use client";

import { motion } from "framer-motion";
import { Users, Calendar, Shield, Clock } from "lucide-react";

const features = [
  {
    icon: <Users className="w-8 h-8 text-white" />,
    title: "Expert Consultants",
    description: "Connect with top-tier professionals across various industries",
    gradient: "from-indigo-500 to-blue-500",
    shadow: "shadow-[0_0_30px_rgba(99,102,241,0.6)]",
  },
  {
    icon: <Calendar className="w-8 h-8 text-white" />,
    title: "Easy Booking",
    description: "Schedule consultations with just a few clicks",
    gradient: "from-blue-500 to-sky-500",
    shadow: "shadow-[0_0_30px_rgba(59,130,246,0.6)]",
  },
  {
    icon: <Shield className="w-8 h-8 text-white" />,
    title: "Secure Platform",
    description: "Your data and conversations are completely secure",
    gradient: "from-sky-500 to-indigo-500",
    shadow: "shadow-[0_0_30px_rgba(14,165,233,0.6)]",
  },
  {
    icon: <Clock className="w-8 h-8 text-white" />,
    title: "24/7 Support",
    description: "Get help whenever you need it with our round-the-clock support",
    gradient: "from-indigo-500 to-blue-500",
    shadow: "shadow-[0_0_30px_rgba(79,70,229,0.6)]",
  },
];

export default function Features() {
  return (
    <section className="relative py-24 px-8 md:px-16 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl font-extrabold mb-6">
          Why Choose <span className="text-indigo-600">ConsultPro</span>?
        </h2>
        <p className="text-lg text-gray-600 mb-16">
          We connect you with the right experts to solve your business challenges and unlock new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              className={`p-8 bg-white rounded-2xl shadow-lg transition relative group hover:${feature.shadow}`}
            >
              {/* Icon container */}
              <div
                className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-md group-hover:scale-110 transform transition duration-300`}
              >
                {feature.icon}
              </div>

              {/* Text */}
              <h3 className="text-xl font-semibold text-gray-800">
                {feature.title}
              </h3>
              <p className="mt-3 text-gray-500 text-base">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
