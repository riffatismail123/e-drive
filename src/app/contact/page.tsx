export default function ContactPage() {
  return (
    <div className="py-20 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-8">Contact Us</h2>

      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
        <p className="mb-4">
          📍 Office: Main Jhang Road, Near Chenab Nagar, District Chiniot, Pakistan
        </p>

        <p className="mb-4">
          📞 +92 309 7778888
        </p>

        <iframe
          title="Location Map of E-Drive Rentals, Chiniot Pakistan"
          src="https://maps.google.com/maps?q=Chiniot%20Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-64 rounded-xl border-0 mt-6"
        ></iframe>
      </div>
    </div>
  );
}
