import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Heart, BookOpen, ShoppingBag, Users, ArrowRight } from "lucide-react";

export default function Home() {
  const features = [
    {
      title: "Faith-Based Articles",
      description: "Read and share wisdom from women across the globe.",
      icon: BookOpen,
      to: "/articles",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Prayer Requests",
      description: "A safe space to ask for prayers and lift others up.",
      icon: Heart,
      to: "/prayers",
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Marketplace",
      description: "Support sister-owned businesses and find unique items.",
      icon: ShoppingBag,
      to: "/marketplace",
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Community Chat",
      description: "Connect directly with other members of the community.",
      icon: Users,
      to: "/messages",
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5A5A40] via-[#4a4a35] to-[#1a1a1e] dark:from-[#1a1a1e] dark:via-[#2a2a24] dark:to-[#0a0a0a]"></div>
        
        {/* Abstract shapes for depth */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#A8A880]/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#5A5A40]/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 text-sm font-medium tracking-wider uppercase"
          >
            Welcome to the Sisterhood
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif italic font-bold mb-8 leading-tight"
          >
            Uplifting Every <br />
            <span className="text-[#A8A880]">Woman in Faith</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            A digital sanctuary of sisterhood, prayer, and shared wisdom for the modern godly woman.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/auth" className="btn-primary bg-white text-[#5A5A40] hover:bg-white/90 px-12 py-5 text-lg font-bold rounded-2xl shadow-2xl">
              Join the Sisterhood
            </Link>
            <Link to="/about" className="glass px-10 py-5 rounded-2xl text-white hover:bg-white/20 transition-all font-medium flex items-center gap-2">
              Learn our story <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif font-bold mb-6 dark:text-white">Explore Our Community</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Everything you need to grow in faith and connect with sisters who share your values.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="card p-10 group hover:translate-y-[-8px]"
            >
              <div className={`w-16 h-16 rounded-2xl ${feature.color} dark:bg-zinc-800/50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg`}>
                <feature.icon size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 dark:text-white">{feature.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8 text-base leading-relaxed">
                {feature.description}
              </p>
              <Link to={feature.to} className="text-[#5A5A40] dark:text-[#A8A880] font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                Explore <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-[4rem] p-16 md:p-32 text-center border border-white/20 dark:border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#5A5A40]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#A8A880]/5 rounded-full blur-3xl"></div>
          
          <h2 className="text-5xl font-serif font-bold mb-8 dark:text-white">Stay Inspired</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 text-xl leading-relaxed">
            Join our newsletter to receive weekly devotionals, community updates, and exclusive resources.
          </p>
          <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-6">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-8 py-5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg"
              required
            />
            <button type="submit" className="btn-primary px-12 py-5 text-lg font-bold">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
