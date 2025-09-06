import { Api } from "@/shared/services/api-client";
import { UseQueryOptions } from "react-query";

const queryKey = ["movies"];

export const getMoviesQuery = () =>
  ({
    queryKey,
    queryFn: async ({ signal }) => await Api.movie.getMovies({ signal }),
  } satisfies UseQueryOptions);
