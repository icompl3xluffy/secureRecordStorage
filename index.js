import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './config/connection.js';
import userRoutes from './routes/api/userRoutes.js';
import noteRoutes from './routes/api/noteRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
}

// the routes (this used to live in routes/index.js)
app.use('/api/users', userRoutes);
app.use('/api/notes', noteRoutes);

// 404 catch-all (must stay last)
app.use((req, res) => {
  res.status(404).send('<h1>😝 404 Error!</h1>');
});

db.once('open', () => {
  app.listen(PORT, () => console.log(`🌍 Now listening on localhost:${PORT}`));
});