import { cn } from "@/shared/lib/utils";
import { ContentContainer } from "@/shared/ui/layouts/content-container";
import React from "react";
import { SearchInput } from "./_ui/search-input";

interface Props {
  className?: string;
}

export const UiHeader: React.FC<Props> = ({ className }) => {
  return (
    <header
      className={cn("border-b p-5 bg-background sticky top-0", className)}
    >
      <ContentContainer className="flex justify-between items-center gap-10">
        <h1 className="text-[clamp(1.5rem,2.5vw,2.5rem)] leading-none whitespace-nowrap">
          каталог фильмов
        </h1>
        <SearchInput />
      </ContentContainer>
    </header>
  );
};
