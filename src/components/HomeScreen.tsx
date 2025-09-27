import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sparkles } from "lucide-react";

interface HomeScreenProps {
  userName: string;
  userAvatar?: string;
  onProfileClick: () => void;
}

export function HomeScreen({ userName, userAvatar, onProfileClick }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-accent flex items-center justify-center p-8">
      <div className="text-center space-y-8 animate-slide-up">
        {/* ユーザーアイコン */}
        <div className="relative group cursor-pointer" onClick={onProfileClick}>
          <div className="transform transition-all duration-300 group-hover:scale-110 group-active:scale-95">
            <Avatar className="w-40 h-40 mx-auto ring-8 ring-white/30 shadow-glow-primary hover:shadow-glow-secondary transition-all duration-300">
              <AvatarImage src={userAvatar} alt={userName} />
              <AvatarFallback className="text-6xl bg-gradient-secondary text-white">
                {userName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
          
          {/* デコレーション */}
          <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-primary animate-pulse" />
          <Sparkles className="absolute -bottom-4 -left-4 w-6 h-6 text-secondary animate-pulse" />
          
          {/* ホバーエフェクト */}
          <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"></div>
        </div>

        {/* ユーザー名 */}
        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-3xl font-bold text-foreground mb-2">{userName}</h2>
          <p className="text-muted-foreground">タップしてプロフィールを見る</p>
        </div>

        {/* インタラクションヒント */}
        <div 
          className="animate-fade-in opacity-60" 
          style={{ animationDelay: '0.6s' }}
        >
          <div className="flex justify-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-muted-foreground border border-white/20">
              👆 アイコンをタップ
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}