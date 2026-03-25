import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api.ts";
import { useAuth } from "../context/AuthContext.tsx";
import { Users, BedDouble, Check, Calendar, CreditCard, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { format, differenceInDays } from "date-fns";

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [room, setRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/rooms/${id}`);
        setRoom(res.data);
      } catch (error) {
        toast.error("Failed to load room details");
        navigate("/rooms");
      }
      setLoading(false);
    };
    fetchRoom();
  }, [id]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to book a room");
      return navigate("/login");
    }

    if (!checkIn || !checkOut) {
      return toast.error("Please select check-in and check-out dates");
    }

    const days = differenceInDays(new Date(checkOut), new Date(checkIn));
    if (days <= 0) {
      return toast.error("Check-out date must be after check-in date");
    }

    setBookingLoading(true);
    try {
      await api.post("/bookings", {
        room_id: room.id,
        check_in: checkIn,
        check_out: checkOut,
        total_price: days * room.price
      });
      toast.success("Booking successful! View it in your dashboard.");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Booking failed");
    }
    setBookingLoading(false);
  };

  if (loading) return <div className="p-24 text-center">Loading room details...</div>;
  if (!room) return null;

  const totalPrice = checkIn && checkOut 
    ? differenceInDays(new Date(checkOut), new Date(checkIn)) * room.price 
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-heritage-olive transition-colors mb-12 font-sans text-xs font-bold uppercase tracking-widest"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Left Column: Images & Info */}
        <div className="lg:col-span-2 space-y-16">
          {/* Image Gallery */}
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 aspect-video rounded-sm overflow-hidden border border-slate-200 shadow-sm">
              <img 
                src={room.images[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200"} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" track-id="hero-image"
                referrerPolicy="no-referrer"
              />
            </div>
            {room.images.slice(1, 3).map((img: string, i: number) => (
              <div key={i} className="aspect-[4/3] rounded-sm overflow-hidden border border-slate-200 shadow-sm">
                <img src={img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <div className="flex justify-between items-start mb-8 pb-8 border-b border-slate-100">
              <div>
                <h1 className="text-5xl font-bold text-slate-900 mb-4 font-serif leading-tight">{room.title}</h1>
                <div className="flex items-center gap-8 text-slate-500 font-sans text-xs font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-heritage-olive" />
                    <span>Up to {room.capacity} Guests</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-heritage-olive" />
                    <span>{room.bed_type}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-heritage-gold bg-heritage-bg px-4 py-2 rounded-sm border border-heritage-gold/20">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold font-serif text-lg">4.9</span>
              </div>
            </div>
            
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 text-xl font-serif italic leading-relaxed mb-12 first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-heritage-burgundy">
                {room.description}
              </p>
            </div>

            <div className="mt-16">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-heritage-olive mb-8">Exclusive Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {room.amenities.map((amenity: string, i: number) => (
                  <div key={i} className="flex items-center gap-4 text-slate-600 group">
                    <div className="w-10 h-10 bg-heritage-bg text-heritage-olive rounded-full flex items-center justify-center border border-heritage-gold/10 group-hover:bg-heritage-olive group-hover:text-white transition-all duration-300">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="font-serif text-lg">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-10 rounded-sm border border-slate-200 shadow-2xl sticky top-24">
            <div className="flex items-baseline gap-2 mb-10 pb-6 border-b border-slate-100">
              <span className="text-4xl font-bold text-slate-900 font-serif">UGX {room.price.toLocaleString()}</span>
              <span className="text-slate-500 font-serif italic"> / night</span>
            </div>

            <form onSubmit={handleBooking} className="space-y-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Check In</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold" />
                    <input 
                      type="date" 
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      min={format(new Date(), "yyyy-MM-dd")}
                      className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Check Out</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold" />
                    <input 
                      type="date" 
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      min={checkIn || format(new Date(), "yyyy-MM-dd")}
                      className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
                    />
                  </div>
                </div>
              </div>

              {totalPrice > 0 && (
                <div className="bg-heritage-bg/50 p-6 rounded-sm border border-heritage-gold/10 space-y-4 font-serif">
                  <div className="flex justify-between text-slate-600 italic">
                    <span>UGX {room.price.toLocaleString()} x {differenceInDays(new Date(checkOut), new Date(checkIn))} nights</span>
                    <span>UGX {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 italic">
                    <span>Heritage Service Fee</span>
                    <span>UGX 0</span>
                  </div>
                  <div className="border-t border-heritage-gold/20 pt-4 flex justify-between font-bold text-slate-900 text-xl">
                    <span>Total</span>
                    <span>UGX {totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              )}

              <button 
                type="submit"
                disabled={bookingLoading}
                className="w-full bg-heritage-olive text-white py-5 rounded-sm font-sans text-xs font-bold uppercase tracking-[0.3em] hover:bg-heritage-burgundy transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-lg"
              >
                <CreditCard className="w-4 h-4" />
                {bookingLoading ? "Processing..." : "Confirm Reservation"}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-slate-400 font-serif italic text-sm">
                No immediate charges will be applied.
              </p>
              <div className="mt-6 flex items-center justify-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-heritage-gold"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-heritage-gold opacity-50"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-heritage-gold opacity-25"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
