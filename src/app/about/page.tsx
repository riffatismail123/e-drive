export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[url('/hero-car.jpg')] bg-cover bg-center bg-fixed">
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-8">
          About E-Drive Rentals Pakistan
        </h2>

        {/* Intro */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 mb-12">
          <p className="text-gray-300 leading-relaxed">
            E-Drive Rentals Pakistan is a modern vehicle rental platform 
            providing affordable, reliable, and premium cars across Pakistan. 
            We aim to make travel easy, convenient, and accessible for everyone —
            whether it’s a business trip, family tour, wedding event, or daily commute.
          </p>
        </div>

        {/* Mission / Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-emerald-400 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-300">
              To provide easy, transparent, and affordable car rental services 
              with a wide variety of vehicles to suit every need and budget.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-emerald-400 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-300">
              To become Pakistan’s most trusted and innovative online car rental 
              platform by delivering exceptional service and customer satisfaction.
            </p>
          </div>

        </div>

        {/* Why Choose Us */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-10">
          <h3 className="text-3xl font-bold mb-8">Why Choose Us?</h3>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            
            <div>
              <h4 className="text-xl font-semibold text-emerald-400 mb-2">
                Wide Vehicle Variety
              </h4>
              <p className="text-gray-300 text-sm">
                Economy cars, sedans, SUVs, and vans — available at competitive rates.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-emerald-400 mb-2">
                Transparent Pricing
              </h4>
              <p className="text-gray-300 text-sm">
                No hidden charges. Clear daily, weekly, and monthly rental packages.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-emerald-400 mb-2">
                Local Trust
              </h4>
              <p className="text-gray-300 text-sm">
                Based in District Chiniot, serving customers with reliability and care.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
