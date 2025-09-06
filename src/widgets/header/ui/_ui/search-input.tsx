"use client";
import { useFilterStore } from "@/entities/filter/lib/filter.store";
import { useDebounce } from "@/shared/hooks/use-debounce";
import { cn } from "@/shared/lib/utils";
import { Input } from "@/shared/ui/input";
import React, { useEffect, useState } from "react";

interface Props {
  className?: string;
  debounceMs?: number;
}

export const SearchInput: React.FC<Props> = ({ className, debounceMs }) => {
  const searchTerm = useFilterStore((s) => s.searchTerm);
  const setSearchTerm = useFilterStore((s) => s.setSearchTerm);

  const [value, setValue] = useState<string>(searchTerm);
  const debouncedValue = useDebounce<string>(value, debounceMs);

  useEffect(() => {
    if (debouncedValue !== searchTerm) {
      setSearchTerm(debouncedValue);
    }
  }, [debouncedValue]);

  return (
    <Input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Поиск фильмов"
      className={cn(className)}
    />
  );
};
