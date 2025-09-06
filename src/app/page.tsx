import { UiMovieList } from "@/features/movie/ui/list/ui-movie-list";
import { ContentContainer } from "@/shared/ui/layouts/content-container";

export default function Home() {
  return (
    <ContentContainer>
      <UiMovieList />
    </ContentContainer>
  );
}
