import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function SecondLoadingScreen() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/dossier");
    }, 3500);
    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="border-4 border-destructive p-8 bg-card max-w-2xl pixel-corners relative"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-background px-4">
          <span className="text-destructive font-pixel text-xs">SYSTEM MESSAGE</span>
        </div>

        <h2 className="text-2xl md:text-4xl font-pixel text-white mb-8 leading-relaxed">
          You thought you actually get a choice?
        </h2>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <p className="text-3xl md:text-5xl font-retro text-pixel-yellow">
            Lmao you dont :)
          </p>
        </motion.div>

        <div className="mt-8 flex justify-center gap-2">
          <div className="w-3 h-3 bg-destructive animate-bounce" style={{ animationDelay: "0s" }} />
          <div className="w-3 h-3 bg-destructive animate-bounce" style={{ animationDelay: "0.2s" }} />
          <div className="w-3 h-3 bg-destructive animate-bounce" style={{ animationDelay: "0.4s" }} />
        </div>
      </motion.div>
    </div>
  );
}
