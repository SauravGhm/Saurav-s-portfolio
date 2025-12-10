
"use client";
import ThreeScene from "./ThreeScene";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="p-10">
      <motion.h1 
        className="text-5xl font-bold"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Hi, I'm <span className="text-sky-500">Saurav Ghimire</span>.
      </motion.h1>
      <p className="mt-4 text-lg text-gray-700">
        Robotics • AI • Computer Vision • LLMs in Construction Automation
      </p>

      <div className="mt-10">
        <ThreeScene />
      </div>
    </section>
  );
}
