import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SplashScreen } from "@/components/SplashScreen";
import { HomeScreen } from "@/components/HomeScreen";

// サンプルデータ
const sampleProfile = {
  name: "あき",
  bio: "映画と音楽が大好き！特にアニメ映画とJ-POPが推し💖",
  avatar: "",
};

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const navigate = useNavigate();

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleProfileClick = () => {
    navigate("/profile");
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <HomeScreen 
      userName={sampleProfile.name}
      userAvatar={sampleProfile.avatar}
      onProfileClick={handleProfileClick}
    />
  );
};

export default Index;