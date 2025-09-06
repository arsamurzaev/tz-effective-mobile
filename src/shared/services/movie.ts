import { Movie } from "@/entities/movie/types/movie.type";
import { axiosInstance } from "./instance";

const PATH = "movie";

export const getMovies = async ({
  signal,
}: {
  signal?: AbortSignal;
}): Promise<Movie[]> => {
  return (await axiosInstance.get(PATH, { signal })).data;
};
