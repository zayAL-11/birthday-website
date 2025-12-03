import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [, setLocation] = useLocation();

  const handleEnter = () => {
    setLocation("/choice-loading");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50" />

      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16 space-y-6 z-10"
      >
        <h1 className="text-4xl md:text-6xl font-pixel text-white mb-4 drop-shadow-[4px_4px_0_var(--color-primary)]">
          Welcome...
        </h1>
        <p className="font-retro text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          This website was specifcally made for the one and only mysterious <span className="text-pixel-yellow">batman</span> and the cute pretty <span className="text-pixel-pink">spider man</span>
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl z-10">
        <motion.button
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEnter}
          className="group relative p-8 bg-card border-4 border-muted hover:border-pixel-yellow transition-all duration-300 pixel-corners"
        >
          <div className="absolute inset-0 bg-pixel-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-2xl font-pixel text-white mb-2">ENTER AS BATMAN</h3>
          <p className="font-retro text-lg text-muted-foreground group-hover:text-pixel-yellow">Dark Theme • Serious • Mysterious</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEnter}
          className="group relative p-8 bg-card border-4 border-muted hover:border-pixel-pink transition-all duration-300 pixel-corners"
        >
          <div className="absolute inset-0 bg-pixel-pink/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-2xl font-pixel text-pixel-pink mb-2">ENTER AS SPIDEY</h3>
          <p className="font-retro text-lg text-muted-foreground group-hover:text-pixel-pink">Pink Theme • Cute • Kawaii</p>
        </motion.button>
      </div>

      <motion.div 
        className="mt-16 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Button
          onClick={() => setLocation("/minigame")}
          variant="outline"
          className="font-pixel text-xs border-2 border-primary hover:bg-primary hover:text-black transition-colors rounded-none px-8 py-6"
        >
          PLAY MINI GAME
        </Button>
      </motion.div>
    </div>
  );
}
