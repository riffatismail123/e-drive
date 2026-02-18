'use client';

import { useCart } from "../context/CartContext";

const vehicles = [
  { id: 1, name: "Honda Civic", image: "/Civic.jpg", price: 4000 },
  { id: 2, name: "Suzuki Cultus", image: "/cultus.jpg", price: 3000 },
  { id: 3, name: "Toyota Corolla", image: "/corolla.jpg", price: 4500 },
  { id: 4, name: "Suzuki Mehran", image: "/mehran.jpg", price: 2000 },
];

export default function VehiclesPage() {
  const { state, dispatch } = useCart();

  const handleAddToCart = (v: any) => {
    dispatch({ 
      type: "ADD", 
      payload: { id: v.id, name: v.name, price: v.price, quantity: 1 } 
    });
  };

  const handleRemoveFromCart = (id: number) => {
    dispatch({ type: "REMOVE", payload: id });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black tracking-tighter mb-2">
            THE <span className="text-emerald-500">FLEET</span>
          </h1>
          <p className="text-gray-400 font-light border-l-2 border-emerald-500 pl-4">
            Premium selection for Chiniot&apos;s finest travelers.
          </p>
        </div>
        
        {/* Total Summary Mini-Badge */}
        <div className="text-right hidden md:block">
          <p className="text-xs uppercase text-gray-500 font-bold">Total in Cart</p>
          <p className="text-2xl font-black text-emerald-500">
            Rs. {state.reduce((acc, item) => acc + (item.price * item.quantity), 0).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {vehicles.map(vehicle => {
          const cartItem = state.find(item => item.id === vehicle.id);
          const isInCart = !!cartItem;

          return (
            <div 
              key={vehicle.id} 
              className={`group relative bg-linear-to-b from-white/5 to-transparent border ${isInCart ? 'border-emerald-500/50' : 'border-white/10'} rounded-2xl p-4 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(16,185,129,0.1)]`}
            >
              {/* Image Wrapper */}
              <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-black/40 flex items-center justify-center p-2">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                />
                {isInCart && (
                  <div className="absolute top-2 left-2 bg-emerald-500 text-black text-[10px] font-bold px-2 py-1 rounded-md animate-bounce">
                    SELECTED × {cartItem.quantity}
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-emerald-400">
                    {vehicle.name}
                  </h3>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase text-gray-500 font-bold tracking-widest">Per Day</span>
                    <p className="text-2xl font-black text-white">
                      Rs. {vehicle.price.toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="flex gap-2">
                    {isInCart && (
                      <button 
                        onClick={() => handleRemoveFromCart(vehicle.id)}
                        aria-label={`Remove ${vehicle.name} from cart`}
                        className="h-10 w-10 rounded-full border border-red-500/50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                    
                    <button 
                      onClick={() => handleAddToCart(vehicle)}
                      aria-label={`Add ${vehicle.name} to cart`}
                      className={`h-10 w-10 rounded-full border flex items-center justify-center transition-all ${isInCart ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-white/20 text-white hover:bg-emerald-500 hover:border-emerald-500 hover:text-black'}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}