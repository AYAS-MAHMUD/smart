import React from "react";
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-pink-50 via-purple-50 to-emerald-50 py-24 px-6">
      {/* Decorative side SVGs */}
      <svg
        className="pointer-events-none absolute left-0 top-8 h-72 w-72 opacity-20"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="none" stroke="#7c3aed" strokeWidth="0.8">
          {[...Array(12)].map((_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy={30 + i * 8}
              rx={90 - i * 6}
              ry={30 + i * 2}
            />
          ))}
        </g>
      </svg>

      <svg
        className="pointer-events-none absolute right-0 bottom-4 h-72 w-72 opacity-20 rotate-180"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="none" stroke="#7c3aed" strokeWidth="0.8">
          {[...Array(12)].map((_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy={30 + i * 8}
              rx={90 - i * 6}
              ry={30 + i * 2}
            />
          ))}
        </g>
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h1 initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}  transition={{ duration: 1 }} className="mx-auto max-w-4xl text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight text-slate-900">
          Deal Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-violet-400">Products</span>
          <br />
          In A <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-violet-400">Smart</span> Way!
        </motion.h1>

        <p className="mt-6 text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
          SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!
        </p>

        {/* Search box */}
        <div className="mt-10 flex items-center justify-center">
          <div className="relative w-full max-w-3xl">
            <input
              className="w-full rounded-full bg-white/90 py-4 pl-6 pr-20 shadow-lg placeholder:font-medium placeholder:text-gray-400 focus:outline-none"
              placeholder="search For Products, Categories..."
            />

            <button
              aria-label="search"
              className="absolute right-1 top-1/2 -translate-y-1/2 mr-1 h-12 w-12 rounded-full bg-gradient-to-r from-purple-500 to-violet-400 shadow-lg flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-4 items-center justify-center">
          <button className="rounded-lg bg-gradient-to-r from-purple-600 to-violet-500 px-6 py-3 text-white font-semibold shadow-md hover:opacity-95">
            Watch All Products
          </button>

          <button className="rounded-lg border-2 border-purple-300 px-6 py-3 text-purple-700 font-medium hover:bg-white/60">
            Post an Product
          </button>
        </div>
      </div>

      {/* small center accent */}
      <div className="absolute left-1/2 top-4 -translate-x-1/2 h-0.5 w-8 rounded bg-gray-200 opacity-70" />
      <div className="absolute left-1/2 bottom-6 -translate-x-1/2 h-0.5 w-8 rounded bg-gray-200 opacity-70" />
    </section>
  );
}
