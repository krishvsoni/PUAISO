import express from 'express';
import bodyParser from 'body-parser'; 
import connectDB from './database/db'; 
import applyMiddleware from './api/middleware'; 
import authRoutes from './api/routes'; 

const app = express();
const PORT = 3000;

app.use(bodyParser.json()); 

connectDB();

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to The PUAISO API');
});




app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
