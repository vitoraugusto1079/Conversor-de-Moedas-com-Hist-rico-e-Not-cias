import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getHistoricalData } from '../services/api';

export default function Chart({ base, target }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (base === target) return;
    
    const fetchChartData = async () => {
      setLoading(true);
      setError(null);
      try {
        const history = await getHistoricalData(base, target);
        const formattedData = Object.entries(history.rates).map(([date, rates]) => ({
          date,
          valor: rates[target]
        }));
        setData(formattedData);
      } catch (err) {
        setError('Erro ao carregar o gráfico de variação.');
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [base, target]);

  if (loading) return <p>Carregando gráfico...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="chart-container" style={{ width: '100%', height: 300 }}>
      <h3>Variação nos últimos 30 dias ({base} para {target}) [cite: 13]</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={['auto', 'auto']} />
          <Tooltip />
          <Line type="monotone" dataKey="valor" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}