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
    <div className="min-h-screen bg-pixel-pink/20 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50 mix-blend-overlay" />
      
      {/* Decorative floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
           <motion.div
             key={i}
             className="absolute text-pixel-pink opacity-50 font-pixel text-2xl"
             initial={{ y: "100vh", x: Math.random() * 100 + "vw" }}
             animate={{ y: "-20vh", rotate: 360 }}
             transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, ease: "linear", delay: i * 2 }}
           >
             ♥
           </motion.div>
        ))}
      </div>
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="border-4 border-white p-10 bg-pixel-pink max-w-2xl pixel-corners relative shadow-[8px_8px_0_rgba(255,255,255,0.5)]"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white px-4 border-2 border-pixel-pink">
          <span className="text-pixel-pink font-pixel text-xs tracking-widest">SYSTEM MESSAGE</span>
        </div>

        <h2 className="text-2xl md:text-4xl font-pixel text-white mb-8 leading-relaxed drop-shadow-md">
          You thought you actually get a choice?
        </h2>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <p className="text-3xl md:text-5xl font-retro text-white font-bold drop-shadow-sm">
            Lmao you dont :)
          </p>
        </motion.div>

        <div className="mt-8 flex justify-center gap-3">
          <div className="w-4 h-4 bg-white animate-bounce pixel-corners" style={{ animationDelay: "0s" }} />
          <div className="w-4 h-4 bg-white animate-bounce pixel-corners" style={{ animationDelay: "0.2s" }} />
          <div className="w-4 h-4 bg-white animate-bounce pixel-corners" style={{ animationDelay: "0.4s" }} />
        </div>
      </motion.div>
    </div>
  );
}
