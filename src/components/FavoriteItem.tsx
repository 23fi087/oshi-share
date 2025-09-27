import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Film, Music, Book, Gamepad2, Star } from "lucide-react";

export type FavoriteType = "movie" | "music" | "book" | "game";

interface FavoriteItemProps {
  title: string;
  type: FavoriteType;
  rating: number;
  comment?: string;
  image?: string;
}

const typeIcons = {
  movie: Film,
  music: Music,
  book: Book,
  game: Gamepad2,
};

const typeColors = {
  movie: "bg-red-500",
  music: "bg-green-500", 
  book: "bg-blue-500",
  game: "bg-purple-500",
};

export function FavoriteItem({ title, type, rating, comment, image }: FavoriteItemProps) {
  const Icon = typeIcons[type];
  
  return (
    <Card className="overflow-hidden hover:shadow-glow-secondary transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {image ? (
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
              <img src={image} alt={title} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className={`w-16 h-16 rounded-lg ${typeColors[type]} flex items-center justify-center flex-shrink-0`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-xs">
                <Icon className="w-3 h-3 mr-1" />
                {type}
              </Badge>
            </div>
            
            <h3 className="font-semibold text-sm leading-tight mb-1 line-clamp-2">
              {title}
            </h3>
            
            <div className="flex items-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3 h-3 ${
                    i < rating 
                      ? "text-yellow-400 fill-current" 
                      : "text-gray-300"
                  }`} 
                />
              ))}
            </div>
            
            {comment && (
              <p className="text-xs text-muted-foreground line-clamp-2">
                {comment}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}