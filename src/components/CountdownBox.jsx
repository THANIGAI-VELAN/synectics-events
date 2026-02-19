export default function CountdownBox({ value, label }) {
  return (
    <div className="flex flex-col items-center mx-2 sm:mx-4">
      <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mb-2 backdrop-blur-sm bg-[#A9A9A9]/5 border border-[#A9A9A9]/20 rounded-lg shadow-lg group hover:border-[#D4AF37]/40 transition-all duration-500">
        <span className="font-playfair text-2xl sm:text-3xl md:text-4xl text-[#D4AF37] group-hover:scale-110 transition-transform duration-300">
          {value.toString().padStart(2, '0')}
        </span>

        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#D4AF37]/30 rounded-tl-sm" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#D4AF37]/30 rounded-br-sm" />
      </div>

      <span className="text-xs sm:text-sm uppercase tracking-widest text-[#A9A9A9]">
        {label}
      </span>
    </div>
  );
}
