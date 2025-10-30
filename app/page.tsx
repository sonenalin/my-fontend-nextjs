"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import Hero from "@/components/hero";


interface Section {
  id?: string;
  subTitle: string;
  title: string;
  description: string;
  imageURL: string;
  type: "A" | "B";
}

export default function Home() {
  const [sections, setSections] = useState<Section[]>([]);
  const sectionsRef = collection(db, "sections");

  // ✅ โหลดข้อมูลจาก Firestore
  const fetchSections = async () => {
    try {
      const snapshot = await getDocs(sectionsRef);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Section[];
      setSections(data);
    } catch (error) {
      console.error("Error fetching sections:", error);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  return (
    <main className="flex flex-col items-center bg-gradient-to-b from-blue-50 to-white min-h-screen">
      {/* 🔹 Hero Section */}
      <section className="w-full min-h-screen mt-0">
        <Hero />
      </section>


      {/* 🔹 About Sections */}
      <section id="about" className="w-full max-w-6xl px-6 py-10">
        <h2 className="text-4xl font-extrabold text-center text-blue-600 mb-10 tracking-tight drop-shadow-sm">
          🏆 About Our Café
        </h2>

        {sections.length === 0 ? (
          <div className="text-center text-gray-500 italic py-10 animate-pulse">
            Loading content... ☕
          </div>
        ) : (
          <div className="space-y-12">
            {sections.map((section, index) => (
              <div
                key={section.id}
                className={`flex flex-col md:flex-row items-center gap-8 p-6 rounded-2xl shadow-md bg-white hover:shadow-xl transition duration-300 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
              >
                {/* 🔹 Image */}
                <div className="relative flex-shrink-0 w-full md:w-1/2 overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="/aboutImage2.gif"     // ✅ เรียกผ่าน path ของ public
                    alt={section.title}
                    className="w-full h-[280px] md:h-[350px] object-cover brightness-95 saturate-[1.1] hover:scale-105 transition-transform duration-500 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </div>



                {/* 🔹 Text Content */}
                <div className="md:w-1/2 text-gray-700 space-y-3">
                  <h3 className="text-sm uppercase text-blue-500 tracking-widest font-semibold">
                    {section.subTitle}
                  </h3>
                  <h2 className="text-3xl font-bold text-gray-800">
                    {section.title}
                  </h2>
                  <p className="text-lg leading-relaxed">
                    {section.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>



      {/* 🔹 Services Section */}
      <section id="services" className="w-full max-w-6xl px-6 py-16 bg-blue-100 rounded-2xl my-10">
        <h2 className="text-4xl font-extrabold text-center text-blue-700 mb-10">
          💼 Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">☕ Premium Coffee</h3>
            <p>We serve freshly brewed coffee from selected beans with rich aroma and perfect taste.</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">🍰 Desserts & Bakery</h3>
            <p>Enjoy homemade cakes, cookies, and pastries baked daily for your satisfaction.</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-2">🪴 Relaxing Atmosphere</h3>
            <p>Enjoy a cozy and quiet environment suitable for work, meeting, or leisure time.</p>
          </div>
        </div>
      </section>

      {/* 🔹 Contact Section */}
      <section id="contact" className="w-full max-w-6xl px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-blue-700 mb-10">
          📞 Contact Us
        </h2>
        <p className="text-lg text-gray-700 mb-4">
          Have questions or want to make a reservation?
        </p>
        <p className="text-lg text-gray-700">
          📍 123 Café Street, Vientiane, Laos<br />
          📞 +856 20 9999 9999<br />
          ✉️ hello@ourcafe.la
        </p>
      </section>




    </main>
  );
}
