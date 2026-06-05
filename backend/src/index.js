require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const requestLogger = require('./middleware/requestLogger');
const errorHandler  = require('./middleware/errorHandler');
const reportsRouter = require('./routes/reports');
const authRouter    = require('./routes/auth');

const app  = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/health', (_, res) => res.json({ status: 'ok' }));
app.use('/api/auth',    authRouter);
app.use('/api/reports', reportsRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Gorilla API running on http://localhost:${PORT}`);
});
