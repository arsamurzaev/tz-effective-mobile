"use client";
import { useFilterStore } from "@/entities/filter/lib/filter.store";
import { getMoviesQuery } from "@/entities/movie/queries";
import { UiMovieCardCompact } from "@/entities/movie/ui/ui-movie-card-compact";
import { UiMovieCardExpanded } from "@/entities/movie/ui/ui-movie-card-expanded";
import { cn } from "@/shared/lib/utils";
import { Dialog, DialogContent } from "@/shared/ui/dialog";
import { Skeleton } from "@/shared/ui/skeleton";
import { DialogTrigger } from "@radix-ui/react-dialog";
import React from "react";
import { useQuery } from "react-query";

interface Props {
  className?: string;
}

export const UiMovieList: React.FC<Props> = ({ className }) => {
  const moviesQuery = useQuery({
    ...getMoviesQuery(),
  });

  const searchTerm = useFilterStore((s) => s.searchTerm);

  const data = moviesQuery.data?.filter((m) => {
    if (!searchTerm) return true;
    return m.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div
      className={cn(
        "grid grid-cols-[repeat(auto-fill,minmax(220px,320px))] gap-5 justify-center",
        className
      )}
    >
      {moviesQuery.isLoading &&
        Array.from({ length: 20 }).map((_, i) => (
          <Skeleton key={i} className="min-h-40" />
        ))}
      {moviesQuery.isError && (
        <p className="text-center text-muted">
          {"Ошибка при получении данных"}
        </p>
      )}
      {data?.map((movie) => (
        <Dialog key={movie.id}>
          <DialogTrigger>
            <UiMovieCardCompact
              className="cursor-pointer h-full"
              movie={movie}
            />
          </DialogTrigger>
          <DialogContent>
            <UiMovieCardExpanded {...movie} />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
};
