'use client';

import { useCart } from "../context/CartContext";

interface Props {
  id: number;
  name: string;
  image: string;
  price: number;
}

export default function VehicleCard({ id, name, image, price }: Props) {
  const { dispatch } = useCart();

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:scale-105 transition">
      <img src={image} alt={name} className="w-full h-48 object-cover rounded-xl mb-4" />
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="text-emerald-400">PKR {price} / Day</p>
      <button
        onClick={() =>
          dispatch({ type: "ADD", payload: { id, name, price, quantity: 1 } })
        }
        className="mt-4 w-full py-2 bg-emerald-500 rounded-lg hover:bg-emerald-600 transition"
      >
        Book Now
      </button>
    </div>
  );
}
