import React, { useEffect, useState } from 'react';
import { getNews } from '../services/api';

export default function NewsList({ target }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewsData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getNews(target);
        setNews(data.articles || []);
      } catch (err) {
        setError('Não foi possível carregar as notícias neste momento.');
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, [target]);
  if (loading) return <p>Carregando notícias...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="news-container">
      <h3>Últimas Notícias sobre {target}</h3>
      <ul>
        {news.map((article, index) => (
          <li key={index}>
            <a href={article.url} target="_blank" rel="noopener noreferrer">
              <strong>{article.title}</strong>
            </a>
            <br />
            <small>Fonte: {article.source.name}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}