import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { rateLimit } from 'express-rate-limit';
import { handler } from '../modules/index';

const app: express.Application = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 300,
  message: 'Too many requests from this IP, please try again after 15 minutes',
});
app.use('/public', express.static('public'));
app.use(limiter);
app.use(
  helmet({
    frameguard: {
      action: 'deny',
    },
    xssFilter: true,
    noSniff: true,
  }),
);
app.use(morgan('dev'));
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());
handler(app);

export default app;
