import { useState, useEffect } from "react";
import NewsItems from "../Components/NewsItems";
import { useSearchParams } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";

export default function HeroSection() {
  let [q, setQ] = useState("All");
  let [language, setLanguage] = useState("hi");
  let [searchParams] = useSearchParams();
  let [articles, setArticles] = useState([]);
  let [totalResults, setTotalResults] = useState(0);
  let [page, setPage] = useState(1);

  async function getAPIData(q, language) {
    let response = await fetch(
      `https://newsapi.org/v2/everything?q=${q}&language=${language}&pageSize=24&page=1&sortBy=publishedAt&apiKey=909a30a729cd49e093bd8a90dde7cd9a`,
    );
    response = await response.json();
    console.log(response);
    if (response.status === "ok") {
      setArticles(response.articles);
      console.log(response.articles);
      setTotalResults(response.totalResults);
    }
  }

  async function fetchMore() {
    setPage(page + 1);
    let response = await fetch(
      `https://newsapi.org/v2/everything?q=${q}&language=${language}&pageSize=24&page=${page}&sortBy=publishedAt&apiKey=909a30a729cd49e093bd8a90dde7cd9a`,
    );
    response = await response.json();
    console.log(response);
    if (response.status === "ok") {
      setArticles(articles.concat(response.articles));
      console.log(response.articles);
    }
  }

  useEffect(() => {
    (() => {
      let q = searchParams.get("q") ?? "All";
      let language = searchParams.get("language") ?? "hi";
      setQ(q);
      setLanguage(language);
      getAPIData(q, language);
    })();
  }, [searchParams]);

  return (
    <div className="container-fluid my-3">
      <h3 className=" bg-secondary text-light text-center p-2">
        New Articles Related to {q}
      </h3>
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMore}
        hasMore={articles.length < totalResults}
        loader={
          <div>
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        }
        endMessage={<p style={{ textAlign: "center" }}>All items loaded.</p>}
      >
        <div className="row">
          {articles.map((items, index) => {
            return (
              <div
                className="col-xl-2 col-lg-3 col-md-4 col-sm-6 my-2 w-100"
                key={index}
              >
                <NewsItems
                  source={items.source?.name ?? ""}
                  title={items.title}
                  description={items.description}
                  pic={items.urlToImage}
                  date={items.publishedAt}
                />
              </div>
            );
          })}
        </div>
      </InfiniteScroll>
    </div>
  );
}
