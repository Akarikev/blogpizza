import NewsPage from "@/components/NewsPage";
import ErrorUI from "@/components/ErrorUI";
import { fetchArticles } from "@/lib/newsApi";

export default async function Page() {
  try {
    const articles = await fetchArticles("entertainment");
    return <NewsPage articles={articles} />;
  } catch {
    return <ErrorUI />;
  }
}
