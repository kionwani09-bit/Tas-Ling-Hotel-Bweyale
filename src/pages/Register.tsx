import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.ts";
import { useAuth } from "../context/AuthContext.tsx";
import { Mail, Lock, User, UserPlus, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/register", { name, email, password });
      login(res.data.token, res.data.user);
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-heritage-bg/30">
      <div className="bg-white p-12 rounded-sm border border-slate-200 shadow-2xl w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 font-serif">Join the Estate</h1>
          <p className="text-slate-500 font-serif italic text-lg">Experience timeless luxury at Heritage Grand.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold" />
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sir/Madam Name"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="concierge@heritage.com"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-sm outline-none focus:ring-1 focus:ring-heritage-gold font-serif text-lg"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-heritage-olive text-white py-5 rounded-sm font-sans text-xs font-bold uppercase tracking-[0.3em] hover:bg-heritage-burgundy transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-lg"
          >
            <UserPlus className="w-4 h-4" />
            {loading ? "Registering..." : "Create Account"}
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-slate-100 text-center">
          <p className="text-slate-500 font-serif italic">
            Already have an account?{" "}
            <Link to="/login" className="text-heritage-olive font-sans text-xs font-bold uppercase tracking-widest hover:text-heritage-burgundy flex items-center justify-center gap-2 mt-4 border-b border-heritage-olive/20 pb-1 w-fit mx-auto">
              Sign in here <ArrowRight className="w-3 h-3" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
