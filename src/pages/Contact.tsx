import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        <div>
          <h1 className="text-6xl font-serif font-bold mb-8 dark:text-white">Get in <span className="text-[#5A5A40] dark:text-[#A8A880]">Touch</span></h1>
          <p className="text-2xl text-gray-600 dark:text-gray-400 mb-16 leading-relaxed">
            Have questions or want to partner with us? We'd love to hear from you.
          </p>

          <div className="space-y-10">
            <div className="flex items-center gap-8 group">
              <div className="w-16 h-16 rounded-[1.5rem] glass text-[#5A5A40] dark:text-[#A8A880] flex items-center justify-center group-hover:scale-110 transition-all">
                <Mail size={32} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Email us at</p>
                <p className="text-xl font-bold dark:text-white">hello@godlywomen.com</p>
              </div>
            </div>
            <div className="flex items-center gap-8 group">
              <div className="w-16 h-16 rounded-[1.5rem] glass text-[#5A5A40] dark:text-[#A8A880] flex items-center justify-center group-hover:scale-110 transition-all">
                <Phone size={32} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Call us</p>
                <p className="text-xl font-bold dark:text-white">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-8 group">
              <div className="w-16 h-16 rounded-[1.5rem] glass text-[#5A5A40] dark:text-[#A8A880] flex items-center justify-center group-hover:scale-110 transition-all">
                <MapPin size={32} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Visit us</p>
                <p className="text-xl font-bold dark:text-white">123 Faith Lane, Grace City, GC 12345</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-12 shadow-2xl border-none">
          <form className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  className="w-full px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
                  placeholder="Sarah"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  className="w-full px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
                  placeholder="sarah@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">Subject</label>
              <input
                type="text"
                className="w-full px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
                placeholder="How can we help?"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">Message</label>
              <textarea
                rows={6}
                className="w-full px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
                placeholder="Your message..."
              />
            </div>
            <button type="submit" className="w-full btn-primary py-5 flex items-center justify-center gap-3 text-xl font-bold active:scale-95 transition-all">
              <Send size={24} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
