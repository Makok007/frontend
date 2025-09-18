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
        <h1 className="text-xl font-extrabold tracking-wide">🌿 ตรวจโรคใบไม้</h1>
        <div className="hidden sm:flex space-x-8 font-medium">
          {["บริการ", "คุณสมบัติ", "แนวทางการใช้", "เกี่ยวกับเรา"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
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
          เริ่มใช้งาน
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
          ระบบ<span className="text-emerald-400">ตรวจโรคใบไม้</span>
        </h1>
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold">
          ด้วยเทคโนโลยี AI
        </h2>
        <p className="mt-6 text-gray-300 max-w-xl mx-auto">
          อัปโหลดภาพใบไม้เพื่อวิเคราะห์และตรวจหาโรคได้ทันทีด้วย AI อัจฉริยะ
        </p>
        <Link
          href="/detector"
          className="mt-8 inline-block bg-emerald-500 px-6 py-3 rounded-xl font-semibold text-lg hover:bg-emerald-400 transition transform hover:scale-110"
        >
          ทดลองเลย
        </Link>
      </motion.div>

      {/* Services Section */}
      <section id="บริการ" className="relative z-10 py-20 px-6 w-full">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-6"
          >
            สิ่งที่เรามอบให้
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "ตรวจโรคพืช",
                desc: "ตรวจหาโรคใบไม้ได้อย่างรวดเร็วเพียงถ่ายภาพเดียว",
                icon: <Leaf className="w-10 h-10 text-emerald-400" />,
              },
              {
                title: "วิเคราะห์ผล",
                desc: "แสดงผลลัพธ์พร้อมระดับความมั่นใจ",
                icon: <BarChart3 className="w-10 h-10 text-emerald-400" />,
              },
              {
                title: "เข้าถึงได้ทุกที่",
                desc: "ใช้งานได้ทั้งบนคอมพิวเตอร์และมือถือ",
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
        id="คุณสมบัติ"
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
            คุณสมบัติเด่น
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-10">
            {[
              {
                title: "AI ตรวจโรค",
                desc: "ตรวจจับโรคใบไม้ได้ทันทีด้วยการประมวลผลจาก AI",
                img: "AIDetection.png",
              },
              {
                title: "ความแม่นยำ",
                desc: "ทุกผลลัพธ์มาพร้อมค่าความมั่นใจในการวิเคราะห์",
                img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=600&q=80",
              },
              {
                title: "ใช้งานได้ทุกแพลตฟอร์ม",
                desc: "รองรับทั้งคอมพิวเตอร์และมือถือ ใช้งานได้ทุกที่ทุกเวลา",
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
      <section id="แนวทางการใช้" className="relative z-10 py-20 px-6 w-full">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center"
          >
            แนวทางการถ่ายภาพ
          </motion.h3>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "ขนาดภาพ",
                desc: "ใช้ความละเอียดสูงสุด 224x224 px",
                img: "ImageSize.png",
              },
              {
                title: "ชัดเจน",
                desc: "ใบไม้ควรอยู่ตรงกลางและเห็นชัดเจน",
                img: "ClearFocus.png",
              },
              {
                title: "แสงสว่าง",
                desc: "แสงธรรมชาติช่วยให้ผลแม่นยำยิ่งขึ้น",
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
        id="เกี่ยวกับเรา"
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
            <h3 className="text-4xl font-bold mb-4">เกี่ยวกับเรา</h3>
            <p className="text-gray-200 leading-relaxed">
              โปรเจกต์นี้นำเทคโนโลยีการเกษตรและ AI มาผสมผสานกัน
              เป้าหมายของเราคือช่วยเกษตรกรตรวจหาโรคพืชได้เร็วขึ้น
              เพิ่มผลผลิต และสร้างอนาคตการเกษตรที่ยั่งยืน
              โดยใช้ Machine Learning ควบคู่กับการออกแบบที่ใช้งานง่าย
              เพื่อให้ทุกคนเข้าถึงการตรวจสุขภาพพืชได้สะดวก
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-gray-400 text-sm bg-black/90 w-full">
        © {new Date().getFullYear()} ระบบตรวจโรคใบไม้. พัฒนาด้วย ❤️
      </footer>
    </main>
  );
}
