import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent } from "@/shared/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";
import { Movie } from "../types/movie.type";

interface Props {
  className?: string;
  movie: Movie;
}

export function UiMovieCardCompact({ movie, className }: Props) {
  return (
    <Card
      className={cn(
        "w-full sm:w-80 hover:shadow-lg transition-shadow",
        className
      )}
    >
      <CardContent>
        <div className="flex gap-2 sm:gap-3">
          <Image
            width={96}
            height={144}
            src={movie.poster || "/placeholder.svg"}
            alt={movie.name}
            className="w-12 h-18 sm:w-16 sm:h-24 object-cover rounded flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-left text-sm sm:text-base text-balance truncate">
              {movie.name}
            </h3>
            <p className="text-xs text-left sm:text-sm text-muted-foreground">
              {movie.year}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-xs sm:text-sm font-medium">
                {movie.rating}
              </span>
            </div>
            <div className="flex gap-1 mt-1 sm:mt-2 flex-wrap">
              {movie.tags
                .slice(0, window.innerWidth < 640 ? 1 : 2)
                .map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-xs px-1 sm:px-2 py-0"
                  >
                    {tag}
                  </Badge>
                ))}
              {movie.tags.length > (window.innerWidth < 640 ? 1 : 2) && (
                <Badge variant="outline" className="text-xs px-1 sm:px-2 py-0">
                  +{movie.tags.length - (window.innerWidth < 640 ? 1 : 2)}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
