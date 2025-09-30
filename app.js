import express, { json, urlencoded } from 'express';
import { config } from 'dotenv';
// import morgan from 'morgan';
import cors from 'cors';
// ייבוא של כל הראוטרים
import bookRouter from './routes/book.route.js';
import userRouter from './routes/user.route.js';
import { connectDB } from './config/db.js';

config();
const app = express();
connectDB();

const PORT = 5000;
app.use(json());
app.use(urlencoded());
app.use(cors());
app.use(urlencoded());

// מידלוואר להוספת תכונה currentDate
app.use((req, res, next) => {
  req.currentDate = new Date(); // הוסף את התכונה currentDate
  next(); // המשך לעבד את הבקשה
});

// מידלוואר להוספת תכונה currentDate עבור בקשות GET בלבד
app.use((req, res, next) => {
  if (req.method === 'GET') {
    console.log(`Current Date from request: ${req.currentDate}`);
  }
  next(); // המשך לעבד את הבקשה
});

// הדפסת נתוני הבקשה
app.use((req, res, next) => {
  console.log(`Method: ${req.method}, URL: ${req.url}, Body: ${JSON.stringify(req.body)}`);
  next(); // המשך לעבד את הבקשה
});


app.get('/', (req, res) => {
  res.send('Welcome to the Express server!');
});

app.use('/books', bookRouter);
app.use('/users', userRouter);

app.listen(PORT, () => {
  console.log(`שרת רץ על http://localhost:${PORT}`);
});