'use client';

export default function FloatingCars() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      
      <img
        src="/fly-car.jpg" 
        alt="Featured Luxury Car"
       
        className="absolute top-[20%] left-[5%] w-50 md:w-75 opacity-60 animate-hero-float object-contain brightness-110 contrast-125 select-none drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
        loading="eager"
      />

      <style jsx global>{`
        @keyframes heroFloat {
          0%, 100% { 
            transform: translate(0, 0) rotate(0deg) scale(1); 
          }
          33% { 
            /* Moved right and down slightly during float to stay in view */
            transform: translate(30px, 40px) rotate(-2deg) scale(1.05); 
          }
          66% { 
            transform: translate(15px, -20px) rotate(1deg) scale(1.02); 
          }
        }

        .animate-hero-float { 
          animation: heroFloat 15s ease-in-out infinite; 
          will-change: transform;
        }
      `}</style>
    </div>
  );
}