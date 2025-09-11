"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf, BarChart3, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <main
      className="relative flex flex-col items-center justify-start min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-4 z-20 backdrop-blur-md ">
        <h1 className="text-xl font-extrabold tracking-wide">
          🌿 Leaf Disease
        </h1>
        <div className="hidden sm:flex space-x-8 font-medium">
          {["Services", "Features", "Guidelines", "About Us"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "")}`}
              className="relative group"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-emerald-400 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>
        <Link
          href="/detector"
          className="bg-emerald-500 px-4 py-2 rounded-lg font-semibold hover:bg-emerald-400 transition transform hover:scale-105"
        >
          Try Now
        </Link>
      </nav>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-40"
      >
        <h1 className="text-5xl sm:text-7xl font-extrabold">
          Leaf <span className="text-emerald-400">Disease</span>
        </h1>
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold">
          Detection System
        </h2>
        <p className="mt-6 text-gray-300 max-w-xl mx-auto">
          Upload a leaf photo to analyze and detect diseases instantly with AI.
        </p>
        <Link
          href="/detector"
          className="mt-8 inline-block bg-emerald-500 px-6 py-3 rounded-xl font-semibold text-lg hover:bg-emerald-400 transition transform hover:scale-110"
        >
          Get Started
        </Link>
      </motion.div>

      {/* Services Section */}
      <section id="services" className="relative z-10 py-20 px-6 w-full">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-6"
          >
            What We Offer
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "Disease Detection",
                desc: "Identify plant diseases quickly with one photo.",
                icon: <Leaf className="w-10 h-10 text-emerald-400" />,
              },
              {
                title: "Insights",
                desc: "Get instant results with prediction confidence.",
                icon: <BarChart3 className="w-10 h-10 text-emerald-400" />,
              },
              {
                title: "Global Access",
                desc: "Use anywhere, on desktop or mobile.",
                icon: <Globe className="w-10 h-10 text-emerald-400" />,
              },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/10 p-8 rounded-2xl backdrop-blur-md hover:scale-105 transition transform hover:shadow-lg hover:shadow-emerald-500/30"
              >
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h4 className="text-xl font-semibold text-emerald-400 mb-2">
                  {service.title}
                </h4>
                <p className="text-gray-200">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="relative z-10 py-20 px-6 bg-gradient-to-b from-black/80 to-black/60 w-full"
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12"
          >
            Features
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-10">
            {[
              {
                title: "AI Detection",
                desc: "Identify plant diseases instantly with AI-powered analysis.",
                img: "https://images.unsplash.com/photo-1617093727343-3794d7d05f2b?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Confidence Score",
                desc: "Every result includes accuracy confidence for better decisions.",
                img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Cross-Platform",
                desc: "Works on both desktop and mobile, anywhere and anytime.",
                img: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=600&q=80",
              },
            ].map((f, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/10 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition transform backdrop-blur-md"
              >
                <img
                  src={f.img}
                  alt={f.title}
                  className="h-40 w-full object-cover"
                />
                <div className="p-6 text-left">
                  <h4 className="text-xl font-semibold text-emerald-400 mb-2">
                    {f.title}
                  </h4>
                  <p className="text-gray-200 text-sm">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guidelines Section */}
      <section id="guidelines" className="relative z-10 py-20 px-6 w-full">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center"
          >
            Image Guidelines
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "Image Size",
                desc: "Max resolution 224x224 px",
                img: "https://images.unsplash.com/photo-1617957741640-d2596d3e3bdf?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Clear Focus",
                desc: "Leaf should be centered and visible",
                img: "https://images.unsplash.com/photo-1599206690034-bc86aa37e9a3?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "Good Lighting",
                desc: "Bright, natural light improves accuracy",
                img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
              },
            ].map((g, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="bg-black/40 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition transform"
              >
                <img
                  src={g.img}
                  alt={g.title}
                  className="h-36 w-full object-cover"
                />
                <div className="p-5 text-center">
                  <h4 className="text-lg font-semibold text-emerald-400">
                    {g.title}
                  </h4>
                  <p className="text-gray-300 text-sm">{g.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="aboutus"
        className="relative z-10 py-20 px-6 bg-gradient-to-r from-black/90 to-emerald-900/40 w-full"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.img
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=800&q=80"
            alt="About Us"
            className="rounded-2xl shadow-lg"
          />
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold mb-4">About Us</h3>
            <p className="text-gray-200 leading-relaxed">
              This project brings together agriculture and AI technology. Our
              mission is to help farmers detect crop diseases early, improve
              productivity, and create a sustainable farming future. By
              combining machine learning and user-friendly design, we make plant
              health monitoring accessible to everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-gray-400 text-sm bg-black/90 w-full">
        © {new Date().getFullYear()} Leaf Disease Detection. Built with ❤️
      </footer>
    </main>
  );
}
