"use client";

import { motion } from "framer-motion";
// import ThreeBackground from "../components/ThreeBackground";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* 3D Background */}
      {/* <ThreeBackground /> */}

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight"
        >
          <span className="text-indigo-600">Connect</span>{" "}
          <span className="text-blue-500">with</span>{" "}
          <span className="text-purple-600">Expert</span>{" "}
          <span className="text-indigo-700">Consultants</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl text-black max-w-2xl mx-auto"
        >
          Get professional advice from{" "}
          <span className="text-indigo-500 font-semibold">
            industry leaders
          </span>{" "}
          and accelerate your business growth with{" "}
          <span className="text-purple-500 font-semibold">
            personalized consultations.
          </span>
        </motion.p>

        {/* Buttons */}
        <div className="mt-8 flex space-x-4 justify-center">
          <Link href="/consultants">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-xl shadow-lg font-semibold hover:shadow-indigo-400/50 transition"
            >
              Find Consultants →
            </motion.button>
          </Link>

          <Link href="#about">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow px-6 py-3 rounded-xl font-semibold text-gray-700 hover:bg-gray-100 transition"
            >
              Learn More
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        <div>
          <p className="text-3xl font-bold text-indigo-600">10,000+</p>
          <p className="text-black">Consultations Completed</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-purple-600">500+</p>
          <p className="text-black">Expert Consultants</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-blue-600">98%</p>
          <p className="text-black">Client Satisfaction</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-pink-600">50+</p>
          <p className="text-black">Industry Specializations</p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 z-10">
        <div className="w-6 h-10 border-2 border-indigo-400 rounded-full flex items-start justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-2 h-2 bg-indigo-400 rounded-full mt-2"
          />
        </div>
      </div>
    </section>
  );
}
