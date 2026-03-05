import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("godly_women.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author_id TEXT NOT NULL,
    author_name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS prayers (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    user_id TEXT NOT NULL,
    user_name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS marketplace (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    user_id TEXT NOT NULL,
    user_name TEXT NOT NULL,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    sender_id TEXT NOT NULL,
    sender_name TEXT NOT NULL,
    receiver_id TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS users (
    uid TEXT PRIMARY KEY,
    display_name TEXT,
    email TEXT,
    bio TEXT,
    role TEXT DEFAULT 'member',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    type TEXT NOT NULL,
    content TEXT NOT NULL,
    link TEXT,
    is_read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS prayer_replies (
    id TEXT PRIMARY KEY,
    prayer_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    user_name TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper to create notification
  const createNotification = (userId: string, type: string, content: string, link: string) => {
    db.prepare("INSERT INTO notifications (id, user_id, type, content, link) VALUES (?, ?, ?, ?, ?)").run(
      crypto.randomUUID(), userId, type, content, link
    );
  };

  // --- API Routes ---

  // Auth/User Profile
  app.get("/api/auth/me/:uid", (req, res) => {
    const user = db.prepare("SELECT * FROM users WHERE uid = ?").get(req.params.uid);
    res.json(user || null);
  });

  app.put("/api/auth/me", (req, res) => {
    const { uid, display_name, email, bio, role } = req.body;
    db.prepare(`
      INSERT INTO users (uid, display_name, email, bio, role)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(uid) DO UPDATE SET
        display_name = COALESCE(excluded.display_name, users.display_name),
        email = COALESCE(excluded.email, users.email),
        bio = COALESCE(excluded.bio, users.bio),
        role = COALESCE(excluded.role, users.role),
        updated_at = CURRENT_TIMESTAMP
    `).run(uid, display_name, email, bio, role || 'member');
    res.json({ success: true });
  });

  app.get("/api/auth/users", (req, res) => {
    const users = db.prepare("SELECT uid, display_name, email, role FROM users").all();
    res.json(users);
  });

  // Notifications
  app.get("/api/notifications/:uid", (req, res) => {
    const notifications = db.prepare("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC").all(req.params.uid);
    res.json(notifications);
  });

  app.put("/api/notifications/:id/read", (req, res) => {
    db.prepare("UPDATE notifications SET is_read = 1 WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.put("/api/notifications/read-all/:uid", (req, res) => {
    db.prepare("UPDATE notifications SET is_read = 1 WHERE user_id = ?").run(req.params.uid);
    res.json({ success: true });
  });

  // Articles
  app.get("/api/articles", (req, res) => {
    const articles = db.prepare("SELECT * FROM articles ORDER BY created_at DESC").all();
    res.json(articles);
  });

  app.get("/api/articles/mine/:uid", (req, res) => {
    const articles = db.prepare("SELECT * FROM articles WHERE author_id = ? ORDER BY created_at DESC").all(req.params.uid);
    res.json(articles);
  });

  app.post("/api/articles", (req, res) => {
    const { id, title, content, author_id, author_name } = req.body;
    db.prepare("INSERT INTO articles (id, title, content, author_id, author_name) VALUES (?, ?, ?, ?, ?)").run(id, title, content, author_id, author_name);
    res.json({ success: true });
  });

  app.delete("/api/articles/:id", (req, res) => {
    db.prepare("DELETE FROM articles WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Prayers
  app.get("/api/prayers", (req, res) => {
    const prayers = db.prepare("SELECT * FROM prayers ORDER BY created_at DESC").all();
    res.json(prayers);
  });

  app.get("/api/prayers/mine/:uid", (req, res) => {
    const prayers = db.prepare("SELECT * FROM prayers WHERE user_id = ? ORDER BY created_at DESC").all(req.params.uid);
    res.json(prayers);
  });

  app.post("/api/prayers", (req, res) => {
    const { id, title, content, user_id, user_name } = req.body;
    db.prepare("INSERT INTO prayers (id, title, content, user_id, user_name) VALUES (?, ?, ?, ?, ?)").run(id, title, content, user_id, user_name);
    res.json({ success: true });
  });

  app.delete("/api/prayers/:id", (req, res) => {
    db.prepare("DELETE FROM prayers WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Prayer Replies
  app.get("/api/prayers/:id/replies", (req, res) => {
    const replies = db.prepare("SELECT * FROM prayer_replies WHERE prayer_id = ? ORDER BY created_at ASC").all(req.params.id);
    res.json(replies);
  });

  app.post("/api/prayers/replies", (req, res) => {
    const { id, prayer_id, user_id, user_name, content } = req.body;
    db.prepare("INSERT INTO prayer_replies (id, prayer_id, user_id, user_name, content) VALUES (?, ?, ?, ?, ?)").run(id, prayer_id, user_id, user_name, content);
    
    // Notify prayer owner
    const prayer = db.prepare("SELECT user_id FROM prayers WHERE id = ?").get(prayer_id);
    if (prayer && prayer.user_id !== user_id) {
      createNotification(prayer.user_id, 'prayer_reply', `${user_name} replied to your prayer request.`, '/prayers');
    }
    
    res.json({ success: true });
  });

  // Marketplace
  app.get("/api/marketplace", (req, res) => {
    const items = db.prepare("SELECT * FROM marketplace ORDER BY created_at DESC").all();
    res.json(items);
  });

  app.get("/api/marketplace/mine/:uid", (req, res) => {
    const items = db.prepare("SELECT * FROM marketplace WHERE user_id = ? ORDER BY created_at DESC").all(req.params.uid);
    res.json(items);
  });

  app.post("/api/marketplace", (req, res) => {
    const { id, title, description, price, user_id, user_name, image_url } = req.body;
    db.prepare("INSERT INTO marketplace (id, title, description, price, user_id, user_name, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)").run(id, title, description, price, user_id, user_name, image_url);
    
    // Notify all users about new listing (optional, but requested "new marketplace listings")
    const users = db.prepare("SELECT uid FROM users WHERE uid != ?").all(user_id);
    users.forEach((u: any) => {
      createNotification(u.uid, 'marketplace_new', `New listing: ${title}`, '/marketplace');
    });

    res.json({ success: true });
  });

  app.delete("/api/marketplace/:id", (req, res) => {
    db.prepare("DELETE FROM marketplace WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Messages
  app.get("/api/messages/:uid", (req, res) => {
    const messages = db.prepare("SELECT * FROM messages WHERE receiver_id = ? OR sender_id = ? ORDER BY created_at ASC").all(req.params.uid, req.params.uid);
    res.json(messages);
  });

  app.post("/api/messages", (req, res) => {
    const { id, sender_id, sender_name, receiver_id, content } = req.body;
    db.prepare("INSERT INTO messages (id, sender_id, sender_name, receiver_id, content) VALUES (?, ?, ?, ?, ?)").run(id, sender_id, sender_name, receiver_id, content);
    
    // Notify receiver
    createNotification(receiver_id, 'message_new', `New message from ${sender_name}`, '/messages');

    res.json({ success: true });
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
