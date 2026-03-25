import { Link } from "react-router-dom";
import { Users, BedDouble, Star } from "lucide-react";

interface Room {
  id: number;
  title: string;
  price: number;
  type: string;
  capacity: number;
  bed_type: string;
  images: string[];
  is_available: boolean;
}

export default function RoomCard({ room }: { room: Room }) {
  return (
    <div className="bg-white rounded-sm border border-slate-200 overflow-hidden group hover:shadow-xl transition-all duration-500">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={room.images[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"} 
          alt={room.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 bg-heritage-burgundy text-white px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] font-sans">
          {room.type}
        </div>
      </div>
      
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-serif font-bold text-2xl text-slate-900 group-hover:text-heritage-olive transition-colors leading-tight">
            {room.title}
          </h3>
        </div>
        
        <div className="flex items-center gap-6 text-slate-500 text-xs font-sans uppercase tracking-widest mb-8">
          <div className="flex items-center gap-2">
            <Users className="w-3 h-3" />
            <span>{room.capacity} Guests</span>
          </div>
          <div className="flex items-center gap-2">
            <BedDouble className="w-3 h-3" />
            <span>{room.bed_type}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <div className="font-serif">
            <span className="text-2xl font-bold text-slate-900">UGX {room.price.toLocaleString()}</span>
            <span className="text-slate-500 text-sm italic"> / night</span>
          </div>
          <Link 
            to={`/rooms/${room.id}`}
            className="text-heritage-olive font-sans text-[10px] font-bold uppercase tracking-widest border-b border-heritage-olive/30 pb-1 hover:text-heritage-burgundy hover:border-heritage-burgundy transition-all"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}
