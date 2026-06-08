import React from 'react';

export default function Converter({ 
  currencies, base, target, amount, convertedAmount, loading, error, 
  setBase, setTarget, setAmount 
}) {
  return (
    <div className="converter-container">
      <h2>Conversor de Moedas</h2>
      
      {error && <p className="error">{error}</p>}
      
      <div>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          placeholder="Digite o valor" 
        />
        
        <select value={base} onChange={(e) => setBase(e.target.value)}>
          {Object.entries(currencies).map(([code, name]) => (
            <option key={code} value={code}>{code} - {name}</option>
          ))}
        </select>
        
        <span> para </span>
        
        <select value={target} onChange={(e) => setTarget(e.target.value)}>
          {Object.entries(currencies).map(([code, name]) => (
            <option key={code} value={code}>{code} - {name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Convertendo...</p>
      ) : (
        <h3>Resultado: {convertedAmount} {target}</h3>
      )}
    </div>
  );
}