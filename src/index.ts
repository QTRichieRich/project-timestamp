import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { getPage } from './page/home';

const app = new Hono();

app.use(
  cors({
    origin: '*',
    allowMethods: ['GET', 'POST'],
  })
);

const handleNoDate = (c: any) => {
  const dateToReturn = new Date();

  return c.json({
    unix: dateToReturn.getTime(),
    utc: dateToReturn.toUTCString(),
  });
};

app.get('/', (c) => {
  return c.html(getPage());
});

app.get('/api', (c) => handleNoDate(c));

app.get('/api/:date?', (c) => {
  const date = c.req.param('date');

  if (!date) {
    handleNoDate(c);
  }

  try {
    if (date && isNaN(Number(date)) && isNaN(new Date(date).getTime())) {
      return c.json({ error: 'Invalid Date' });
    }

    const dateToReturn = new Date(
      date && isNaN(Number(date)) ? date : Number(date)
    );

    return c.json({
      unix: dateToReturn.getTime(),
      utc: dateToReturn.toUTCString(),
    });
  } catch (e) {
    console.error(e);
    return c.json({ error: 'Invalid Date' });
  }
});

app.notFound((c) => {
  return c.text('Page Not Found', 404);
});

export default app;
