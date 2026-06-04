"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="min-h- bg-[#f2f3f5] flex items-center py-24">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h1 className="text-5xl font-bold leading-tight md:text-6xl">
              Crafting Digital
              <br />
              <span className="text-[#18b67d]">Experiences</span>
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-gray-600">
              Full-stack Web Developer specialized in React & Node.js,
              building scalable applications with modern technology stacks.
            </p>

            <motion.a
              href="/cv.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#18b67d] px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-[#149766]"
            >
              Download CV
              <Download size={18} />
            </motion.a>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.7 },
              x: { duration: 0.7 },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <div className="relative overflow-hidden rounded-3xl shadow-xl w-full h-100">
  <Image
    src="/assets/hero.jpg"
    alt="Developer Workspace"
    fill
     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    priority
    className="object-cover"
  />
</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;