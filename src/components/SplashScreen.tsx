import { useEffect, useState } from "react";
import { Sparkles, Heart } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [showLogo, setShowLogo] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowLogo(true), 300);
    const timer2 = setTimeout(() => setShowText(true), 800);
    const timer3 = setTimeout(() => onComplete(), 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center overflow-hidden">
      <div className="text-center space-y-8">
        {/* ロゴアイコン */}
        <div className={`transition-all duration-700 ${showLogo ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="relative">
            <div className="w-32 h-32 mx-auto bg-white/20 rounded-full flex items-center justify-center animate-pulse-glow">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                <Heart className="w-12 h-12 text-primary fill-current" />
              </div>
            </div>
            <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-white animate-pulse" />
            <Sparkles className="absolute -bottom-2 -left-2 w-6 h-6 text-white animate-pulse" />
          </div>
        </div>

        {/* アプリタイトル */}
        <div className={`transition-all duration-700 ${showText ? 'animate-fade-in' : 'opacity-0'}`}>
          <h1 className="text-4xl font-bold text-white mb-2">推しShare</h1>
          <p className="text-white/80 text-lg">好きなものを共有しよう</p>
          
          <div className="flex justify-center items-center gap-2 mt-4">
            <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}