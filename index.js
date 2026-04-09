import { useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [result, setResult] = useState([]);

  const clean = (s) =>
    s.toLowerCase().replace(/г\.?/g, '').replace(/город/g, '').trim();

  const process = async () => {
    const lines = text.split(/\n|,|;/).map(l => l.trim()).filter(Boolean);

    const res = await Promise.all(lines.map(async (city) => {
      try {
        const r = await fetch('/api/dadata', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({ query: city })
        });
        const data = await r.json();

        return {
          original: city,
          formatted: data.city ? `г. ${data.city}` : city,
          district: data.district || 'Не определен'
        };
      } catch {
        return { original: city, formatted: city, district: 'Ошибка' };
      }
    }));

    setResult(res);
  };

  return (
    <div style={{padding:20}}>
      <h1>Нормализация городов</h1>
      <textarea
        style={{width:'100%', height:120}}
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />
      <br/><br/>
      <button onClick={process}>Обработать</button>

      <table border="1" cellPadding="5" style={{marginTop:20}}>
        <thead>
          <tr>
            <th>Исходное</th>
            <th>Нормализованное</th>
            <th>Округ</th>
          </tr>
        </thead>
        <tbody>
          {result.map((r,i)=>(
            <tr key={i}>
              <td>{r.original}</td>
              <td>{r.formatted}</td>
              <td>{r.district}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
