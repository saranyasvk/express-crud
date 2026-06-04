const express = require('express')
const cors = require('cors');
const app = express()
const port = 3010
const dotenv = require('dotenv');
dotenv.config();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
const usersRouter = require('./routes/users');

app.use('/users', usersRouter);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})