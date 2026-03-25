import React, { useState, useEffect } from "react";
import api from "../services/api.ts";
import RoomCard from "../components/RoomCard.tsx";
import { Search, Filter, SlidersHorizontal } from "lucide-react";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: "",
    minPrice: "",
    maxPrice: "",
    capacity: ""
  });

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const res = await api.get("/rooms", { params: filters });
      setRooms(res.data);
    } catch (error) {
      console.error("Failed to fetch rooms", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRooms();
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
        <div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4 font-serif">The Collection</h1>
          <p className="text-slate-500 font-serif italic text-lg">Discover our curated selection of historical suites.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto font-sans">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search suites..." 
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-sm focus:ring-1 focus:ring-heritage-gold focus:border-heritage-gold outline-none w-full text-sm"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-8 font-sans">
          <div className="bg-white p-8 rounded-sm border border-slate-200">
            <h3 className="font-bold text-xs uppercase tracking-widest text-slate-900 mb-8 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Refine Search
            </h3>
            
            <div className="space-y-8">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Suite Type</label>
                <select 
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold text-sm"
                >
                  <option value="">All Suites</option>
                  <option value="Single">Single</option>
                  <option value="Double">Double</option>
                  <option value="Suite">Suite</option>
                  <option value="Deluxe">Deluxe</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Price Range</label>
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="number" 
                    placeholder="Min" 
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold text-sm"
                  />
                  <input 
                    type="number" 
                    placeholder="Max" 
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Room Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-slate-100 animate-pulse rounded-sm h-[500px]"></div>
              ))}
            </div>
          ) : rooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {rooms.map((room: any) => (
                <div key={room.id}>
                  <RoomCard room={room} />
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-20 rounded-sm border border-slate-200 text-center font-serif">
              <p className="text-slate-500 text-xl italic">No suites found matching your criteria.</p>
              <button 
                onClick={() => setFilters({ type: "", minPrice: "", maxPrice: "", capacity: "" })}
                className="mt-6 text-heritage-olive font-sans text-xs font-bold uppercase tracking-widest hover:text-heritage-burgundy transition-all border-b border-heritage-olive/30 pb-1"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
