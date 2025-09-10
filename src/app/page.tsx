"use client";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main
      className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-4 z-10">
        <h1 className="text-xl font-bold">🌿 Leaf Disease</h1>
        <div className="space-x-6 text-sm font-medium hidden sm:flex">
          <a href="#services" className="hover:text-emerald-300">Services</a>
          <a href="#features" className="hover:text-emerald-300">Features</a>
          <a href="#about" className="hover:text-emerald-300">About Us</a>
        </div>
        <Link
          href="/detector"
          className="bg-emerald-500 px-4 py-2 rounded-lg font-semibold hover:bg-emerald-400 transition"
        >
          Try Now
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl sm:text-7xl font-extrabold">
          Leaf <span className="text-emerald-400">Disease</span>
        </h1>
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold">
          Detection System
        </h2>
        <p className="mt-6 text-gray-200 max-w-xl mx-auto">
          Upload a leaf photo to analyze and detect diseases instantly with AI.
        </p>
        <Link
          href="/detector"
          className="mt-8 inline-block bg-emerald-500 px-6 py-3 rounded-xl font-semibold text-lg hover:bg-emerald-400 transition"
        >
          Get Started
        </Link>
      </div>
    </main>
  );
}
