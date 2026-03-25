import db from "../db.ts";

export const createBooking = (req: any, res: any) => {
  const { room_id, check_in, check_out, total_price } = req.body;
  const user_id = req.user.id;

  try {
    // Check availability
    const existing = db.prepare(`
      SELECT * FROM bookings 
      WHERE room_id = ? 
      AND (
        (check_in BETWEEN ? AND ?) OR 
        (check_out BETWEEN ? AND ?) OR 
        (? BETWEEN check_in AND check_out)
      )
    `).get(room_id, check_in, check_out, check_in, check_out, check_in);

    if (existing) {
      return res.status(400).json({ message: "Room is already booked for these dates" });
    }

    const stmt = db.prepare("INSERT INTO bookings (user_id, room_id, check_in, check_out, total_price) VALUES (?, ?, ?, ?, ?)");
    const info = stmt.run(user_id, room_id, check_in, check_out, total_price);
    res.status(201).json({ id: info.lastInsertRowid, ...req.body });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getUserBookings = (req: any, res: any) => {
  try {
    const bookings = db.prepare(`
      SELECT b.*, r.title as room_title, r.type as room_type 
      FROM bookings b 
      JOIN rooms r ON b.room_id = r.id 
      WHERE b.user_id = ?
    `).all(req.user.id);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllBookings = (req: any, res: any) => {
  try {
    const bookings = db.prepare(`
      SELECT b.*, r.title as room_title, u.name as user_name, u.email as user_email 
      FROM bookings b 
      JOIN rooms r ON b.room_id = r.id 
      JOIN users u ON b.user_id = u.id
    `).all();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateBookingStatus = (req: any, res: any) => {
  const { booking_status, payment_status } = req.body;
  try {
    db.prepare("UPDATE bookings SET booking_status = ?, payment_status = ? WHERE id = ?")
      .run(booking_status, payment_status, req.params.id);
    res.json({ message: "Booking updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const processPayment = (req: any, res: any) => {
  try {
    db.prepare("UPDATE bookings SET payment_status = 'paid' WHERE id = ? AND user_id = ?")
      .run(req.params.id, req.user.id);
    res.json({ message: "Payment successful" });
  } catch (error) {
    res.status(500).json({ message: "Payment failed" });
  }
};

export const deleteBooking = (req: any, res: any) => {
  try {
    db.prepare("DELETE FROM bookings WHERE id = ?").run(req.params.id);
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
