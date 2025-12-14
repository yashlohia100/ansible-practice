import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.status(200).send('Hello from the server!');
});

const port = 8080;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
