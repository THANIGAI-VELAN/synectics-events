import { useEffect, useRef, useState } from "react";
import logo25th from "../assets/25th_logo.png";
import eagle from "../assets/eagle_image.png";

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  /* Scroll Reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-4 sm:px-6 lg:px-8 py-40 flex justify-center overflow-hidden"
    >

      {/* BACKGROUND BIG ABOUT TEXT */}
      <div className="
        absolute
        text-[180px] md:text-[240px]
        font-playfair
        text-white/5
        top-0
        left-1/2
        -translate-x-1/2
        pointer-events-none
        select-none
      ">
        ABOUT
      </div>

      <div className="relative w-full max-w-7xl space-y-28">

        {/* ===== ABOUT SYNECTICS CARD ===== */}
        <div className="flex justify-start">
          <div
            className={`
              relative
              w-full md:w-[85%]
              backdrop-blur-2xl bg-white/5
              border border-white/10
              rounded-3xl
              p-8 md:p-14 mt-20
              transition-all duration-1000 ease-out
              hover:-translate-y-3
              hover:border-[#D4AF37]/40
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
            `}
            style={{
              clipPath: "polygon(0 0, 96% 0, 100% 14%, 100% 100%, 0 100%)"
            }}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">

              {/* Text */}
              {/* Text */}
              <div className="md:w-3/4">

                {/* Department Name */}
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white">
                  AI & <span className="text-[#D4AF37]">DS</span>
                </h2>

                {/* Event Name */}
                <h3 className="mt-3 text-xl md:text-2xl font-semibold text-[#D4AF37] tracking-wide">
           MAKEATHON
                </h3>

                <div className="w-24 h-[2px] bg-[#D4AF37] mt-5 mb-8" />

                {/* Bullet Points */}
                <ul className="space-y-3 text-gray-300 font-light text-lg">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                    <strong className="text-white">Venue :</strong> Block 3, First floor CC4 Laboratory, Room no : 107 & 108
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                    <strong className="text-white">Date :</strong> February 21 & 22
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                    <strong className="text-white">Time :</strong> 11:00 AM – 11:00 AM
                  </li>
                </ul>

              </div>


             
            </div>
          </div>
        </div>


        {/* ===== ABOUT NANDHA CARD ===== */}
        <div className="flex justify-end">
          <div
            className={`
              relative
              w-full md:w-[85%]
              backdrop-blur-2xl bg-white/5
              border border-white/10
              rounded-3xl
              p-8 md:p-14
              transition-all duration-1000 ease-out delay-200
              hover:-translate-y-3
              hover:border-[#D4AF37]/40
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
            `}
            style={{
              clipPath: "polygon(0 14%, 4% 0, 100% 0, 100% 100%, 0 100%)"
            }}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-10">

              {/* Text */}
              <div className="md:w-3/4">
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white">
                  AG<span className="text-[#D4AF37]">RI</span>
                </h2>
 {/* Event Name */}
                <h3 className="mt-3 text-xl md:text-2xl font-semibold text-[#D4AF37] tracking-wide">
                  ROOF TO ROOT
                </h3>
                                <div className="w-24 h-[2px] bg-[#D4AF37] mt-5 mb-8" />

                {/* Bullet Points */}
                <ul className="space-y-3 text-gray-300 font-light text-lg">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                    <strong className="text-white">Venue :</strong> Block 5, Second floor, Room no: 201 & 202, <br />Agri Field(Adjacent to Block 7)
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                    <strong className="text-white">Date :</strong> February 21 & 22
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                    <strong className="text-white">Time :</strong> 21 st - 9:30 AM to 4:30 PM, 22 nd - 9:30 AM to 2:00 PM
                  </li>
                </ul>

              </div>
              
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
