import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Share2, QrCode } from "lucide-react";

interface ProfileCardProps {
  name: string;
  bio: string;
  avatar?: string;
  favoriteCount: number;
  onShare: () => void;
  onShowQR: () => void;
}

export function ProfileCard({ name, bio, avatar, favoriteCount, onShare, onShowQR }: ProfileCardProps) {
  return (
    <Card className="overflow-hidden bg-gradient-primary shadow-glow-primary border-0">
      <CardContent className="p-6 text-center">
        <div className="space-y-4">
          <Avatar className="w-24 h-24 mx-auto ring-4 ring-white/30">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback className="text-2xl bg-secondary">
              {name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">{name}</h2>
            <p className="text-white/80 text-sm">{bio}</p>
          </div>
          
          <div className="flex justify-center">
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              <Heart className="w-3 h-3 mr-1" />
              {favoriteCount} 推し
            </Badge>
          </div>
          
          <div className="flex gap-2 justify-center">
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={onShare}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <Share2 className="w-4 h-4 mr-1" />
              共有
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              onClick={onShowQR}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <QrCode className="w-4 h-4 mr-1" />
              QR
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}