import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import { DialogDescription, DialogTitle } from "@/shared/ui/dialog";
import { Star } from "lucide-react";
import Image from "next/image";
import React from "react";

interface Props {
  className?: string;
  poster: string;
  name: string;
  year: number;
  description: string;
  rating: number;
  tags: string[];
}

export const UiMovieCardExpanded: React.FC<Props> = ({
  className,
  poster,
  name,
  year,
  rating,
  description,
  tags,
}) => {
  return (
    <Card
      className={cn(
        "w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl border-none shadow-none",
        className
      )}
    >
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <Image
            width={240}
            height={240}
            src={poster}
            alt={name}
            className="w-full sm:w-24 md:w-32 h-48 sm:h-36 md:h-48 object-cover rounded-lg mx-auto sm:mx-0"
          />
          <div className="flex-1 space-y-2 sm:space-y-3">
            <div>
              <DialogTitle className="text-xl sm:text-2xl font-bold text-balance text-center sm:text-left">
                {name}
              </DialogTitle>
              <p className="text-muted-foreground text-base sm:text-lg text-center sm:text-left">
                {year}
              </p>
            </div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-base sm:text-lg font-semibold">
                {rating}/10
              </span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs sm:text-sm"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <DialogDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed text-center sm:text-left">
          {description}
        </DialogDescription>
      </CardContent>
    </Card>
  );
};
