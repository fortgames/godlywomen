import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { Heart, BookOpen, ShoppingBag, MessageSquare, User, LogOut, Menu, X, Shield, LayoutDashboard, UserCircle, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import NotificationCenter from "./NotificationCenter";
import { useThemeStore } from "../store";

export default function Layout() {
  const { user, profile } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const navLinks = [
    { to: "/articles", label: "Articles", icon: BookOpen },
    { to: "/prayers", label: "Prayers", icon: Heart },
    { to: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  ];

  const authLinks = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/messages", label: "Messages", icon: MessageSquare },
    { to: "/profile", label: "Profile", icon: UserCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <header className="glass sticky top-0 z-50 border-b border-white/20 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5A5A40] to-[#A8A880] flex items-center justify-center text-white font-serif italic text-xl shadow-lg group-hover:rotate-12 transition-transform">G</div>
              <span className="text-2xl font-serif italic font-bold text-[#5A5A40] dark:text-[#A8A880]">Godly Women</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-[#5A5A40] dark:hover:text-[#A8A880] transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#5A5A40] dark:bg-[#A8A880] transition-all group-hover:w-full"></span>
                </Link>
              ))}
              
              <div className="flex items-center space-x-4 pl-4 border-l border-black/5 dark:border-white/5">
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-[#5A5A40] dark:hover:text-[#A8A880] transition-all"
                  title="Toggle Theme"
                >
                  {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </button>

                {user ? (
                  <>
                    <NotificationCenter />
                    {authLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-[#5A5A40] dark:hover:text-[#A8A880] transition-all"
                        title={link.label}
                      >
                        <link.icon size={18} />
                      </Link>
                    ))}
                    {profile?.role === "admin" && (
                      <Link
                        to="/admin"
                        className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-emerald-600 transition-all"
                        title="Admin Panel"
                      >
                        <Shield size={18} />
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-all"
                      title="Logout"
                    >
                      <LogOut size={18} />
                    </button>
                  </>
                ) : (
                  <Link to="/auth" className="btn-primary text-sm">
                    Join Community
                  </Link>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-600 dark:text-gray-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/20 dark:border-white/10 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium text-gray-500">Theme</span>
                  <button
                    onClick={toggleTheme}
                    className="p-2.5 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-xl text-gray-600 dark:text-gray-400"
                  >
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                  </button>
                </div>
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-lg font-medium text-gray-600 dark:text-gray-300"
                  >
                    {link.label}
                  </Link>
                ))}
                {user ? (
                  <>
                    <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 space-y-4">
                      {authLinks.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center space-x-3 text-lg font-medium text-gray-600 dark:text-gray-300"
                        >
                          <link.icon size={20} />
                          <span>{link.label}</span>
                        </Link>
                      ))}
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center space-x-3 text-lg font-medium text-red-500"
                      >
                        <LogOut size={20} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setIsMenuOpen(false)}
                    className="block btn-primary text-center"
                  >
                    Join Community
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow dark:text-gray-200">
        <Outlet />
      </main>

      <footer className="glass border-t border-white/20 dark:border-white/10 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5A5A40] to-[#A8A880] flex items-center justify-center text-white font-serif italic text-sm shadow-lg">G</div>
                <span className="text-2xl font-serif italic font-bold text-[#5A5A40] dark:text-[#A8A880]">Godly Women</span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                A community dedicated to uplifting women through faith, prayer, and shared wisdom.
              </p>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-4 dark:text-white">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li><Link to="/articles">Articles</Link></li>
                <li><Link to="/prayers">Prayers</Link></li>
                <li><Link to="/marketplace">Marketplace</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-4 dark:text-white">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/terms-privacy">Terms & Privacy</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-100 dark:border-zinc-800 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Godly Women Platform. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
