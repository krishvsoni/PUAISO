import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import connectDB from './db/index.js';

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome To PUAISO API');
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
