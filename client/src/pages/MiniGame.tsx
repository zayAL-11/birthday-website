import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import batSprite from "@assets/generated_images/pixel_art_bat_sprite.png";
import bowSprite from "@assets/generated_images/pixel_art_pink_bow_sprite.png";

type GameItem = {
  id: number;
  x: number;
  y: number;
  type: "bat" | "bow";
  rotation: number;
};

const MESSAGES = [
  "Wow. You clicked it. Incredible skill",
  "This is why you’re not in the Avengers.",
  "Congratulations, you found absolutely nothing.",
  "Good job",
  "keep going",
  "A stunning display of clicking ability.",
  "Are you winning yet?",
  "Riveting gameplay.",
  "Not this one.",
  "Try again.",
  "Nope.",
  "Still not it.",
  "Keep clicking.",
];

export default function MiniGame() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [items, setItems] = useState<GameItem[]>([]);
  const [clickCount, setClickCount] = useState(0);
  const [winningId, setWinningId] = useState<number>(-1);

  // Spawn items
  useEffect(() => {
    // Force a small delay to ensure mount
    const timer = setTimeout(() => {
      const newItems: GameItem[] = [];
      for (let i = 0; i < 12; i++) {
        newItems.push({
          id: i,
          x: Math.random() * 80 + 10, // 10% to 90%
          y: Math.random() * 80 + 10,
          type: Math.random() > 0.5 ? "bat" : "bow",
          rotation: Math.random() * 360,
        });
      }
      setItems(newItems);
      setWinningId(Math.floor(Math.random() * 12));
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  const handleClick = (id: number) => {
    setClickCount(prev => prev + 1);
    
    // Remove clicked item
    setItems(prev => prev.filter(item => item.id !== id));

    // Game Logic
    if (id === winningId) {
      setLocation("/birthday");
    } else {
      const randomMsg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      toast({
        description: randomMsg,
        className: "font-pixel text-xs border-2 border-white bg-black text-white rounded-none",
        duration: 1500,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden relative cursor-crosshair">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50" />
      
      <div className="absolute top-8 left-0 right-0 text-center z-10 pointer-events-none">
        <h1 className="text-2xl md:text-4xl font-pixel text-white animate-pulse">
          CLICK THE BOWS AND BATS
        </h1>
        <p className="font-retro text-xl text-muted-foreground mt-2">
          Find the secret one to proceed...
        </p>
      </div>

      <AnimatePresence>
        {items.map((item) => (
          <motion.button
            key={item.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              x: [0, 10, -10, 0],
              y: [0, -10, 10, 0],
            }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ 
              type: "spring",
              x: { repeat: Infinity, duration: 3 + Math.random() * 2 },
              y: { repeat: Infinity, duration: 4 + Math.random() * 2 }
            }}
            style={{
              position: "absolute",
              left: `${item.x}%`,
              top: `${item.y}%`,
              rotate: item.rotation,
            }}
            onClick={() => handleClick(item.id)}
            className="w-20 h-20 md:w-32 md:h-32 focus:outline-none hover:scale-110 transition-transform z-40 flex items-center justify-center"
          >
            <img 
              src={item.type === "bat" ? batSprite : bowSprite} 
              alt={item.type}
              className="w-full h-full object-contain pixelated drop-shadow-[0_4px_0_rgba(0,0,0,0.5)]"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.style.backgroundColor = item.type === 'bat' ? 'yellow' : 'pink';
                e.currentTarget.parentElement!.classList.add('pixel-corners');
              }}
            />
          </motion.button>
        ))}
      </AnimatePresence>

      {items.length === 0 && clickCount < 9 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-pixel text-white">Respawing targets...</p>
        </div>
      )}
    </div>
  );
}
