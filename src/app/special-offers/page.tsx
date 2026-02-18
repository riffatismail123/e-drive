'use client';

import VehicleCard from "@/app/components/VehicleCard";

const ramzanDeals = [
  { 
    id: 1, 
    name: "Honda Civic (Ramzan Special)", 
    image: "/Civic.jpg", 
    originalPrice: 4000, 
    discountPrice: 3000 
  },
  { 
    id: 3, 
    name: "Toyota Corolla (Ramzan Special)", 
    image: "/corolla.jpg", 
    originalPrice: 4500, 
    discountPrice: 3375 
  },
];

export default function SpecialOffersPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-12 px-6">
      
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto text-center mb-16 p-12 rounded-3xl border border-emerald-500/30 bg-linear-to-br from-emerald-950/20 to-black relative">
        <div className="absolute top-5 right-10 text-6xl opacity-60">🌙</div>
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
          RAMZAN <span className="text-emerald-500 uppercase">Discounts</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Premium rentals for the Chiniot community. 
          Enjoy special rates during the holy month.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {ramzanDeals.map((vehicle) => (
            <div key={vehicle.id} className="relative flex flex-col">
              
              {/* Discount Badge - Floating over the card */}
              <div className="absolute -top-3 -right-3 z-30 bg-red-600 text-white font-bold px-6 py-2 rounded-lg shadow-xl transform rotate-3">
                SAVE RS. {vehicle.originalPrice - vehicle.discountPrice}
              </div>

              {/* Image Container: Removed 'overflow-hidden' and ensured height is flexible */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 transition-all hover:bg-white/10 hover:border-emerald-500/40">
                
                {/* This wrapper ensures the VehicleCard image doesn't get cut.
                   We force the image within the component to be fully visible.
                */}
                <div className="relative w-full mb-4 flex justify-center items-center">
                  <VehicleCard
                    id={vehicle.id}
                    name={vehicle.name}
                    image={vehicle.image}
                    price={vehicle.discountPrice}
                  />
                </div>

                <div className="mt-4 border-t border-white/10 pt-4 flex justify-between items-end">
                   <div>
                     <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Standard Rate</p>
                     <p className="text-xl text-gray-400 line-through">Rs. {vehicle.originalPrice}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-emerald-500 font-bold text-sm uppercase">Ramzan Price</p>
                     <p className="text-3xl font-black text-white">Rs. {vehicle.discountPrice}</p>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}