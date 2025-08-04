
'use client';
import React from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900 p-10 font-sans overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.08 }}
        transition={{ duration: 1 }}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.3), transparent 50%), radial-gradient(circle at 70% 70%, rgba(0,191,255,0.3), transparent 50%)",
          animation: "pulse 10s infinite"
        }}
      />
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center space-y-6 mb-20 relative z-10"
      >
        <h1 className="text-7xl font-extrabold tracking-wide bg-gradient-to-r from-blue-600 to-cyan-400 text-transparent bg-clip-text">
          AM ScaleFlow
        </h1>
        <p className="text-xl max-w-4xl mx-auto text-gray-700">
          Founded by an 18-year-old with vision and values. We help your business grow with ethical strategy, next-gen tools, and real collaboration — because we care deeply about your brand.
        </p>
      </motion.header>
    </div>
  );
}
