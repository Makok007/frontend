/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function DetectorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please select an image first!");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://10.124.79.204:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Error uploading file!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content Box - Glassmorphism */}
      <div
        className="relative z-10 p-6 sm:p-8 w-full max-w-md text-center
                   rounded-2xl shadow-2xl border border-white/30
                   bg-white/20 backdrop-blur-xl"
      >
        <h1 className="text-2xl sm:text-3xl font-extrabold mb-4 text-white drop-shadow-md">
          🌿 Leaf Disease Detector
        </h1>
        <p className="text-sm text-gray-200 mb-6 drop-shadow-sm">
          Upload a leaf image to detect if it is healthy or diseased.
        </p>

        {/* File Upload */}
        <div className="mb-4">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-gray-200 
                       file:mr-4 file:py-2 file:px-4 
                       file:rounded-lg file:border-0 
                       file:text-sm file:font-semibold 
                       file:bg-[#00DF82] file:text-white
                       hover:file:bg-emerald-500"
          />
        </div>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="w-full bg-[#00DF82] text-white font-semibold 
                     px-4 py-2 rounded-lg hover:bg-emerald-500 
                     disabled:opacity-50 transition-colors duration-200"
        >
          {loading ? "Analyzing..." : "Upload & Predict"}
        </button>

        {/* Result Box */}
        {/* Result Box + Animation */}
        <AnimatePresence>
          {result && (
            <motion.div
              key="result-box"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mt-6 p-4 border-2 border-[#00DF82] rounded-lg 
                         bg-white/70 dark:bg-black/40 backdrop-blur-md"
            >
              <p className="text-lg font-bold">
                ✅ Prediction:{" "}
                <span className="text-[#00DF82]">{result.prediction}</span>
              </p>
              <p className="mt-2">
                Confidence:{" "}
                <span className="font-semibold">{result.confidence}%</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Back Button */}
        <div className="mt-6">
          <Link
            href="/"
            className="inline-block bg-white/20 backdrop-blur-md border border-white/30
                       text-white font-semibold px-4 py-2 rounded-lg 
                       hover:bg-white/30 transition duration-200"
          >
            ⬅ Back to Home
          </Link>
        </div>

      {/* Footer */}
      <p className="relative z-10 text-gray-200 text-xs mt-6 drop-shadow-sm">
        Made with ❤️ for Leaf Disease Detection
      </p>
    </main>
  );
}
