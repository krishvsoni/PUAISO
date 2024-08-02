import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const applyMiddleware = (app: express.Application) => {
  app.use(express.json());
  app.use(cors());
  app.use(morgan('dev'));
};

export default applyMiddleware;
