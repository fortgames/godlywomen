import { motion } from "motion/react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 space-y-16">
      <section className="text-center">
        <h1 className="text-5xl font-serif font-bold mb-6 italic dark:text-white">Our Story</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
          Godly Women Platform was born out of a desire to create a digital sanctuary for women of faith. 
          In a world that often feels disconnected, we believe in the power of sisterhood, prayer, and shared wisdom.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="aspect-[3/4] bg-gradient-to-br from-[#5A5A40] to-[#A8A880] dark:from-[#2a2a24] dark:to-[#1a1a1e] rounded-[4rem] shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-white/10 blur-3xl animate-pulse"></div>
          </div>
        </div>
        <div className="space-y-10">
          <div className="glass p-10 rounded-[3rem]">
            <h2 className="text-3xl font-serif font-bold dark:text-white mb-6">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              To empower every woman to grow in her faith journey by providing tools for connection, 
              content for inspiration, and a marketplace that supports sister-owned businesses.
            </p>
          </div>
          
          <div className="glass p-10 rounded-[3rem]">
            <h2 className="text-3xl font-serif font-bold dark:text-white mb-6">Our Values</h2>
            <ul className="space-y-6 text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#5A5A40] dark:text-[#A8A880] flex items-center justify-center flex-shrink-0 font-bold">1</span>
                <span className="text-lg">Faith-First: Everything we do is rooted in our love for God.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#5A5A40] dark:text-[#A8A880] flex items-center justify-center flex-shrink-0 font-bold">2</span>
                <span className="text-lg">Sisterhood: We believe we are stronger together.</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#5A5A40] dark:text-[#A8A880] flex items-center justify-center flex-shrink-0 font-bold">3</span>
                <span className="text-lg">Integrity: We strive for honesty and grace in all interactions.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
