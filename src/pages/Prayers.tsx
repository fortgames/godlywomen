import React, { useEffect, useState } from "react";
import { useAuthStore } from "../store";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X, Heart, Trash2, User, Clock, Search, MessageCircle, Send } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-hot-toast";

export default function Prayers() {
  const { user, profile } = useAuthStore();
  const [prayers, setPrayers] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedPrayer, setSelectedPrayer] = useState<any>(null);
  const [replies, setReplies] = useState<any[]>([]);
  const [newReply, setNewReply] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchPrayers = async () => {
    try {
      const res = await fetch("/api/prayers");
      const data = await res.json();
      setPrayers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReplies = async (prayerId: string) => {
    try {
      const res = await fetch(`/api/prayers/${prayerId}/replies`);
      const data = await res.json();
      setReplies(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPrayers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return toast.error("Please sign in to post.");

    try {
      const res = await fetch("/api/prayers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          title,
          content,
          user_id: user.uid,
          user_name: profile?.display_name || user.displayName || "Anonymous",
        }),
      });

      if (res.ok) {
        toast.success("Prayer request posted!");
        setTitle("");
        setContent("");
        setIsAdding(false);
        fetchPrayers();
      }
    } catch (err) {
      toast.error("Failed to post prayer request.");
    }
  };

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedPrayer || !newReply.trim()) return;

    try {
      const res = await fetch("/api/prayers/replies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          prayer_id: selectedPrayer.id,
          user_id: user.uid,
          user_name: profile?.display_name || user.displayName || "Sister",
          content: newReply,
        }),
      });

      if (res.ok) {
        setNewReply("");
        fetchReplies(selectedPrayer.id);
        toast.success("Reply posted!");
      }
    } catch (err) {
      toast.error("Failed to post reply.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this prayer request?")) return;
    try {
      const res = await fetch(`/api/prayers/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Prayer request deleted.");
        fetchPrayers();
      }
    } catch (err) {
      toast.error("Failed to delete prayer request.");
    }
  };

  const filteredPrayers = prayers.filter((prayer: any) =>
    prayer.title.toLowerCase().includes(search.toLowerCase()) ||
    prayer.content.toLowerCase().includes(search.toLowerCase())
  );

  const canDelete = (authorId: string) => {
    if (!user) return false;
    if (user.uid === authorId) return true;
    return profile?.role === "admin" || profile?.role === "moderator";
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-serif font-bold mb-4 dark:text-white">Prayer Wall</h1>
          <p className="text-gray-500 dark:text-gray-400 italic text-lg leading-relaxed">"Carry each other’s burdens, and in this way you will fulfill the law of Christ." — Galatians 6:2</p>
        </div>
        {user && (
          <button
            onClick={() => setIsAdding(true)}
            className="btn-primary flex items-center gap-2 whitespace-nowrap self-start md:self-center"
          >
            <Plus size={20} /> Request Prayer
          </button>
        )}
      </div>

      <div className="mb-12">
        <div className="relative max-w-2xl">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search prayers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-14 pr-8 py-5 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
          />
        </div>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="card p-8 mb-12 bg-red-50/30 dark:bg-red-900/10 border-red-100 dark:border-red-900/30"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-red-800 dark:text-red-400">New Prayer Request</h2>
              <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white"
                  placeholder="Prayer for healing"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Request</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:text-white"
                  placeholder="Please pray for..."
                  required
                />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="bg-red-600 text-white rounded-full px-10 py-3 hover:bg-red-700 transition-colors">
                  Post to Wall
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="text-center py-12">Loading prayers...</div>
      ) : (
        <div className="space-y-6">
          {filteredPrayers.map((prayer: any) => (
            <motion.div
              key={prayer.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card p-10 group relative"
            >
              <div className="flex items-start gap-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/10 to-red-600/20 dark:from-red-900/20 dark:to-red-800/30 flex items-center justify-center text-red-500 flex-shrink-0 shadow-lg">
                  <Heart size={32} />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
                      <User size={14} /> {prayer.user_name}
                    </span>
                    <span className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
                      <Clock size={14} /> {formatDistanceToNow(new Date(prayer.created_at))} ago
                    </span>
                  </div>
                  <h2 className="text-2xl font-serif font-bold mb-4 dark:text-white group-hover:text-red-500 transition-colors">{prayer.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed italic text-lg">"{prayer.content}"</p>
                  
                  <div className="mt-8 flex items-center gap-6">
                    <button className="btn-secondary !px-6 !py-2 !text-xs !rounded-xl !text-red-500 flex items-center gap-2">
                      <Heart size={16} /> I'm praying
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedPrayer(prayer);
                        fetchReplies(prayer.id);
                      }}
                      className="btn-secondary !px-6 !py-2 !text-xs !rounded-xl flex items-center gap-2"
                    >
                      <MessageCircle size={16} /> Replies
                    </button>
                  </div>

                  {/* Replies Section */}
                  <AnimatePresence>
                    {selectedPrayer?.id === prayer.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-10 pt-10 border-t border-black/5 dark:border-white/5 space-y-6 overflow-hidden"
                      >
                        {replies.map((reply) => (
                          <div key={reply.id} className="bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 p-6 rounded-3xl text-base">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-bold text-[#5A5A40] dark:text-[#A8A880]">{reply.user_name}</span>
                              <span className="text-xs text-gray-400 dark:text-gray-500">{formatDistanceToNow(new Date(reply.created_at))} ago</span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{reply.content}</p>
                          </div>
                        ))}
                        {user && (
                          <form onSubmit={handleReply} className="flex gap-4 pt-4">
                            <input
                              type="text"
                              value={newReply}
                              onChange={(e) => setNewReply(e.target.value)}
                              placeholder="Write a word of encouragement..."
                              className="flex-grow px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-base"
                            />
                            <button type="submit" className="p-4 btn-primary !rounded-2xl">
                              <Send size={20} />
                            </button>
                          </form>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {canDelete(prayer.user_id) && (
                  <button
                    onClick={() => handleDelete(prayer.id)}
                    className="absolute top-8 right-8 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
          {filteredPrayers.length === 0 && (
            <div className="py-24 text-center text-gray-400 italic">
              {search ? "No prayers match your search." : "The prayer wall is currently empty."}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
