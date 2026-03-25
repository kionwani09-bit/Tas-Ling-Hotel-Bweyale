import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database(path.join(__dirname, "hotel.db"));
db.pragma("journal_mode = WAL");

// Initialize Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    type TEXT NOT NULL,
    capacity INTEGER NOT NULL,
    bed_type TEXT NOT NULL,
    images TEXT, -- JSON string of image URLs
    amenities TEXT, -- JSON string of amenities
    is_available BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    room_id INTEGER NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    total_price REAL NOT NULL,
    payment_status TEXT DEFAULT 'pending',
    booking_status TEXT DEFAULT 'confirmed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    room_id INTEGER NOT NULL,
    rating INTEGER CHECK(rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
  );
`);

// Seed Data
const userCount = db.prepare("SELECT COUNT(*) as count FROM users").get() as any;
if (userCount.count === 0) {
  const bcrypt = await import("bcryptjs");
  const hashedPassword = await bcrypt.default.hash("admin123", 10);
  
  db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)").run(
    "Admin User", "admin@luxestay.com", hashedPassword, "admin"
  );

  const rooms = [
    {
      title: "The Royal Heritage Suite",
      description: "Step into history in our most prestigious suite. Featuring original 19th-century mahogany furniture, hand-woven Persian rugs, and a private terrace overlooking the grand gardens.",
      price: 550,
      type: "Suite",
      capacity: 2,
      bed_type: "King Bed",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800"
      ]),
      amenities: JSON.stringify(["Antique Furniture", "Garden View", "Butler Service", "Afternoon Tea", "Clawfoot Tub"])
    },
    {
      title: "Vintage Wing Deluxe",
      description: "Located in the original wing of the manor, these rooms preserve the charm of a bygone era with high ceilings, ornate cornices, and vintage brass fixtures.",
      price: 320,
      type: "Deluxe",
      capacity: 2,
      bed_type: "Queen Bed",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800"
      ]),
      amenities: JSON.stringify(["Writing Desk", "Vintage Decor", "Premium Linens", "Smart TV", "Library Access"])
    },
    {
      title: "The Manor Garden Villa",
      description: "A secluded retreat nestled within the manor's private estate. This stone-walled villa offers ultimate privacy with a blend of rustic charm and modern luxury.",
      price: 750,
      type: "Suite",
      capacity: 4,
      bed_type: "2 King Beds",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&q=80&w=800"
      ]),
      amenities: JSON.stringify(["Private Garden", "Fireplace", "Kitchenette", "Stone Walls", "Private Entrance"])
    }
  ];

  const insertRoom = db.prepare(`
    INSERT INTO rooms (title, description, price, type, capacity, bed_type, images, amenities) 
    VALUES (@title, @description, @price, @type, @capacity, @bed_type, @images, @amenities)
  `);

  for (const room of rooms) {
    insertRoom.run(room);
  }
}

export default db;
