import React, { useEffect, useState, useRef } from "react";
import { useAuthStore } from "../store";
import { motion, AnimatePresence } from "motion/react";
import { Send, User, MessageSquare, Search, ArrowLeft } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-hot-toast";

export default function Messages() {
  const { user, profile } = useAuthStore();
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/auth/users");
      const data = await res.json();
      setUsers(data.filter((u: any) => u.uid !== user?.uid));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMessages = async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/messages/${user.uid}`);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedUser]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !newMessage.trim() || !user) return;

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          sender_id: user.uid,
          sender_name: profile?.display_name || user.displayName || "Sister",
          receiver_id: selectedUser.uid,
          content: newMessage,
        }),
      });

      if (res.ok) {
        setNewMessage("");
        fetchMessages();
      }
    } catch (err) {
      toast.error("Failed to send message.");
    }
  };

  const filteredUsers = users.filter((u: any) =>
    u.display_name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const currentChatMessages = messages.filter(
    (m: any) =>
      (m.sender_id === user?.uid && m.receiver_id === selectedUser?.uid) ||
      (m.sender_id === selectedUser?.uid && m.receiver_id === user?.uid)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 h-[85vh]">
      <div className="card h-full flex overflow-hidden border-none shadow-2xl">
        {/* Sidebar */}
        <div className={`w-full md:w-96 border-r border-black/5 dark:border-white/5 flex flex-col ${selectedUser ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-8 border-b border-black/5 dark:border-white/5">
            <h2 className="text-3xl font-serif font-bold mb-6 dark:text-white">Sisters</h2>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Search sisters..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-base transition-all"
              />
            </div>
          </div>
          <div className="flex-grow overflow-y-auto p-4 space-y-2">
            {filteredUsers.map((u: any) => (
              <button
                key={u.uid}
                onClick={() => setSelectedUser(u)}
                className={`w-full p-5 flex items-center gap-5 rounded-2xl transition-all ${
                  selectedUser?.uid === u.uid 
                    ? "bg-[#5A5A40] text-white shadow-lg shadow-[#5A5A40]/20" 
                    : "hover:bg-black/5 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300"
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl shadow-md ${
                  selectedUser?.uid === u.uid ? "bg-white/20" : "bg-black/5 dark:bg-white/5 text-[#5A5A40] dark:text-[#A8A880]"
                }`}>
                  {u.display_name?.[0] || "S"}
                </div>
                <div className="text-left overflow-hidden">
                  <p className="font-bold text-lg truncate">{u.display_name || "Sister"}</p>
                  <p className={`text-xs truncate ${selectedUser?.uid === u.uid ? "text-white/70" : "text-gray-400 dark:text-gray-500"}`}>{u.email}</p>
                </div>
              </button>
            ))}
            {filteredUsers.length === 0 && (
              <div className="p-12 text-center text-gray-400 dark:text-gray-500 italic text-sm">
                No sisters found.
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-grow flex flex-col bg-white/10 dark:bg-black/10 ${!selectedUser ? 'hidden md:flex' : 'flex'}`}>
          {selectedUser ? (
            <>
              <div className="p-8 glass border-b border-black/5 dark:border-white/5 flex items-center gap-6">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="md:hidden p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <ArrowLeft size={24} />
                </button>
                <div className="w-14 h-14 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center text-[#5A5A40] dark:text-[#A8A880] font-bold text-xl shadow-md">
                  {selectedUser.display_name?.[0] || "S"}
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold dark:text-white leading-tight">{selectedUser.display_name || "Sister"}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <p className="text-xs text-emerald-500 font-bold uppercase tracking-wider">Online</p>
                  </div>
                </div>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-6">
                {currentChatMessages.map((m: any) => (
                  <div
                    key={m.id}
                    className={`flex ${m.sender_id === user?.uid ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[75%] p-6 rounded-[2rem] text-base shadow-xl transition-all ${
                        m.sender_id === user?.uid
                          ? "bg-gradient-to-br from-[#5A5A40] to-[#4a4a35] text-white rounded-tr-none"
                          : "glass text-gray-700 dark:text-gray-200 rounded-tl-none"
                      }`}
                    >
                      <p className="leading-relaxed">{m.content}</p>
                      <p className={`text-[10px] mt-3 font-medium opacity-60 ${m.sender_id === user?.uid ? "text-right" : "text-left"}`}>
                        {formatDistanceToNow(new Date(m.created_at))} ago
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="p-8 glass border-t border-black/5 dark:border-white/5">
                <div className="flex gap-6">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-grow px-8 py-5 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 dark:text-white text-lg transition-all"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="w-16 h-16 rounded-3xl btn-primary flex items-center justify-center disabled:opacity-50 transition-all active:scale-90"
                  >
                    <Send size={28} />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 p-12 text-center">
              <div className="w-32 h-32 rounded-[2.5rem] glass flex items-center justify-center mb-10 shadow-2xl">
                <MessageSquare size={64} className="text-[#5A5A40] dark:text-[#A8A880]" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-gray-600 dark:text-gray-400 mb-4">Your Conversations</h3>
              <p className="max-w-sm text-lg leading-relaxed">Select a sister from the sidebar to start a conversation and build sisterhood in our sanctuary.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
