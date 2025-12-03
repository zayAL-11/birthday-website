import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import batmanLogo from "@assets/generated_images/pixel_art_yellow_batman_logo_on_dark_background.png";
import spideyFace from "@assets/generated_images/pixel_art_spiderman_face_with_pink_bows.png";

export default function LoadingScreen() {
  const [, setLocation] = useLocation();
  const [showSpidey, setShowSpidey] = useState(false);

  useEffect(() => {
    // Flip to Spidey after 2 seconds
    const flipTimer = setTimeout(() => {
      setShowSpidey(true);
    }, 2000);

    // Navigate to home after 5 seconds total
    const navTimer = setTimeout(() => {
      setLocation("/home");
    }, 5000);

    return () => {
      clearTimeout(flipTimer);
      clearTimeout(navTimer);
    };
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* CRT Scanline Overlay */}
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50" />

      <div className="relative w-64 h-64 mb-12 perspective-1000">
        <AnimatePresence mode="wait">
          {!showSpidey ? (
            <motion.div
              key="batman"
              initial={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full flex items-center justify-center"
            >
              <motion.img
                src={batmanLogo}
                alt="Batman"
                className="w-full h-full object-contain pixelated"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="spidey"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full flex items-center justify-center"
            >
              <img
                src={spideyFace}
                alt="Spidey"
                className="w-full h-full object-contain pixelated drop-shadow-[0_0_20px_var(--color-pixel-pink)]"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5 }}
        className="text-center space-y-4 max-w-md z-10"
      >
        <p className="text-primary font-pixel text-sm md:text-base leading-relaxed animate-pulse">
          Assembling your ultimate hero form...
        </p>
        <p className="text-secondary font-retro text-2xl">
          cape optional, <span className="text-pixel-pink font-bold">pink bow mandatory</span>.
        </p>
      </motion.div>
    </div>
  );
}
