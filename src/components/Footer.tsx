export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-serif font-bold text-2xl mb-6">Heritage Grand</h3>
            <p className="max-w-xs text-sm leading-relaxed">Preserving the elegance of the past while providing the comfort of the present. Your journey through history begins at the Heritage Grand.</p>
          </div>
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/rooms" className="hover:text-heritage-gold transition-colors">Browse Rooms</a></li>
              <li><a href="/login" className="hover:text-heritage-gold transition-colors">Login</a></li>
              <li><a href="/register" className="hover:text-heritage-gold transition-colors">Register</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>concierge@heritagegrand.com</li>
              <li>+1 (555) 123-4567</li>
              <li>42 Heritage Lane, Old Town</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-xs tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Heritage Grand Hotel. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
