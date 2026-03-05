import React, { useState, useEffect } from "react";
import { useAuthStore } from "../store";
import { motion } from "motion/react";
import { User, Mail, FileText, Save, Camera } from "lucide-react";
import { toast } from "react-hot-toast";

export default function Profile() {
  const { user, profile, setProfile } = useAuthStore();
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name || "");
      setBio(profile.bio || "");
    } else if (user) {
      setDisplayName(user.displayName || "");
    }
  }, [profile, user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    try {
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: user.uid,
          display_name: displayName,
          email: user.email,
          bio: bio,
        }),
      });

      if (res.ok) {
        toast.success("Profile updated successfully!");
        // Refresh local profile state
        const updatedProfile = { ...profile, display_name: displayName, bio: bio };
        setProfile(updatedProfile);
      }
    } catch (err) {
      toast.error("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card overflow-hidden border-none shadow-2xl"
      >
        <div className="h-48 bg-gradient-to-br from-[#5A5A40] to-[#4a4a35] dark:from-[#2a2a24] dark:to-[#1a1a1e] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-16 left-12">
            <div className="w-32 h-32 rounded-3xl bg-white dark:bg-zinc-900 p-1 shadow-2xl">
              <div className="w-full h-full rounded-[1.25rem] bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center text-[#5A5A40] dark:text-[#A8A880]">
                <User size={64} />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-24 p-12">
          <div className="mb-12">
            <h1 className="text-4xl font-serif font-bold mb-3 dark:text-white">Account Profile</h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg">Manage your public information and account settings.</p>
          </div>

          <form onSubmit={handleUpdate} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2 uppercase tracking-wider">
                  <User size={16} /> Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
                  placeholder="Sister Sarah"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2 uppercase tracking-wider">
                  <Mail size={16} /> Email Address
                </label>
                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50/50 dark:bg-zinc-800/20 border border-black/5 dark:border-white/10 text-gray-400 dark:text-gray-500 cursor-not-allowed text-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2 uppercase tracking-wider">
                <FileText size={16} /> Bio / About You
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="w-full px-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
                placeholder="Tell the community a bit about yourself and your faith journey..."
              />
            </div>

            <div className="pt-10 border-t border-black/5 dark:border-white/5 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-3 px-12 py-5 text-lg"
              >
                <Save size={24} />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card p-8 bg-white dark:bg-zinc-900">
          <h3 className="text-xl font-serif font-bold mb-4 dark:text-white">Privacy Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Show email to other sisters</span>
              <div className="w-12 h-6 bg-gray-200 dark:bg-zinc-800 rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white dark:bg-zinc-600 rounded-full shadow-sm"></div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Allow direct messages</span>
              <div className="w-12 h-6 bg-[#5A5A40] dark:bg-[#A8A880] rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white dark:bg-zinc-100 rounded-full shadow-sm"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="card p-8 bg-red-50/30 dark:bg-red-900/10 border-red-100 dark:border-red-900/30">
          <h3 className="text-xl font-serif font-bold text-red-800 dark:text-red-400 mb-4">Danger Zone</h3>
          <p className="text-sm text-red-600/70 dark:text-red-400/70 mb-6">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <button className="text-red-600 dark:text-red-400 text-sm font-bold hover:underline">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
