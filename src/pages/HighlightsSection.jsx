import { useEffect, useRef, useState } from "react";
import contest from "../assets/contest.png";
import workshop from "../assets/workshop.png";
import hackathon from "../assets/hackthon.png";
function EventCard({
  number,
  title,
  subtitle,
  tag,
  image,
  offset,
  visible,
  delay,
}) {
  return (
    <div
      className={`
        relative transition-all duration-1000 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
      `}
      style={{
        marginTop: offset,
        transitionDelay: `${delay}ms`,
      }}
    >
      <div className="
        relative
        bg-black/70
        backdrop-blur-2xl
        border border-[#D4AF37]/25
        rounded-[30px]
        p-8
        w-[320px] md:w-[420px]
        shadow-[0_0_40px_rgba(212,175,55,0.08)]
        transition-all duration-500
        hover:-translate-y-6
        hover:shadow-[0_0_80px_rgba(212,175,55,0.25)]
      ">

        {/* Big Number */}
        <div className="
          absolute -top-16 right-6
          text-[110px] font-playfair
          text-[#D4AF37]/15
          pointer-events-none
          select-none
        ">
          {number}
        </div>

        {/* Vertical Side Label */}
        <div className="
          absolute left-4 top-20
          text-[#D4AF37]/20
          text-sm font-semibold
          vertical-text
        ">
          {tag}
        </div>

        {/* Title */}
        <h3 className="text-white text-xl md:text-2xl font-semibold text-center mt-4 leading-snug">
          {title}
        </h3>

        <p className="text-gray-400 text-sm text-center mt-3">
          {subtitle}
        </p>

        {/* Image */}
        <div className="
          mt-8
          rounded-xl
          overflow-hidden
          border border-white/10
        ">
          <img
            src={image}
            alt={tag}
            className="
              w-full
              h-72 md:h-80
              object-cover
              hover:scale-110
              transition-transform duration-700
            "
          />
        </div>

        {/* Button */}
        <button className="
          mt-8 w-full py-3
          bg-[#D4AF37]
          text-black
          font-semibold
          rounded-md
          hover:bg-[#F4CF57]
          transition-all duration-300
          shadow-[0_0_20px_rgba(212,175,55,0.3)]
        ">
          Register Now
        </button>
      </div>
    </div>
  );
}

export default function HighlightsSection() {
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
      className="relative w-full px-4 sm:px-6 lg:px-8 py-36 flex justify-center overflow-hidden"
    >

      {/* Background Faint Text */}
      <div className="
        absolute
        text-[180px] md:text-[220px]
        font-playfair
        text-white/5
        -top-16
        left-1/2
        -translate-x-1/2
        pointer-events-none
        select-none
      ">
        EVENTS
      </div>

      <div className="
        relative z-10
        flex flex-col md:flex-row
        gap-8 md:gap-16   /* Reduced mobile gap */
        items-start
      ">

        <EventCard
          number="1"
          title="Powering Smart Technologies"
          subtitle="With Code and Creativity"
          tag="CONTESTS"
          image={contest}
          offset="0px"
          visible={visible}
          delay={0}
        />

        <EventCard
          number="2"
          title="Engineering Real-World Solutions"
          subtitle="From Ideas to Infrastructure"
          tag="WORKSHOPS"
          image={workshop}
          offset="120px"
          visible={visible}
          delay={200}
        />

        <EventCard
          number="3"
          title="Connecting Power And Technology Through Intelligent Systems"
          subtitle=""
          tag="HACKATHONS"
          image={hackathon}
          offset="240px"
          visible={visible}
          delay={400}
        />

      </div>
    </section>
  );
}
