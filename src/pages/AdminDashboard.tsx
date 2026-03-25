import React, { useState, useEffect } from "react";
import api from "../services/api.ts";
import { 
  Users, Hotel, Calendar, Banknote, TrendingUp, 
  Plus, Search, Edit2, Trash2, CheckCircle2, XCircle, X
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from "sonner";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    type: "Deluxe",
    capacity: "2",
    bed_type: "King Bed",
    images: "",
    amenities: "",
    is_available: true
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, roomsRes, bookingsRes] = await Promise.all([
        api.get("/stats"),
        api.get("/rooms"),
        api.get("/bookings/all")
      ]);
      setStats(statsRes.data);
      setRooms(roomsRes.data);
      setBookings(bookingsRes.data);
    } catch (error) {
      toast.error("Failed to fetch admin data");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (room: any = null) => {
    if (room) {
      setEditingRoom(room);
      setFormData({
        title: room.title,
        description: room.description,
        price: room.price.toString(),
        type: room.type,
        capacity: room.capacity.toString(),
        bed_type: room.bed_type,
        images: room.images.join(", "),
        amenities: room.amenities.join(", "),
        is_available: room.is_available === 1 || room.is_available === true
      });
    } else {
      setEditingRoom(null);
      setFormData({
        title: "",
        description: "",
        price: "",
        type: "Deluxe",
        capacity: "2",
        bed_type: "King Bed",
        images: "",
        amenities: "",
        is_available: true
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRoom(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      capacity: parseInt(formData.capacity),
      images: formData.images.split(",").map(s => s.trim()).filter(s => s),
      amenities: formData.amenities.split(",").map(s => s.trim()).filter(s => s),
      is_available: formData.is_available ? 1 : 0
    };

    try {
      if (editingRoom) {
        await api.put(`/rooms/${editingRoom.id}`, payload);
        toast.success("Suite updated successfully");
      } else {
        await api.post("/rooms", payload);
        toast.success("New suite added successfully");
      }
      handleCloseModal();
      fetchData();
    } catch (error) {
      toast.error("Failed to save suite");
    }
  };

  const handleDeleteRoom = async (id: number) => {
    if (!window.confirm("Are you sure you want to remove this suite from the collection?")) return;
    try {
      await api.delete(`/rooms/${id}`);
      toast.success("Suite removed successfully");
      fetchData();
    } catch (error) {
      toast.error("Failed to remove suite");
    }
  };

  const handleUpdateBookingStatus = async (id: number, status: string) => {
    try {
      await api.put(`/bookings/${id}`, { 
        booking_status: status,
        payment_status: status === 'confirmed' ? 'paid' : 'pending'
      });
      toast.success(`Booking ${status} successfully`);
      fetchData();
    } catch (error) {
      toast.error("Failed to update booking status");
    }
  };

  const handleDeleteBooking = async (id: number) => {
    if (!window.confirm("Are you sure you want to cancel and remove this booking?")) return;
    try {
      await api.delete(`/bookings/${id}`);
      toast.success("Booking removed successfully");
      fetchData();
    } catch (error) {
      toast.error("Failed to remove booking");
    }
  };

  if (loading && !stats) return <div className="p-24 text-center">Loading admin dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4 font-serif">Estate Management</h1>
          <p className="text-slate-500 font-serif italic text-lg">Oversee the operations of the Heritage Grand Hotel.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-heritage-olive text-white px-8 py-4 rounded-sm font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-heritage-burgundy transition-all flex items-center gap-3 shadow-lg"
        >
          <Plus className="w-4 h-4" />
          Add New Suite
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        <div className="bg-white p-8 rounded-sm border border-slate-200 shadow-sm group hover:border-heritage-gold/30 transition-all">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-heritage-bg text-heritage-olive rounded-full flex items-center justify-center border border-heritage-gold/10">
              <Banknote className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-900 font-serif">UGX {stats?.totalRevenue?.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-sm border border-slate-200 shadow-sm group hover:border-heritage-gold/30 transition-all">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total Bookings</p>
              <p className="text-2xl font-bold text-slate-900 font-serif">{stats?.totalBookings}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-sm border border-slate-200 shadow-sm group hover:border-heritage-gold/30 transition-all">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center border border-amber-100">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Occupancy</p>
              <p className="text-2xl font-bold text-slate-900 font-serif">{stats?.occupancyRate}%</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-sm border border-slate-200 shadow-sm group hover:border-heritage-gold/30 transition-all">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-heritage-bg text-heritage-olive rounded-full flex items-center justify-center border border-heritage-gold/10">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total Guests</p>
              <p className="text-2xl font-bold text-slate-900 font-serif">{stats?.totalUsers}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="bg-white p-10 rounded-sm border border-slate-200 shadow-sm mb-16">
        <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-heritage-olive mb-10">Revenue Analytics</h3>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats?.monthlyRevenue || []}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700, textTransform: 'uppercase' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '0', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontFamily: 'serif' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="revenue" fill="#5A5A40" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-12 border-b border-slate-200 mb-12">
        {["overview", "rooms", "bookings"].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-6 text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative font-sans ${
              activeTab === tab ? "text-heritage-olive" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-heritage-olive"></div>}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-sm border border-slate-200 overflow-hidden shadow-sm">
        {activeTab === "rooms" ? (
          <table className="w-full text-left font-serif">
            <thead className="bg-heritage-bg/30 border-b border-slate-100 font-sans">
              <tr>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Suite</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Type</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rooms.map((room: any) => (
                <tr key={room.id} className="hover:bg-heritage-bg/10 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <img src={room.images[0]} className="w-12 h-12 rounded-sm object-cover border border-slate-200" referrerPolicy="no-referrer" />
                      <span className="font-bold text-slate-900 text-lg">{room.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-slate-600 italic">{room.type}</td>
                  <td className="px-8 py-6 font-bold text-slate-900 text-lg">UGX {room.price.toLocaleString()}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest font-sans ${
                      room.is_available ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                      {room.is_available ? 'Available' : 'Booked'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-4">
                      <button 
                        onClick={() => handleOpenModal(room)}
                        className="p-2 text-slate-400 hover:text-heritage-olive transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteRoom(room.id)}
                        className="p-2 text-slate-400 hover:text-heritage-burgundy transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : activeTab === "bookings" ? (
          <table className="w-full text-left font-serif">
            <thead className="bg-heritage-bg/30 border-b border-slate-100 font-sans">
              <tr>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Guest</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Suite</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dates</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Payment</th>
                <th className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((booking: any) => (
                <tr key={booking.id} className="hover:bg-heritage-bg/10 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 text-lg">{booking.user_name}</span>
                      <span className="text-xs text-slate-400 font-sans uppercase tracking-widest">{booking.user_email}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-slate-600 italic">{booking.room_title}</td>
                  <td className="px-8 py-6 text-slate-600 text-lg italic">
                    {booking.check_in} to {booking.check_out}
                  </td>
                  <td className="px-8 py-6 font-bold text-slate-900 text-lg">UGX {booking.total_price.toLocaleString()}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest font-sans ${
                      booking.payment_status === 'paid' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {booking.payment_status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-4">
                      <button 
                        onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')}
                        className="p-2 text-slate-400 hover:text-green-600 transition-colors"
                        title="Confirm Booking"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteBooking(booking.id)}
                        className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                        title="Cancel Booking"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-24 text-center text-slate-400 font-serif italic text-xl">
            Select a category to oversee the estate operations.
          </div>
        )}
      </div>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-heritage-bg/30">
              <h2 className="text-2xl font-bold text-slate-900 font-serif">
                {editingRoom ? "Edit Heritage Suite" : "Add New Heritage Suite"}
              </h2>
              <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Suite Title</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                    placeholder="e.g. The Grand Library Suite"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Suite Type</label>
                  <select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                  >
                    <option value="Deluxe">Deluxe</option>
                    <option value="Suite">Suite</option>
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Price per Night (UGX)</label>
                  <input 
                    type="number" 
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Capacity (Guests)</label>
                  <input 
                    type="number" 
                    required
                    value={formData.capacity}
                    onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Bed Type</label>
                  <input 
                    type="text" 
                    required
                    value={formData.bed_type}
                    onChange={(e) => setFormData({...formData, bed_type: e.target.value})}
                    className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                    placeholder="e.g. King Bed"
                  />
                </div>
                <div className="space-y-2 flex items-end">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={formData.is_available}
                      onChange={(e) => setFormData({...formData, is_available: e.target.checked})}
                      className="w-5 h-5 rounded-sm border-slate-300 text-heritage-olive focus:ring-heritage-olive"
                    />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-slate-700 transition-colors">Available for Booking</span>
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Description</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg resize-none"
                  placeholder="Describe the historical charm and modern amenities..."
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Image URLs (comma separated)</label>
                <textarea 
                  required
                  rows={2}
                  value={formData.images}
                  onChange={(e) => setFormData({...formData, images: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg resize-none"
                  placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">Amenities (comma separated)</label>
                <input 
                  type="text" 
                  required
                  value={formData.amenities}
                  onChange={(e) => setFormData({...formData, amenities: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                  placeholder="Butler Service, Antique Furniture, Garden View"
                />
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-end gap-6">
                <button 
                  type="button"
                  onClick={handleCloseModal}
                  className="px-8 py-4 text-slate-400 font-sans text-xs font-bold uppercase tracking-widest hover:text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-heritage-olive text-white px-10 py-4 rounded-sm font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-heritage-burgundy transition-all shadow-lg"
                >
                  {editingRoom ? "Update Suite" : "Add Suite"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
