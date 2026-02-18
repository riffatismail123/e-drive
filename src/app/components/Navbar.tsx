'use client';

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { state } = useCart();
  const cartCount = state.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-100 px-4 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        
        {/* Brand Logo with Car Icon */}
       <Link href="/" className="group flex items-center gap-3">
  {/* Car Icon */}
  <div className="relative flex items-center justify-center">
    <svg 
      className="w-10 h-10 text-emerald-500 transform group-hover:-translate-y-1 transition-transform duration-300" 
      fill="currentColor" 
      viewBox="0 0 24 24"
    >
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
  </div>
  
  {/* Text Logo */}
  <div className="flex flex-col justify-center">
    <span className="font-black text-2xl leading-[0.8] tracking-tighter text-white uppercase">
      Riffat
    </span>
    <span className="text-[13px] font-black text-emerald-500 tracking-[0.30em] uppercase mt-1">
      E-Drive
    </span>
  </div>
</Link>
        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {[
            { name: "Home", href: "/" },
            { name: "Vehicles", href: "/vehicles" },
            { name: "Special Offers", href: "/special-offers" },
            { name: "Contact", href: "/contact" },
          ].map((link) => (
            <Link 
              key={link.name}
              href={link.href}
              className="relative text-xs font-black uppercase tracking-widest text-gray-400 hover:text-emerald-500 transition-colors group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Cart & Action */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="group relative p-2 bg-white/5 hover:bg-emerald-500/10 rounded-xl transition-all border border-white/5 hover:border-emerald-500/30">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="w-5 h-5 text-white group-hover:text-emerald-500 transition-colors"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-emerald-500 text-black text-[10px] font-black flex items-center justify-center rounded-full border-2 border-[#050505] shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                {cartCount}
              </span>
            )}
          </Link>
          
          <Link 
            href="/vehicles"
            className="hidden sm:block px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-black uppercase tracking-tighter rounded-lg transition-all active:scale-95"
          >
            Rent Now
          </Link>
        </div>
      </div>
    </nav>
  );
}