import db from "../db.ts";

export const getStats = (req: any, res: any) => {
  try {
    const totalBookings = db.prepare("SELECT COUNT(*) as count FROM bookings").get() as any;
    const totalRevenue = db.prepare("SELECT SUM(total_price) as sum FROM bookings WHERE payment_status = 'paid'").get() as any;
    const totalUsers = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'user'").get() as any;
    const occupancy = db.prepare(`
      SELECT (CAST(COUNT(DISTINCT room_id) AS FLOAT) / (SELECT COUNT(*) FROM rooms)) * 100 as rate 
      FROM bookings 
      WHERE check_out >= date('now')
    `).get() as any;

    const monthlyRevenue = db.prepare(`
      SELECT strftime('%m', created_at) as month, SUM(total_price) as revenue 
      FROM bookings 
      WHERE payment_status = 'paid' 
      GROUP BY month 
      ORDER BY month ASC
    `).all();

    res.json({
      totalBookings: totalBookings.count,
      totalRevenue: totalRevenue.sum || 0,
      totalUsers: totalUsers.count,
      occupancyRate: Math.round(occupancy.rate || 0),
      monthlyRevenue
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
