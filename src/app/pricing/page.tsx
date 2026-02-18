export default function PricingPage() {
  return (
    <div className="py-20 px-6 text-center max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold mb-10">Rental Packages</h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl">
          <h3 className="text-2xl font-semibold">Daily</h3>
          <p className="text-gray-300 mt-4">Affordable single-day rental.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl">
          <h3 className="text-2xl font-semibold">Weekly</h3>
          <p className="text-gray-300 mt-4">Save more with weekly plans.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl">
          <h3 className="text-2xl font-semibold">Monthly</h3>
          <p className="text-gray-300 mt-4">Best value long-term rental.</p>
        </div>
      </div>
    </div>
  );
}
