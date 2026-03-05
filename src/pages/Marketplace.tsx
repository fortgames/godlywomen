import React, { useEffect, useState } from "react";
import { useAuthStore } from "../store";
import { motion, AnimatePresence } from "motion/react";
import { Plus, X, ShoppingBag, Trash2, Tag, User, Search } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-hot-toast";

export default function Marketplace() {
  const { user, profile } = useAuthStore();
  const [items, setItems] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/marketplace");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return toast.error("Please sign in to post.");

    try {
      const res = await fetch("/api/marketplace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          title,
          description,
          price: parseFloat(price),
          user_id: user.uid,
          user_name: profile?.display_name || user.displayName || "Anonymous",
          image_url: `https://picsum.photos/seed/${Math.random()}/800/600`,
        }),
      });

      if (res.ok) {
        toast.success("Item listed successfully!");
        setTitle("");
        setDescription("");
        setPrice("");
        setIsAdding(false);
        fetchItems();
      }
    } catch (err) {
      toast.error("Failed to list item.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) return;
    try {
      const res = await fetch(`/api/marketplace/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Listing deleted.");
        fetchItems();
      }
    } catch (err) {
      toast.error("Failed to delete listing.");
    }
  };

  const filteredItems = items.filter((item: any) =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.description.toLowerCase().includes(search.toLowerCase())
  );

  const canDelete = (authorId: string) => {
    if (!user) return false;
    if (user.uid === authorId) return true;
    return profile?.role === "admin" || profile?.role === "moderator";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-serif font-bold mb-4 dark:text-white">Sisterhood Marketplace</h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">Support your sisters by browsing and purchasing unique items.</p>
        </div>
        {user && (
          <button
            onClick={() => setIsAdding(true)}
            className="btn-primary flex items-center gap-2 whitespace-nowrap self-start md:self-center"
          >
            <Plus size={20} /> List Item
          </button>
        )}
      </div>

      <div className="mb-12">
        <div className="relative max-w-2xl">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search items..."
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
            className="card p-8 mb-12 bg-amber-50/30 dark:bg-amber-900/10 border-amber-100 dark:border-amber-900/30"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-amber-800 dark:text-amber-400">New Listing</h2>
              <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Item Name</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:text-white"
                    placeholder="Handmade Rosary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:text-white"
                    placeholder="19.99"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:text-white"
                  placeholder="Tell us about your item..."
                  required
                />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="bg-amber-600 text-white rounded-full px-10 py-3 hover:bg-amber-700 transition-colors">
                  Post Listing
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="text-center py-12">Loading marketplace...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item: any) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card flex flex-col group"
            >
              <div className="aspect-square bg-gradient-to-br from-[#5A5A40] to-[#A8A880] dark:from-[#2a2a24] dark:to-[#1a1a1e] relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShoppingBag size={48} className="text-white/20" />
                </div>
                <div className="absolute top-4 right-4 glass px-4 py-2 rounded-2xl text-base font-bold text-[#5A5A40] dark:text-[#A8A880] shadow-lg">
                  ${item.price.toFixed(2)}
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 mb-4">
                  <span className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
                    <User size={12} /> {item.user_name}
                  </span>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 line-clamp-1 dark:text-white group-hover:text-[#5A5A40] dark:group-hover:text-[#A8A880] transition-colors">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-base line-clamp-2 mb-6 flex-grow leading-relaxed">
                  {item.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-black/5 dark:border-white/5">
                  <button className="btn-secondary !px-6 !py-2 !text-xs !rounded-xl">
                    Contact Seller
                  </button>
                  {canDelete(item.user_id) && (
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-400 hover:text-red-600 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          {filteredItems.length === 0 && (
            <div className="col-span-full py-24 text-center text-gray-400 italic">
              {search ? "No items match your search." : "The marketplace is currently empty."}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
