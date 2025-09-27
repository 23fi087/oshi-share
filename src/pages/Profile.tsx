import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProfileCard } from "@/components/ProfileCard";
import { FavoriteItem, FavoriteType } from "@/components/FavoriteItem";
import { QRModal } from "@/components/QRModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Edit, ArrowLeft } from "lucide-react";

// サンプルデータ
const sampleProfile = {
  name: "あき",
  bio: "映画と音楽が大好き！特にアニメ映画とJ-POPが推し💖",
  avatar: "",
};

const sampleFavorites = [
  {
    title: "君の名は。",
    type: "movie" as FavoriteType,
    rating: 5,
    comment: "美しい映像と感動的なストーリーに涙が止まらない",
  },
  {
    title: "YOASOBI - 夜に駆ける",
    type: "music" as FavoriteType,
    rating: 5,
    comment: "何度聴いても飽きない！歌詞もメロディーも完璧",
  },
  {
    title: "ハリー・ポッター",
    type: "book" as FavoriteType,
    rating: 5,
    comment: "魔法の世界に引き込まれる素晴らしい作品",
  },
  {
    title: "あつまれ どうぶつの森",
    type: "game" as FavoriteType,
    rating: 4,
    comment: "癒される〜！毎日ちょっとずつ進めるのが楽しい",
  },
];

const Profile = () => {
  const [showQR, setShowQR] = useState(false);
  const navigate = useNavigate();
  const profileUrl = `${window.location.origin}/profile/${sampleProfile.name}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${sampleProfile.name}の推しプロフィール`,
          text: sampleProfile.bio,
          url: profileUrl,
        });
      } catch (error) {
        console.log("共有がキャンセルされました");
      }
    } else {
      setShowQR(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-accent animate-fade-in">
      <div className="container mx-auto px-4 py-8 max-w-md">
        <div className="space-y-6">
          {/* 戻るボタン */}
          <div className="flex justify-start">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate("/")}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              戻る
            </Button>
          </div>

          {/* プロフィールカード */}
          <div className="animate-scale-in">
            <ProfileCard
              name={sampleProfile.name}
              bio={sampleProfile.bio}
              avatar={sampleProfile.avatar}
              favoriteCount={sampleFavorites.length}
              onShare={handleShare}
              onShowQR={() => setShowQR(true)}
            />
          </div>

          {/* 編集ボタン */}
          <div className="flex justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Button variant="outline" className="bg-white/80 hover:bg-white">
              <Edit className="w-4 h-4 mr-2" />
              プロフィールを編集
            </Button>
          </div>

          {/* 推しリスト */}
          <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">推しリスト</CardTitle>
                  <Button size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-1" />
                    追加
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {sampleFavorites.map((favorite, index) => (
                  <div 
                    key={index}
                    className="animate-fade-in"
                    style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                  >
                    <FavoriteItem
                      title={favorite.title}
                      type={favorite.type}
                      rating={favorite.rating}
                      comment={favorite.comment}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* フッター */}
          <div className="text-center text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <p>推しを共有して、新しい出会いを見つけよう！</p>
          </div>
        </div>
      </div>

      {/* QRモーダル */}
      <QRModal
        open={showQR}
        onOpenChange={setShowQR}
        profileUrl={profileUrl}
        userName={sampleProfile.name}
      />
    </div>
  );
};

export default Profile;