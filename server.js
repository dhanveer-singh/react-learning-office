import cors from 'cors';
import jsonServer from 'json-server';

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

server.use(middlewares);

server.use('/api', router);

server.listen(3000, () => {
  console.log('JSON Server is running at http://localhost:3000');
});
