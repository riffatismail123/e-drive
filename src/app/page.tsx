import FloatingCars from "./components/FloatingCars";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* High-end background */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070')] 
        bg-cover bg-center bg-no-repeat scale-105"
      />

      <div className="absolute inset-0 bg-linear-to-tr from-black via-black/70 to-transparent"></div>
      
      <FloatingCars />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
        {/* Chiniot Badge */}
        <div className="mb-6 flex items-center gap-2 px-4 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Directly from Chiniot
          </span>
        </div>

        <h2 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight">
          DRIVE <span className="text-emerald-500 italic">LUXURY.</span>
        </h2>

        <p className="max-w-xl text-lg text-gray-300 mb-10 font-light leading-relaxed">
          From the historic heart of <span className="text-white font-semibold">Chiniot</span> to the peaks of the North. 
          Rent premium vehicles with chauffeur or self-drive options.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/vehicles"
            className="px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-full transition-all hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]"
          >
            Browse Fleet
          </a>
          <a 
            href="/special-offers"
            className="px-10 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white font-bold rounded-full border border-white/20 transition-all"
          >
            Special offers
          </a>
        </div>
      </div>
    </div>
  );
}