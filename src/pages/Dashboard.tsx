import { useEffect, useState } from "react";
import { useAuthStore } from "../store";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { BookOpen, Heart, ShoppingBag, MessageSquare, Plus, ArrowRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function Dashboard() {
  const { user, profile } = useAuthStore();
  const [stats, setStats] = useState({
    articles: [],
    prayers: [],
    listings: [],
    messages: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        const [articles, prayers, listings, messages] = await Promise.all([
          fetch(`/api/articles/mine/${user.uid}`).then((r) => r.json()),
          fetch(`/api/prayers/mine/${user.uid}`).then((r) => r.json()),
          fetch(`/api/marketplace/mine/${user.uid}`).then((r) => r.json()),
          fetch(`/api/messages/${user.uid}`).then((r) => r.json()),
        ]);
        setStats({ articles, prayers, listings, messages });
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  const sections = [
    {
      title: "My Articles",
      icon: BookOpen,
      items: stats.articles,
      to: "/articles",
      color: "text-blue-600",
    },
    {
      title: "My Prayers",
      icon: Heart,
      items: stats.prayers,
      to: "/prayers",
      color: "text-red-600",
    },
    {
      title: "My Listings",
      icon: ShoppingBag,
      items: stats.listings,
      to: "/marketplace",
      color: "text-amber-600",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-5xl font-serif font-bold mb-4 dark:text-white">
            Welcome, <span className="text-[#5A5A40] dark:text-[#A8A880]">{profile?.display_name || user?.displayName || "Sister"}</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 italic text-xl">
            "The Lord bless you and keep you..." — Numbers 6:24
          </p>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/profile" className="btn-secondary !px-6 !py-3">
            Edit Profile
          </Link>
          <Link to="/messages" className="btn-primary flex items-center gap-2 !px-8 !py-3">
            <MessageSquare size={20} />
            Messages ({stats.messages.filter(m => m.receiver_id === user?.uid).length})
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {sections.map((section) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-8 flex flex-col h-full"
          >
            <div className="flex items-center justify-between mb-8">
              <div className={`flex items-center gap-4 ${section.color}`}>
                <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10">
                  <section.icon size={28} />
                </div>
                <h2 className="text-2xl font-serif font-bold dark:text-white">{section.title}</h2>
              </div>
              <span className="text-3xl font-bold text-gray-300 dark:text-zinc-700">{section.items.length}</span>
            </div>

            <div className="flex-grow space-y-6 mb-10">
              {section.items.length > 0 ? (
                section.items.slice(0, 3).map((item: any) => (
                  <div key={item.id} className="text-base border-b border-black/5 dark:border-white/5 pb-4 last:border-0">
                    <p className="font-bold line-clamp-1 dark:text-zinc-200 group-hover:text-[#5A5A40] dark:group-hover:text-[#A8A880] transition-colors">{item.title}</p>
                    <p className="text-gray-400 dark:text-zinc-500 text-sm mt-1">
                      {formatDistanceToNow(new Date(item.created_at))} ago
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 dark:text-zinc-500 text-base italic">No items yet.</p>
              )}
            </div>

            <div className="flex items-center justify-between mt-auto">
              <Link to={section.to} className="text-sm font-bold text-[#5A5A40] dark:text-[#A8A880] flex items-center gap-2 hover:gap-3 transition-all">
                View All <ArrowRight size={16} />
              </Link>
              <Link
                to={`${section.to}`}
                className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#5A5A40] dark:text-[#A8A880] flex items-center justify-center hover:bg-[#5A5A40] dark:hover:bg-[#A8A880] hover:text-white dark:hover:text-zinc-950 transition-all"
              >
                <Plus size={20} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="card p-12 bg-gradient-to-br from-[#5A5A40] to-[#4a4a35] dark:from-[#2a2a24] dark:to-[#1a1a1e] border-none text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif font-bold mb-6 italic">Share Your Wisdom</h2>
            <p className="text-white/80 dark:text-zinc-400 text-lg leading-relaxed">
              Your journey can inspire others. Write an article, post a prayer request, or list an item in the marketplace to connect with your sisters.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/articles" className="bg-white text-[#5A5A40] rounded-2xl px-10 py-4 font-bold shadow-xl hover:scale-105 transition-all">
              Write Article
            </Link>
            <Link to="/prayers" className="glass text-white px-10 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all">
              Post Prayer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
