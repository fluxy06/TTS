import React from "react";

interface HeaderProps {
  imgSrc: string;
  imgSrc2: string;
  imgSrc3: string;
  imgSrc4: string;
  imgSrc5: string;
}

const Header: React.FC<HeaderProps> = ({ imgSrc, imgSrc2, imgSrc3, imgSrc4, imgSrc5 }) => {
  return (
    <>
      <svg style={{ display: "none" }}>
        <filter id="btn-glass" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves={2} seed={92} result="noise" />
          <feGaussianBlur in="noise" stdDeviation={0.02} result="blur" />
          <feDisplacementMap in="SourceGraphic" in2="blur" scale={77} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <header
        className="
          fixed top-4 left-1/2 -translate-x-1/2 
          flex max-w-[300px] w-full h-14 
          bg-white/20 border border-white/30 rounded-full 
          justify-center items-center gap-5 px-4 
          backdrop-blur-lg shadow-lg z-50
        "
        style={{ backdropFilter: "blur(20px)" }}
      >
        {[imgSrc, imgSrc2, imgSrc3, imgSrc4, imgSrc5].map((src, idx) => (
          <button
            key={idx}
            className="
              flex justify-center items-center w-12 h-12 rounded-full
              bg-white/10 hover:shadow-2xl
              cursor-pointer transition-all duration-350 
              hover:scale-110"
            style={{ filter: "url(#btn-glass)" }}
          >
            <img src={src} alt={`icon-${idx + 1}`} className="w-7 h-7" />
          </button>
        ))}
      </header>
    </>
  );
};

export default Header;
