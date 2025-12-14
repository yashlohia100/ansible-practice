import express from 'express';
import { connect } from 'mongoose';
import { createClient } from 'redis';
import { Sequelize } from 'sequelize';

const app = express();

app.get('/', (req, res) => {
  res.status(200).send('Hello from the server.');
});

// Connect to mongodb database
const mongodbUser = process.env.MONGODB_USER;
const mongodbPass = process.env.MONGODB_PASS;
const mongodbHost = process.env.MONGODB_HOST;

try {
  await connect(
    `mongodb://${mongodbUser}:${mongodbPass}@${mongodbHost}:27017/mydb?authSource=admin`
  );
  console.log('Connection to mongodb successful...');
} catch (error) {
  console.error('Error connecting to mongodb:', error);
}

// Connect to postgres database
const postgresUser = process.env.POSTGRES_USER;
const postgresPass = process.env.POSTGRES_PASS;
const postgresHost = process.env.POSTGRES_HOST;

const sequelize = new Sequelize(
  `postgres://${postgresUser}:${postgresPass}@${postgresHost}:5432/postgres`
);

try {
  await sequelize.authenticate();
  console.log('Connection to postgres successful...');
} catch (error) {
  console.error('Error connecting to postgres:', error);
}

// Connect to redis database
const redisHost = process.env.REDIS_HOST;

const redisClient = createClient({
  url: `redis://${redisHost}:6379`,
});

try {
  await redisClient.connect();
  console.log('Connection to redis successful...');
} catch (error) {
  console.error('Error connecting to redis:', error);
}

const port = process.env.PORT || 9000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
