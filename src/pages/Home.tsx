import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.ts";
import RoomCard from "../components/RoomCard.tsx";
import { ArrowRight, Search, Calendar, MapPin, Star, Users } from "lucide-react";
import { motion } from "motion/react";

export default function Home() {
  const [featuredRooms, setFeaturedRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get("/rooms");
        setFeaturedRooms(res.data.slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch rooms", error);
      }
    };
    fetchRooms();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920" 
            alt="Heritage Grand Hotel"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-heritage-burgundy/30 backdrop-blur-[1px]"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tight font-serif"
          >
            Timeless <span className="italic font-light text-heritage-gold">Elegance</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl mb-12 text-slate-100 font-serif italic max-w-2xl mx-auto"
          >
            Experience the grandeur of a bygone era, where every corner tells a story of heritage and luxury.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/95 backdrop-blur-md p-2 rounded-sm shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-0 items-center border border-heritage-gold/20"
          >
            <div className="flex-1 w-full flex items-center gap-4 px-6 py-4 border-b md:border-b-0 md:border-r border-slate-200">
              <MapPin className="w-5 h-5 text-heritage-olive" />
              <div className="text-left">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest font-sans">Location</p>
                <p className="text-slate-900 font-serif font-bold">Old Town, Heritage Lane</p>
              </div>
            </div>
            <div className="flex-1 w-full flex items-center gap-4 px-6 py-4 border-b md:border-b-0 md:border-r border-slate-200">
              <Calendar className="w-5 h-5 text-heritage-olive" />
              <div className="text-left">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest font-sans">Check In</p>
                <p className="text-slate-900 font-serif font-bold">Reserve Date</p>
              </div>
            </div>
            <Link 
              to="/rooms"
              className="w-full md:w-auto bg-heritage-olive text-white px-10 py-5 font-sans text-sm font-bold uppercase tracking-widest hover:bg-heritage-burgundy transition-all flex items-center justify-center gap-3"
            >
              <Search className="w-4 h-4" />
              Discover
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 font-serif">The Heritage Collection</h2>
            <p className="text-slate-500 font-serif italic text-lg">Hand-selected suites that define historical luxury.</p>
          </div>
          <Link to="/rooms" className="text-heritage-olive font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-heritage-burgundy transition-all border-b border-heritage-olive/30 pb-1">
            Explore All Suites <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {featuredRooms.map((room: any) => (
            <div key={room.id}>
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-32 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-20 font-serif italic">The Heritage Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <div className="w-20 h-20 bg-heritage-bg text-heritage-olive rounded-full flex items-center justify-center mx-auto border border-heritage-gold/20">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-serif">Timeless Service</h3>
              <p className="text-slate-500 font-serif leading-relaxed">Our concierge service is dedicated to providing an experience that transcends time, ensuring every detail is perfect.</p>
            </div>
            <div className="space-y-6">
              <div className="w-20 h-20 bg-heritage-bg text-heritage-olive rounded-full flex items-center justify-center mx-auto border border-heritage-gold/20">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-serif">Historical Charm</h3>
              <p className="text-slate-500 font-serif leading-relaxed">Each room is a masterpiece of historical preservation, blending original architecture with modern luxury.</p>
            </div>
            <div className="space-y-6">
              <div className="w-20 h-20 bg-heritage-bg text-heritage-olive rounded-full flex items-center justify-center mx-auto border border-heritage-gold/20">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-serif">Private Estate</h3>
              <p className="text-slate-500 font-serif leading-relaxed">Nestled within acres of private gardens and historical grounds, offering a sanctuary of peace and privacy.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
