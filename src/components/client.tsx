import { useEffect, useState } from 'hono/jsx';

export const Output = () => {
  const [result, setResult] = useState<string>('');

  useEffect(() => {
    fetch('https://project-timestamp.rd-studios.workers.dev/api')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setResult(JSON.stringify(data));
      });
  }, []);

  return <p>{result && <code>{JSON.stringify(result)}</code>}</p>;
};
