export const getCurrencies = async () => {
  const res = await fetch('https://api.frankfurter.dev/v1/currencies');
  if (!res.ok) throw new Error('Falha ao carregar moedas');
  return res.json();
};

export const getLatestConversion = async (base, target) => {
  const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${base}&symbols=${target}`);
  if (!res.ok) throw new Error('Falha na conversão');
  return res.json();
};

export const getHistoricalData = async (base, target) => {
  const endDate = new Date().toISOString().split('T')[0];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 30);
  const startStr = startDate.toISOString().split('T')[0];

  const res = await fetch(`https://api.frankfurter.dev/v1/${startStr}..${endDate}?base=${base}&symbols=${target}`);
  if (!res.ok) throw new Error('Falha ao carregar histórico');
  return res.json();
};

export const getNews = async (currency) => {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  const res = await fetch(`https://newsapi.org/v2/everything?q=${currency}&apiKey=${apiKey}`);
  
  if (!res.ok) throw new Error('Falha ao carregar notícias');
  return res.json();
};