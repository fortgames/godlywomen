import React, { useEffect, useState } from "react";
import { useAuthStore } from "../store";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X, BookOpen, Clock, User, Trash2, Search } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-hot-toast";

export default function Articles() {
  const { user, profile } = useAuthStore();
  const [articles, setArticles] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchArticles = async () => {
    try {
      const res = await fetch("/api/articles");
      const data = await res.json();
      setArticles(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return toast.error("Please sign in to post.");

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          title,
          content,
          author_id: user.uid,
          author_name: profile?.display_name || user.displayName || "Anonymous",
        }),
      });

      if (res.ok) {
        toast.success("Article published!");
        setTitle("");
        setContent("");
        setIsAdding(false);
        fetchArticles();
      }
    } catch (err) {
      toast.error("Failed to publish article.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this article?")) return;
    try {
      const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Article deleted.");
        fetchArticles();
      }
    } catch (err) {
      toast.error("Failed to delete article.");
    }
  };

  const filteredArticles = articles.filter((article: any) =>
    article.title.toLowerCase().includes(search.toLowerCase()) ||
    article.content.toLowerCase().includes(search.toLowerCase())
  );

  const canDelete = (authorId: string) => {
    if (!user) return false;
    if (user.uid === authorId) return true;
    return profile?.role === "admin" || profile?.role === "moderator";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-4xl font-serif font-bold mb-2 dark:text-white">Faith & Wisdom</h1>
          <p className="text-gray-500 dark:text-gray-400">Discover articles and stories shared by our community.</p>
        </div>
        {user && (
          <button
            onClick={() => setIsAdding(true)}
            className="btn-primary flex items-center gap-2 whitespace-nowrap self-start md:self-center"
          >
            <Plus size={20} /> Write Article
          </button>
        )}
      </div>

      <div className="mb-12">
        <div className="relative max-w-2xl">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search articles by title or content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-14 pr-8 py-5 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
          />
        </div>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="card p-8 mb-12 bg-[#5A5A40]/5 dark:bg-[#5A5A40]/10 border-[#5A5A40]/20 dark:border-[#5A5A40]/30"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold dark:text-white">New Article</h2>
              <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white"
                  placeholder="The Power of Grace"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white"
                  placeholder="Share your thoughts..."
                  required
                />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="btn-primary px-10">
                  Publish Article
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="text-center py-12">Loading articles...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article: any) => (
            <motion.article
              key={article.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card flex flex-col group"
            >
              <div className="h-40 bg-gradient-to-br from-[#5A5A40] to-[#A8A880] dark:from-[#2a2a24] dark:to-[#1a1a1e] relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen size={48} className="text-white/20" />
                </div>
              </div>
              <div className="p-10 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500 mb-6">
                  <span className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
                    <Clock size={14} /> {formatDistanceToNow(new Date(article.created_at))} ago
                  </span>
                  <span className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
                    <User size={14} /> {article.author_name}
                  </span>
                </div>
                <h2 className="text-2xl font-serif font-bold mb-4 line-clamp-2 dark:text-white group-hover:text-[#5A5A40] dark:group-hover:text-[#A8A880] transition-colors">{article.title}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-base line-clamp-3 mb-8 flex-grow leading-relaxed">
                  {article.content}
                </p>
                <div className="flex items-center justify-between mt-auto pt-8 border-t border-black/5 dark:border-white/5">
                  <button className="btn-secondary !px-6 !py-2 !text-xs !rounded-xl">
                    Read More
                  </button>
                  {canDelete(article.author_id) && (
                    <button
                      onClick={() => handleDelete(article.id)}
                      className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-400 hover:text-red-600 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
          {filteredArticles.length === 0 && (
            <div className="col-span-full py-24 text-center text-gray-400 italic">
              {search ? "No articles match your search." : "No articles have been shared yet. Be the first!"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
