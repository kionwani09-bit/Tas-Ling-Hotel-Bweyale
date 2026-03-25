import { useState, useEffect } from "react";
import api from "../services/api.ts";
import { useAuth } from "../context/AuthContext.tsx";
import { Calendar, MapPin, CreditCard, Clock, CheckCircle2, XCircle } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

export default function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings/my");
        setBookings(res.data);
      } catch (error) {
        console.error("Failed to fetch bookings", error);
      }
      setLoading(false);
    };
    fetchBookings();
  }, []);

  const handlePayment = async (id: number) => {
    try {
      await api.post(`/bookings/pay/${id}`);
      toast.success("Payment successful!");
      setBookings(bookings.map((b: any) => b.id === id ? { ...b, payment_status: 'paid' } : b));
    } catch (error) {
      toast.error("Payment failed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-16">
        <h1 className="text-5xl font-bold text-slate-900 mb-4 font-serif">Welcome, {user?.name}</h1>
        <p className="text-slate-500 font-serif italic text-lg">Manage your reservations and view your historical stays at Heritage Grand.</p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        <div className="bg-white rounded-sm border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-8 border-b border-slate-100 bg-heritage-bg/30">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-heritage-olive">Your Reservations</h2>
          </div>
          
          <div className="divide-y divide-slate-100">
            {loading ? (
              <div className="p-20 text-center text-slate-500 font-serif italic text-xl">Loading your collection...</div>
            ) : bookings.length > 0 ? (
              bookings.map((booking: any) => (
                <div key={booking.id} className="p-10 flex flex-col md:flex-row gap-10 items-start md:items-center group hover:bg-heritage-bg/10 transition-colors">
                  <div className="flex-grow space-y-6">
                    <div className="flex items-center gap-4">
                      <h3 className="text-2xl font-bold text-slate-900 font-serif group-hover:text-heritage-olive transition-colors">{booking.room_title}</h3>
                      <span className={`px-4 py-1 text-[10px] font-bold uppercase tracking-widest font-sans ${
                        booking.booking_status === 'confirmed' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        {booking.booking_status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="flex items-center gap-3 text-slate-600 font-serif">
                        <Calendar className="w-4 h-4 text-heritage-gold" />
                        <span className="text-lg italic">{format(new Date(booking.check_in), "MMM dd, yyyy")} - {format(new Date(booking.check_out), "MMM dd, yyyy")}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-600 font-serif">
                        <CreditCard className="w-4 h-4 text-heritage-gold" />
                        <span className="font-bold text-slate-900 text-xl">UGX {booking.total_price.toLocaleString()}</span>
                        <span className={`text-[10px] px-2 py-0.5 font-bold uppercase tracking-widest font-sans border ${
                          booking.payment_status === 'paid' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                        }`}>
                          {booking.payment_status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-500 font-sans text-[10px] font-bold uppercase tracking-widest">
                        <Clock className="w-4 h-4 text-heritage-gold" />
                        <span>Booked on {format(new Date(booking.created_at), "MMM dd")}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-6 py-3 border border-slate-200 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-heritage-bg transition-all font-sans">
                      Details
                    </button>
                    {booking.payment_status === 'pending' && (
                      <button 
                        onClick={() => handlePayment(booking.id)}
                        className="flex-1 md:flex-none px-6 py-3 bg-heritage-olive text-white rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-heritage-burgundy transition-all font-sans shadow-md"
                      >
                        Complete Payment
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-24 text-center">
                <div className="w-20 h-20 bg-heritage-bg text-heritage-gold rounded-full flex items-center justify-center mx-auto mb-8 border border-heritage-gold/20">
                  <Calendar className="w-10 h-10" />
                </div>
                <p className="text-slate-500 font-serif italic text-xl mb-10">Your travel history is currently empty.</p>
                <a href="/rooms" className="bg-heritage-olive text-white px-10 py-4 rounded-sm font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-heritage-burgundy transition-all inline-block shadow-lg">
                  Explore The Collection
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
