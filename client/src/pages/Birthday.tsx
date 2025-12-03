import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import cakePixel from "@assets/generated_images/pixel_art_birthday_cake.png"; // Assuming this will be generated in batch 2

export default function Birthday() {
  const [isOpen, setIsOpen] = useState(false);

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
        className="z-10 space-y-8 max-w-4xl"
      >
        <h1 className="text-3xl md:text-6xl font-pixel text-transparent bg-clip-text bg-gradient-to-r from-pixel-red via-pixel-yellow to-pixel-blue animate-pulse leading-tight py-4">
          YOU JUST TURNED 19!!!!
          <br />
          HAPPY BIRTHDAY IBRAHIM
        </h1>

        <motion.div 
          className="relative w-64 h-64 mx-auto"
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          {/* Use a fallback or the real image if generated */}
          <img 
            src={cakePixel} 
            alt="Birthday Cake" 
            className="w-full h-full object-contain pixelated drop-shadow-[0_0_30px_rgba(255,255,0,0.3)]"
            onError={(e) => {
              // Fallback if image generation failed
              e.currentTarget.src = "https://placehold.co/400x400/000000/FFFFFF?text=CAKE";
            }}
          />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Button
            onClick={() => setIsOpen(true)}
            className="font-pixel text-lg bg-pixel-pink hover:bg-pixel-pink/80 text-black border-4 border-white rounded-none px-12 py-8 shadow-[8px_8px_0_rgba(255,255,255,0.2)]"
          >
            ✉️ READ LETTER
          </Button>
        </motion.div>
      </motion.div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
