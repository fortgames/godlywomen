import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { Toaster } from "react-hot-toast";
import { auth, isFirebaseConfigured } from "./firebase";
import { useAuthStore, useThemeStore } from "./store";
import { ShieldAlert } from "lucide-react";

// Components
import Layout from "./components/Layout";
import NotificationCenter from "./components/NotificationCenter";

// Pages
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Articles from "./pages/Articles";
import Prayers from "./pages/Prayers";
import Marketplace from "./pages/Marketplace";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Contact from "./pages/Contact";
import TermsPrivacy from "./pages/TermsPrivacy";
import Admin from "./pages/Admin";

export default function App() {
  const { setUser, setProfile, setLoading, user, loading } = useAuthStore();
  const { theme, initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const res = await fetch(`/api/auth/me/${firebaseUser.uid}`);
          const profileData = await res.json();
          setProfile(profileData);
        } catch (err) {
          console.error("Failed to fetch profile", err);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setProfile, setLoading]);

  if (!isFirebaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f0] p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl text-center border border-amber-100">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="text-amber-600" size={32} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-gray-900 mb-4">Configuration Required</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Firebase environment variables are missing. Please set up your Firebase project and add the keys to your <code className="bg-gray-100 px-2 py-1 rounded text-sm">.env</code> file to enable authentication.
          </p>
          <div className="space-y-3 text-left bg-gray-50 p-4 rounded-2xl text-sm font-mono text-gray-500">
            <p>VITE_FIREBASE_API_KEY</p>
            <p>VITE_FIREBASE_AUTH_DOMAIN</p>
            <p>VITE_FIREBASE_PROJECT_ID</p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f0]">
        <div className="animate-pulse text-[#5A5A40] font-serif text-2xl italic">Godly Women...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="auth" element={!user ? <Auth /> : <Navigate to="/dashboard" />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="terms-privacy" element={<TermsPrivacy />} />
          
          {/* Protected Routes */}
          <Route path="dashboard" element={user ? <Dashboard /> : <Navigate to="/auth" />} />
          <Route path="articles" element={<Articles />} />
          <Route path="prayers" element={<Prayers />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="messages" element={user ? <Messages /> : <Navigate to="/auth" />} />
          <Route path="profile" element={user ? <Profile /> : <Navigate to="/auth" />} />
          <Route path="admin" element={user ? <Admin /> : <Navigate to="/auth" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
