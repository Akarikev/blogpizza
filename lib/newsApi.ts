export type ArticleType = {
  author?: string;
  description: string;
  content: string;
  source?: {
    id?: string;
    name?: string;
  };
  title: string;
  url?: string;
  urlToImage: string;
  publishedAt: string;
};

type NewsCategory =
  | "general"
  | "technology"
  | "sports"
  | "health"
  | "entertainment"
  | "business"
  | "science";

export async function fetchArticles(
  category: NewsCategory = "general"
): Promise<ArticleType[]> {
  const apiKey = process.env.NEWS_API_KEY;

  const res = await fetch(
    `https://newsapi.org/v2/top-headlines?language=en&pageSize=5&category=${category}&apiKey=${apiKey}`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch articles: ${res.statusText}`);
  }

  const data = await res.json();
  return data.articles ?? [];
}
