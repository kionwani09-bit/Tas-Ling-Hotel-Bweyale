import db from "../db.ts";

export const getAllRooms = (req: any, res: any) => {
  const { type, minPrice, maxPrice, capacity } = req.query;
  let query = "SELECT * FROM rooms WHERE is_available = 1";
  const params: any[] = [];

  if (type) {
    query += " AND type = ?";
    params.push(type);
  }
  if (minPrice) {
    query += " AND price >= ?";
    params.push(Number(minPrice));
  }
  if (maxPrice) {
    query += " AND price <= ?";
    params.push(Number(maxPrice));
  }
  if (capacity) {
    query += " AND capacity >= ?";
    params.push(Number(capacity));
  }

  try {
    const rooms = db.prepare(query).all(...params);
    res.json(rooms.map((r: any) => ({
      ...r,
      images: JSON.parse(r.images || "[]"),
      amenities: JSON.parse(r.amenities || "[]")
    })));
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getRoomById = (req: any, res: any) => {
  try {
    const room = db.prepare("SELECT * FROM rooms WHERE id = ?").get(req.params.id) as any;
    if (!room) return res.status(404).json({ message: "Room not found" });
    
    res.json({
      ...room,
      images: JSON.parse(room.images || "[]"),
      amenities: JSON.parse(room.amenities || "[]")
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createRoom = (req: any, res: any) => {
  const { title, description, price, type, capacity, bed_type, images, amenities } = req.body;
  try {
    const stmt = db.prepare("INSERT INTO rooms (title, description, price, type, capacity, bed_type, images, amenities) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    const info = stmt.run(title, description, price, type, capacity, bed_type, JSON.stringify(images), JSON.stringify(amenities));
    res.status(201).json({ id: info.lastInsertRowid, ...req.body });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateRoom = (req: any, res: any) => {
  const { title, description, price, type, capacity, bed_type, images, amenities, is_available } = req.body;
  try {
    const stmt = db.prepare(`
      UPDATE rooms SET 
        title = ?, description = ?, price = ?, type = ?, capacity = ?, 
        bed_type = ?, images = ?, amenities = ?, is_available = ?
      WHERE id = ?
    `);
    stmt.run(title, description, price, type, capacity, bed_type, JSON.stringify(images), JSON.stringify(amenities), is_available ? 1 : 0, req.params.id);
    res.json({ message: "Room updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteRoom = (req: any, res: any) => {
  try {
    db.prepare("DELETE FROM rooms WHERE id = ?").run(req.params.id);
    res.json({ message: "Room deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
