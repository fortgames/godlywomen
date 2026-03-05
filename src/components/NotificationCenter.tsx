import React, { useEffect, useState } from "react";
import { useAuthStore } from "../store";
import { motion, AnimatePresence } from "motion/react";
import { Bell, X, Check, MessageSquare, Heart, ShoppingBag, Info } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";

interface Notification {
  id: string;
  type: string;
  content: string;
  link: string;
  is_read: number;
  created_at: string;
}

export default function NotificationCenter() {
  const { user } = useAuthStore();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const fetchNotifications = async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/notifications/${user.uid}`);
      const data = await res.json();
      setNotifications(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [user]);

  const markAsRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: "PUT" });
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const markAllAsRead = async () => {
    if (!user) return;
    try {
      await fetch(`/api/notifications/read-all/${user.uid}`, { method: "PUT" });
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "message_new":
        return <MessageSquare size={16} className="text-blue-500" />;
      case "prayer_reply":
        return <Heart size={16} className="text-red-500" />;
      case "marketplace_new":
        return <ShoppingBag size={16} className="text-amber-500" />;
      default:
        return <Info size={16} className="text-gray-500" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-[#5A5A40] transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-80 bg-white rounded-3xl shadow-xl border border-black/5 z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <h3 className="font-serif font-bold">Notifications</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={markAllAsRead}
                    className="text-[10px] font-bold text-[#5A5A40] hover:underline uppercase tracking-wider"
                  >
                    Mark all read
                  </button>
                  <button onClick={() => setIsOpen(false)} className="text-gray-400">
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-4 border-b border-gray-50 flex gap-3 transition-colors ${
                        !n.is_read ? "bg-[#5A5A40]/5" : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="mt-1 flex-shrink-0">{getIcon(n.type)}</div>
                      <div className="flex-grow">
                        <Link
                          to={n.link || "#"}
                          onClick={() => {
                            setIsOpen(false);
                            markAsRead(n.id);
                          }}
                          className="text-sm text-gray-700 block mb-1 hover:underline"
                        >
                          {n.content}
                        </Link>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-gray-400">
                            {formatDistanceToNow(new Date(n.created_at))} ago
                          </span>
                          {!n.is_read && (
                            <button
                              onClick={() => markAsRead(n.id)}
                              className="text-[#5A5A40] hover:text-[#4a4a35]"
                              title="Mark as read"
                            >
                              <Check size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-12 text-center text-gray-400 italic text-sm">
                    No notifications yet.
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
