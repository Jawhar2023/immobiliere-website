import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroPoster from "@/assets/hero-living-room.jpg";
import video1 from "@/video/Luxury_real_estate_202603230159.mp4";
import video2 from "@/video/Luxury_real_estate_202603230159 (1).mp4";
import video3 from "@/video/Luxury_real_estate_202603230200.mp4";
import video4 from "@/video/Luxury_real_estate_202603230401.mp4";

const heroVideos = [video1, video2, video3, video4];

const HeroVideos = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === activeIndex) {
        video.currentTime = 0;
        void video.play().catch(() => {
          // Autoplay can be blocked; muted + playsInline usually allows it.
        });
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  const handleEnded = () => {
    setActiveIndex((current) => (current + 1) % heroVideos.length);
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-primary">
      <img
        src={heroPoster}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />

      <AnimatePresence mode="sync">
        {heroVideos.map((src, index) =>
          index === activeIndex ? (
            <motion.video
              key={src}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              src={src}
              poster={heroPoster}
              autoPlay
              muted
              playsInline
              onEnded={handleEnded}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 h-full w-full scale-105 object-cover"
            />
          ) : null
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55" />
    </div>
  );
};

export default HeroVideos;
