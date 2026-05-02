import { useEffect, useState } from 'react';
import type { Holding } from 'shared';

function App() {
  const [holdings, setHoldings] = useState<Holding[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/holdings')
        .then(r => r.json())
        .then(setHoldings);
  }, []);

  return (
      <div>
        <h1>My Holdings</h1>
        <table>
          <thead>
          <tr><th>Ticker</th><th>Quantity</th><th>Account</th></tr>
          </thead>
          <tbody>
          {holdings.map(h => (
              <tr key={h.ticker}>
                <td>{h.ticker}</td>
                <td>{h.quantity}</td>
                <td>{h.account}</td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  );
}

export default App;