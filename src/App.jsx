import React, { useState, useEffect } from 'react';
import Converter from './components/Converter';
import Chart from './components/Chart';
import NewsList from './components/NewsList';
import { getCurrencies, getLatestConversion } from './services/api';
import './App.css';

function App() {
  const [currencies, setCurrencies] = useState({});
  const [base, setBase] = useState('USD');
  const [target, setTarget] = useState('BRL');
  const [amount, setAmount] = useState(1);
  const [convertedAmount, setConvertedAmount] = useState(0);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initCurrencies = async () => {
      try {
        const data = await getCurrencies();
        setCurrencies(data);
      } catch (err) {
        setError('Erro ao carregar a lista de moedas disponíveis.');
      } finally {
        setLoading(false);
      }
    };
    initCurrencies();
  }, []);

  // Faz a conversão toda vez que os valores mudam [cite: 10]
  useEffect(() => {
    if (base === target) {
      setConvertedAmount(amount);
      return;
    }

    const convert = async () => {
      try {
        const data = await getLatestConversion(base, target);
        const rate = data.rates[target];
        setConvertedAmount((amount * rate).toFixed(2));
      } catch (err) {
        console.error('Falha na conversão');
      }
    };

    // Timeout para evitar de chamar a API a cada letra digitada
    const delayDebounce = setTimeout(() => {
      if (amount > 0) convert();
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [base, target, amount]);

  if (loading) return <div>Inicializando aplicativo...</div>;

  return (
    <div className="App">
      <h1>Dashboard Financeiro</h1>
      
      {/* Componentes independentes mantêm a interface utilizável [cite: 23] */}
      <Converter 
        currencies={currencies}
        base={base} target={target} amount={amount}
        convertedAmount={convertedAmount} error={error}
        setBase={setBase} setTarget={setTarget} setAmount={setAmount}
      />

      <hr />
      
      <Chart base={base} target={target} />

      <hr />

      <NewsList target={target} />
    </div>
  );
}

export default App;