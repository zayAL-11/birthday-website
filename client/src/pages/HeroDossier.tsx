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
      className: "font-retro text-xl border-4 border-destructive bg-black text-white rounded-none",
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 overflow-y-auto relative">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-50" />
      
      <div className="max-w-4xl mx-auto space-y-8 relative z-10 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-5xl font-pixel text-primary text-shadow-glow">
            HERO DOSSIER
            <span className="block text-xs md:text-sm text-muted-foreground mt-2 font-retro tracking-widest">CLASSIFIED // TOP SECRET</span>
          </h1>
          <div className="flex gap-2">
             <img src={batmanPixel} className="w-16 h-16 object-contain pixelated border-2 border-muted bg-black" alt="icon" />
             <img src={spideyPixel} className="w-16 h-16 object-contain pixelated border-2 border-muted bg-black" alt="icon" />
          </div>
        </div>

        <Card className="bg-card border-4 border-primary rounded-none overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-2 bg-primary text-black font-pixel text-xs">ACTIVE</div>
          
          <CardContent className="p-6 md:p-10 space-y-8 font-retro text-xl md:text-2xl leading-relaxed text-white/90">
            
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="space-y-2 border-b border-dashed border-muted pb-4"
            >
              <span className="text-primary font-bold">NAME:</span>
              <p className="pl-4 text-white">Ibrahim</p>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="space-y-2 border-b border-dashed border-muted pb-4"
            >
              <span className="text-pixel-yellow font-bold">ALIASES:</span>
              <p className="pl-4">Batman, Cute spider man, nonchalant unragebaitable expert.</p>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-2 border-b border-dashed border-muted pb-4"
            >
              <span className="text-pixel-blue font-bold">POWERS:</span>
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
              className="space-y-2 border-b border-dashed border-muted pb-4"
            >
              <span className="text-destructive font-bold">WEAKNESSES:</span>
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
              <span className="text-pixel-pink font-bold">KNOWN CRIMES:</span>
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
            className="font-pixel text-xs border-2 border-muted bg-transparent hover:bg-muted text-white rounded-none px-8 py-6"
          >
            &lt; BACK TO BASE
          </Button>

          <Button
            onClick={handleComplaint}
            className="font-pixel text-xs bg-destructive hover:bg-destructive/80 text-white border-2 border-transparent hover:border-white rounded-none px-8 py-6 animate-pulse"
          >
            FILE INACCURATE? TOO BAD :)
          </Button>
        </div>
      </div>
    </div>
  );
}
