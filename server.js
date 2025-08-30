import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

const CORS_ALLOWED = [
  'http://localhost:3000',
  'https://ccy-0124.github.io'
];
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || CORS_ALLOWED.includes(origin)) cb(null, true);
    else cb(new Error('Not allowed by CORS'));
  }
}));
app.use(express.json());

let clicks = 0;

app.get('/healthz', (req, res) => res.send('ok'));

app.get('/api/counter', (req, res) => {
  res.json({ clicks });
});

app.post('/api/counter/incr', (req, res) => {
  clicks += 1;
  res.json({ clicks });
});

app.listen(PORT, () => {
  console.log(`API listening on ${PORT}`);
});
