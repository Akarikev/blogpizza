import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArticleType } from "@/lib/newsApi";

function formatDateTime(timestamp: string): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  };
  return new Date(timestamp).toLocaleDateString(undefined, options);
}

type NewsPageProps = {
  articles: ArticleType[];
};

function NewsPage({ articles }: NewsPageProps) {
  const featured = articles[0];

  return (
    <div className="px-10 md:px-28 mt-5">
      {featured && (
        <div className="flex lg:flex-col flex-col gap-5 justify-between lg:items-start xl:flex-row items-center">
          {featured.urlToImage && (
            <Image
              src={featured.urlToImage}
              alt={featured.title}
              width={400}
              height={400}
              className="rounded-md shadow-md object-cover"
              unoptimized
            />
          )}
          <div>
            <h1 className="uppercase font-semibold text-2xl text-pink-600 w-full">
              {featured.title}
            </h1>
            <p className="text-muted-foreground">{featured.description}</p>
            <div className="flex flex-col">
              <Link
                href={featured.url ?? "#"}
                className="hover:underline decoration-pink-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                <small className="text-pink-400">{featured.content}</small>
              </Link>
              <small className="text-pink-400 mt-1">
                Source: {featured.source?.name}
                <small className="ml-2">Author: {featured.author}</small>
                <small className="ml-2 font-semibold">
                  {formatDateTime(featured.publishedAt)}
                </small>
              </small>
            </div>
          </div>
        </div>
      )}

      <div>
        <h1 className="pt-10 pb-10 font-semibold text-xl text-pink-600">
          Latest News
        </h1>
        <div className="flex flex-col md:flex-col lg:flex-row gap-5">
          {articles.map((article) => (
            <div key={article.title} className="lg:flex lg:flex-row">
              <Link
                href={article.url ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {article.urlToImage && (
                  <Image
                    src={article.urlToImage}
                    alt={article.title}
                    width={300}
                    height={200}
                    className="w-full h-full rounded-md object-cover"
                    unoptimized
                  />
                )}
                <h1 className="mt-2 text-sm font-medium hover:text-pink-600">
                  {article.title}
                </h1>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewsPage;
