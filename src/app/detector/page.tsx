/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Leaf, Loader2 } from "lucide-react";

export default function DetectorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [bgImage, setBgImage] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // ✅ สุ่มรูปพื้นหลัง
  useEffect(() => {
    const images = [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1920&q=80",
    ];
    setBgImage(images[Math.floor(Math.random() * images.length)]);
  }, []);

  // ✅ แสดงตัวอย่างรูปภาพที่เลือก
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);

    // เคลียร์ผลลัพธ์เก่าทุกครั้งที่เลือกไฟล์ใหม่
    setResult(null);

    if (selectedFile) {
      setPreviewUrl(URL.createObjectURL(selectedFile));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("กรุณาเลือกรูปภาพก่อน!");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);

      // ✅ ใช้ URL จาก backend (แทน preview เดิม)
      if (data.image_url) {
        setPreviewUrl(data.image_url);
      }
    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาดในการอัปโหลด!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center transition-all duration-500"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />

      {/* กล่องเนื้อหา */}
      <div
        className="relative z-10 p-6 sm:p-8 w-full max-w-md text-center
                   rounded-2xl shadow-2xl border border-white/30
                   bg-white/20 dark:bg-black/40 backdrop-blur-xl"
      >
        <h1 className="flex items-center justify-center gap-2 text-2xl sm:text-3xl font-extrabold mb-4 text-white drop-shadow-md">
          <Leaf className="w-6 h-6 text-[#00DF82]" /> ตรวจโรคใบพืช
        </h1>
        <p className="text-sm text-gray-200 mb-6 drop-shadow-sm">
          อัปโหลดรูปภาพใบพืชเพื่อตรวจสอบว่าเป็นโรคหรือไม่
        </p>

        {/* อัปโหลดไฟล์ */}
        <div className="mb-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-200 
                       file:mr-4 file:py-2 file:px-4 
                       file:rounded-lg file:border-0 
                       file:text-sm file:font-semibold 
                       file:bg-[#00DF82] file:text-white
                       hover:file:bg-emerald-500"
          />
        </div>

        {/* แสดงรูปตัวอย่าง */}
        {previewUrl && (
          <div className="mb-4">
            <img
              src={previewUrl}
              alt="Uploaded preview"
              className="w-full h-48 object-cover rounded-lg shadow-md border"
            />
          </div>
        )}

        {/* ปุ่มอัปโหลด */}
        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="w-full flex justify-center items-center gap-2 bg-[#00DF82] text-white font-semibold 
                     px-4 py-2 rounded-lg hover:bg-emerald-500 
                     disabled:opacity-50 transition-colors duration-200"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" /> กำลังวิเคราะห์...
            </>
          ) : (
            "อัปโหลด & ทำนาย"
          )}
        </button>

        {/* กล่องผลลัพธ์ */}
        <AnimatePresence>
          {result && (
            <motion.div
              key="result-box"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mt-6 p-4 border-2 border-[#00DF82] rounded-lg 
                         bg-white/70 dark:bg-black/50 backdrop-blur-md"
            >
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                ✅ ผลการตรวจ:{" "}
                <span className="text-[#00DF82]">{result.prediction}</span>
              </p>
              <p className="mt-2 text-gray-800 dark:text-gray-300 ">
                ความเชื่อมั่น:{" "}
                <span className="font-semibold text-[#00DF82]">
                  {result.confidence}%
                </span>
              </p>

              {/* แถบความมั่นใจ */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mt-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.confidence}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-3 rounded-full bg-gradient-to-r from-[#00DF82] to-emerald-500"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ปุ่มกลับหน้าแรก */}
      <div className="relative z-10 mt-6">
        <Link
          href="/"
          className="inline-block bg-white/20 backdrop-blur-md border border-white/30
                     text-white font-semibold px-4 py-2 rounded-lg 
                     hover:bg-white/30 transition duration-200"
        >
          ⬅ กลับหน้าหลัก
        </Link>
      </div>

      {/* Footer */}
      <p className="relative z-10 text-gray-200 text-xs mt-6 drop-shadow-sm">
        สร้างด้วย ❤️ เพื่อระบบตรวจโรคใบพืช
      </p>
    </main>
  );
}
