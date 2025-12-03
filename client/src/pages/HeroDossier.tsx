import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import batmanPixel from "@assets/generated_images/pixel_art_yellow_batman_logo_on_dark_background.png";
import spideyPixel from "@assets/generated_images/pixel_art_spiderman_face_with_pink_bows.png";

export default function HeroDossier() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleComplaint = () => {
    toast({
      title: "Request Denied",
      description: "File Inaccurate? Too bad :)",
      variant: "destructive",
      className: "font-retro text-xl border-4 border-white bg-pixel-pink text-white rounded-none shadow-[4px_4px_0_rgba(0,0,0,0.1)]",
    });
  };

  return (
    <div className="min-h-screen bg-pixel-pink/20 p-4 md:p-8 overflow-y-auto relative">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50 mix-blend-overlay" />
      
      {/* Decorative floating hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(8)].map((_, i) => (
           <motion.div
             key={i}
             className="absolute text-pixel-pink opacity-40 font-pixel text-2xl"
             initial={{ y: "100vh", x: Math.random() * 100 + "vw" }}
             animate={{ y: "-20vh", rotate: 360 }}
             transition={{ duration: 12 + Math.random() * 8, repeat: Infinity, ease: "linear", delay: i * 1.5 }}
           >
             ♥
           </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-5xl font-pixel text-pixel-pink text-shadow-outline drop-shadow-md bg-white px-4 py-2 border-4 border-pixel-pink rotate-1">
            HERO DOSSIER
            <span className="block text-xs md:text-sm text-muted-foreground mt-2 font-retro tracking-widest text-center">CLASSIFIED // TOP CUTE</span>
          </h1>
          <div className="flex gap-2">
             <img src={batmanPixel} className="w-16 h-16 object-contain pixelated border-4 border-white bg-black shadow-md rotate-3" alt="icon" />
             <img src={spideyPixel} className="w-16 h-16 object-contain pixelated border-4 border-white bg-pixel-pink shadow-md -rotate-3" alt="icon" />
          </div>
        </div>

        <Card className="bg-white/90 border-4 border-pixel-pink rounded-none overflow-hidden relative group shadow-[8px_8px_0_rgba(255,105,180,0.3)]">
          <div className="absolute top-0 right-0 p-2 bg-pixel-pink text-white font-pixel text-xs">ACTIVE ♥</div>
          
          <CardContent className="p-6 md:p-10 space-y-8 font-retro text-xl md:text-2xl leading-relaxed text-gray-800">
            
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="space-y-2 border-b-2 border-dashed border-pixel-pink/30 pb-4"
            >
              <span className="text-pixel-pink font-bold font-pixel text-lg">NAME:</span>
              <p className="pl-4 text-black font-bold">Ibrahim</p>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="space-y-2 border-b-2 border-dashed border-pixel-pink/30 pb-4"
            >
              <span className="text-pixel-pink font-bold font-pixel text-lg">ALIASES:</span>
              <p className="pl-4">Batman, Cute spider man, nonchalant unragebaitable expert.</p>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-2 border-b-2 border-dashed border-pixel-pink/30 pb-4"
            >
              <span className="text-pixel-blue font-bold font-pixel text-lg">POWERS:</span>
              <ul className="list-disc list-inside pl-4 space-y-1 marker:text-pixel-blue">
                <li>Doing work in uncontrollable amounts and still saying its not enough</li>
                <li>Unragebaitable</li>
                <li>Mysterious forever</li>
                <li>Peak nonchalant</li>
                <li>Sleeps incredibly fast</li>
                <li>Really good listener and supporter</li>
                <li>Posseses great intellegence (coule probbaly take over the world with it)</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-2 border-b-2 border-dashed border-pixel-pink/30 pb-4"
            >
              <span className="text-destructive font-bold font-pixel text-lg">WEAKNESSES:</span>
              <ul className="list-disc list-inside pl-4 space-y-1 marker:text-destructive">
                <li>The urge to prove me wrong every time</li>
                <li>Scared of insects</li>
                <li>Only likes the weeknd</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <span className="text-pixel-pink font-bold font-pixel text-lg">KNOWN CRIMES:</span>
              <ul className="list-disc list-inside pl-4 space-y-1 marker:text-pixel-pink">
                <li>Disappearing when he's not okay</li>
                <li>Leaving people on delivered for 19 hours</li>
                <li>Passing out on call</li>
              </ul>
            </motion.div>

          </CardContent>
        </Card>

        <div className="flex flex-col md:flex-row gap-4 justify-between pt-8">
          <Button
            onClick={() => setLocation("/home")}
            className="font-pixel text-xs border-4 border-white bg-pixel-pink hover:bg-pixel-pink/80 text-white rounded-none px-8 py-6 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
          >
            &lt; BACK TO BASE
          </Button>

          <Button
            onClick={handleComplaint}
            className="font-pixel text-xs bg-white hover:bg-gray-50 text-destructive border-4 border-destructive rounded-none px-8 py-6 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1 animate-pulse"
          >
            FILE INACCURATE? TOO BAD :)
          </Button>
        </div>
      </div>
    </div>
  );
}
