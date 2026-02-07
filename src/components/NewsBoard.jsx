import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";
function NewsBoard({category}) {
  const [articles, setArticles] = useState([]);
  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => setArticles(data.articles));
  }, [category]);
  return (
    <>
      <h2 className="text-center">
        Latest <span className="badge text-bg-danger">News</span>
      </h2>
      <div className="container">
        <div className="row g-4">
          {articles.map((news) => (
            <div key={news.url} className="col-sm-6 col-md-4 col-lg-3 d-flex">
              <NewsItem
                title={news.title}
                description={news.description}
                src={news.urlToImage}
                url={news.url}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default NewsBoard;
