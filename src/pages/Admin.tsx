import React, { useEffect, useState } from "react";
import { useAuthStore } from "../store";
import { motion } from "motion/react";
import { Shield, User, Mail, Check, X } from "lucide-react";
import { toast } from "react-hot-toast";

export default function Admin() {
  const { profile } = useAuthStore();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/auth/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateRole = async (uid: string, newRole: string) => {
    try {
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid, role: newRole }),
      });
      if (res.ok) {
        toast.success(`Role updated to ${newRole}`);
        fetchUsers();
      }
    } catch (err) {
      toast.error("Failed to update role");
    }
  };

  if (profile?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Shield size={48} className="mx-auto text-red-500 mb-4" />
          <h1 className="text-2xl font-serif font-bold dark:text-white">Access Denied</h1>
          <p className="text-gray-500 dark:text-gray-400">Only administrators can access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-serif font-bold mb-2 dark:text-white">Admin Panel</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage user roles and platform permissions.</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-zinc-800/50 border-b border-gray-100 dark:border-zinc-800">
              <th className="p-6 text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">User</th>
              <th className="p-6 text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Email</th>
              <th className="p-6 text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Current Role</th>
              <th className="p-6 text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-zinc-800">
            {users.map((u) => (
              <tr key={u.uid} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/50 transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#5A5A40]/10 dark:bg-[#A8A880]/10 flex items-center justify-center text-[#5A5A40] dark:text-[#A8A880] font-bold">
                      {u.display_name?.[0] || "S"}
                    </div>
                    <span className="font-medium dark:text-white">{u.display_name || "Sister"}</span>
                  </div>
                </td>
                <td className="p-6 text-sm text-gray-500 dark:text-gray-400">{u.email}</td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    u.role === 'admin' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                    u.role === 'moderator' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                    'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400'
                  }`}>
                    {u.role || 'member'}
                  </span>
                </td>
                <td className="p-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => updateRole(u.uid, 'member')}
                      className="text-xs font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 px-2 py-1"
                      title="Set as Member"
                    >
                      Member
                    </button>
                    <button
                      onClick={() => updateRole(u.uid, 'moderator')}
                      className="text-xs font-bold text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 px-2 py-1"
                      title="Set as Moderator"
                    >
                      Mod
                    </button>
                    <button
                      onClick={() => updateRole(u.uid, 'admin')}
                      className="text-xs font-bold text-red-400 hover:text-red-600 dark:hover:text-red-300 px-2 py-1"
                      title="Set as Admin"
                    >
                      Admin
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
