'use client';

import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { state, dispatch } = useCart();

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {state.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div className="space-y-4">
          {state.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-4 bg-white rounded-xl shadow">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p>PKR {item.price} x {item.quantity}</p>
              </div>
              <button
                onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
                className="py-1 px-3 bg-red-500 text-white rounded-lg"
              >
                Remove
              </button>
            </div>
          ))}
          <p className="text-xl font-bold mt-4">
            Total: PKR {state.reduce((acc, item) => acc + item.price * item.quantity, 0)}
          </p>
        </div>
      )}
    </div>
  );
}
