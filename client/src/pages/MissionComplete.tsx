import { motion } from "framer-motion";
import catPixel from "@assets/generated_images/pixel_art_cute_cat_with_pink_bow_on_black_background.png";
import rabbitPixel from "@assets/generated_images/pixel_art_cute_rabbit_with_pink_bow_on_black_background.png";
import potatoPixel from "@assets/generated_images/pixel_art_cute_potato_character_on_black_background.png";
import spideyFace from "@assets/generated_images/pixel_art_spiderman_face_with_pink_bows.png";

// No hearts allowed!
const stickerVariants = {
  initial: { scale: 0, rotate: 0, opacity: 0 },
  animate: (i: number) => ({
    scale: [1, 1.2, 1],
    rotate: [0, 10, -10, 0],
    opacity: 1,
    transition: {
      delay: i * 0.2,
      duration: 2,
      repeat: Infinity,
      repeatType: "reverse" as const
    }
  })
};

// Helper to get position outside center area
const getRandomPosition = () => {
  const edge = Math.random() > 0.5 ? 'x' : 'y';
  if (edge === 'x') {
    // Place on left or right side
    return {
      left: Math.random() > 0.5 ? `${Math.random() * 15}%` : `${85 + Math.random() * 15}%`,
      top: `${Math.random() * 100}%`
    };
  } else {
    // Place on top or bottom side
    return {
      left: `${Math.random() * 100}%`,
      top: Math.random() > 0.5 ? `${Math.random() * 15}%` : `${85 + Math.random() * 15}%`
    };
  }
};

export default function MissionComplete() {
  return (
    <div className="min-h-screen bg-pixel-pink overflow-hidden relative flex flex-col items-center justify-center p-4 text-center">
      {/* FOREGROUND STICKERS (Around text) */}
      <div className="absolute inset-0 pointer-events-none z-50">
        {/* Character Stickers */}
        {[...Array(12)].map((_, i) => {
          const pos = getRandomPosition();
          return (
            <motion.div
              key={`fg-${i}`}
              custom={i}
              variants={stickerVariants}
              initial="initial"
              animate="animate"
              className="absolute w-24 h-24 md:w-32 md:h-32"
              style={{ left: pos.left, top: pos.top }}
            >
              <img 
                src={i % 4 === 0 ? catPixel : i % 4 === 1 ? rabbitPixel : i % 4 === 2 ? spideyFace : potatoPixel} 
                alt="Cute Sticker" 
                className="w-full h-full object-contain pixelated drop-shadow-[0_4px_0_rgba(0,0,0,0.2)]"
                style={{ filter: "url(#remove-black)" }}
              />
            </motion.div>
          );
        })}

        {/* Extra Bow Stickers */}
        {[...Array(15)].map((_, i) => {
          const pos = getRandomPosition();
          return (
            <motion.div
              key={`bow-${i}`}
              initial={{ scale: 0, rotate: 0 }}
              animate={{ 
                scale: [1, 1.2, 1], 
                rotate: [0, 15, -15, 0],
              }}
              transition={{
                delay: i * 0.1,
                duration: 2.5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="absolute text-4xl md:text-6xl filter drop-shadow-md"
              style={{ left: pos.left, top: pos.top }}
            >
              🎀
            </motion.div>
          );
        })}
      </div>

      {/* Text Container */}
      <div className="z-10 space-y-8 bg-white/90 p-8 md:p-12 border-8 border-white shadow-[20px_20px_0_rgba(0,0,0,0.1)] max-w-4xl relative">
        <motion.h1 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl md:text-7xl font-pixel text-pixel-pink drop-shadow-[4px_4px_0_#000]"
        >
          MISSION COMPLETE
        </motion.h1>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <p className="font-retro text-2xl md:text-4xl text-black leading-relaxed">
            You survived the Bat–Spider Multiverse.
            <br />
            <span className="font-bold text-pixel-blue">Therapy might be the next level, ur welcome :)</span>
          </p>
          
          <div className="pt-8">
            <p className="font-pixel text-xs md:text-sm text-gray-500 bg-gray-100 inline-block px-4 py-2 rounded-full border-2 border-gray-300 animate-pulse">
              also u better be a grateful potato for this, it isn't a threat tho :)
            </p>
          </div>
        </motion.div>

        {/* The Grateful Potato */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-8 inline-block"
        >
          <img 
            src={potatoPixel} 
            alt="Grateful Potato" 
            className="w-32 h-32 md:w-48 md:h-48 object-contain pixelated mx-auto"
            style={{ filter: "url(#remove-black)" }}
          />
          <span className="font-pixel text-xs text-black mt-2 block">YOU (POTATO FORM)</span>
        </motion.div>
      </div>
    </div>
  );
}
