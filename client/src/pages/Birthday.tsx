import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import cakePixel from "@assets/generated_images/pixel_art_birthday_cake_on_black_background.png";
import envelopePixel from "@assets/generated_images/pixel_art_envelope_on_black_background.png";

import { useLocation } from "wouter";

export default function Birthday() {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Redirect when closed
      setLocation("/mission-complete");
    }
  };

  useEffect(() => {
    // Launch confetti loop
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden text-center">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="z-10 space-y-8 max-w-4xl w-full px-4"
      >
        <h1 className="text-2xl md:text-5xl font-pixel text-transparent bg-clip-text bg-gradient-to-r from-pixel-red via-pixel-yellow to-pixel-blue animate-pulse leading-tight py-4 drop-shadow-sm">
          CONGRATULATIONS YOU JUST TURNED 19!!!
          <br />
          <span className="text-xl md:text-3xl text-muted-foreground block mt-4">oldie....</span>
          <span className="block mt-4 text-pixel-pink">HAPPY BIRTHDAY IBRAHIM</span>
        </h1>

        <motion.div 
          className="relative w-48 h-48 md:w-64 md:h-64 mx-auto"
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          {/* Use a fallback or the real image if generated */}
          <img 
            src={cakePixel} 
            alt="Birthday Cake" 
            className="w-full h-full object-contain pixelated"
            style={{ filter: "url(#remove-black)" }}
            onError={(e) => {
              // Fallback if image generation failed
              e.currentTarget.src = "https://placehold.co/400x400/000000/FFFFFF?text=CAKE";
            }}
          />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="cursor-pointer inline-block"
          onClick={() => setIsOpen(true)}
        >
           <div className="relative group flex flex-col items-center gap-2">
            <div className="absolute inset-0 bg-pixel-yellow blur-2xl opacity-10 group-hover:opacity-40 transition-opacity duration-500"></div>
            <img 
              src={envelopePixel} 
              alt="Open Envelope" 
              className="w-32 h-32 md:w-48 md:h-48 object-contain pixelated"
              style={{ filter: "url(#remove-black)" }}
            />
            <span className="font-pixel text-xs md:text-sm text-black bg-white px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0_rgba(0,0,0,1)] animate-bounce">
              CLICK TO OPEN
            </span>
           </div>
        </motion.div>
      </motion.div>

      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="bg-card border-4 border-primary rounded-none font-retro max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-pixel text-primary text-xl md:text-2xl mb-4 text-center border-b-2 border-dashed border-muted pb-4">
              A Message for The Hero
            </DialogTitle>
            <DialogDescription className="text-white text-xl md:text-2xl leading-relaxed space-y-4 text-left">
              <p>
                Dear Ibrahim (aka Batman/Spidey),
              </p>
              <p>
                Happy 19th Birthday! 
              </p>
              <p>
                Another year older, another year of being nonchalant and mysteriously offline for hours. 
                Here's to 19 being the year where you finally admit that pink bows suit Spiderman better than the original suit.
                You have incredible potential (world domination is definitely within reach), and despite your crimes of disappearing
                and passing out on calls, you're a pretty cool hero.
              </p>
              <p>
                Don't let the insects win this year.
              </p>
              <p className="text-right mt-8 font-bold text-pixel-yellow">
                - Your Secret Admirer / Developer
              </p>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
